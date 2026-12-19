// Identité vérifiée sans droits préexistants : uniquement pour la première activation.
// Le jeton est confirmé auprès de Firebase, puis ses claims sont contrôlés.
const PROJECT="atc-portails";
export async function verifyActivationIdentity(request,env){
  const authorization=request.headers.get("authorization")||"";
  const match=/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/.exec(authorization);
  if(!match||authorization.length>12000||!env.FIREBASE_WEB_API_KEY)return null;
  const jwt=match[1];
  let claims;
  try {
    const encoded=jwt.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");
    const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    claims=JSON.parse(new TextDecoder().decode(bytes));
  }catch{return null;}
  const now=Math.floor(Date.now()/1000);
  if(claims.aud!==PROJECT||claims.iss!=="https://securetoken.google.com/"+PROJECT||
    typeof claims.sub!=="string"||!Number.isSafeInteger(claims.exp)||claims.exp<=now||
    !Number.isSafeInteger(claims.iat)||claims.iat>now||
    !Number.isSafeInteger(claims.auth_time)||claims.auth_time>now)return null;
  const response=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+encodeURIComponent(env.FIREBASE_WEB_API_KEY),{
    method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({idToken:jwt}),
    redirect:"manual",signal:AbortSignal.timeout(10000)
  });
  if(!response.ok)return null;
  const data=await response.json();
  const user=data?.users?.[0];
  if(!user||user.disabled||!user.emailVerified||user.localId!==claims.sub||
    typeof user.email!=="string"||!/^\d+$/.test(user.validSince||"")||
    claims.auth_time<Number(user.validSince))return null;
  return {uid:user.localId,email:user.email,emailVerified:true};
}
