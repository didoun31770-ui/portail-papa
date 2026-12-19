// Provisionnement serveur exclusivement : aucune clé de service dans le frontend ou GitHub.
// GOOGLE_SERVICE_ACCOUNT_JSON doit être un secret Cloudflare, jamais une variable publique.
// Le jeton OAuth est obtenu avec le compte de service et ne doit pas être journalisé.
const PROJECT = "atc-portails";
const SCOPE = "https://www.googleapis.com/auth/datastore";
const enc = value => btoa(String.fromCharCode(...new TextEncoder().encode(value))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");
function bytesToUrl(bytes){return btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");}
async function serviceToken(env){
  if (!env.GOOGLE_SERVICE_ACCOUNT_JSON) throw Error("service_account_not_configured");
  let service;
  try { service=JSON.parse(env.GOOGLE_SERVICE_ACCOUNT_JSON); } catch {throw Error("service_account_invalid");}
  if(service.project_id!==PROJECT||typeof service.client_email!=="string"||!service.private_key)throw Error("service_account_invalid");
  const now=Math.floor(Date.now()/1000);
  const header=enc(JSON.stringify({alg:"RS256",typ:"JWT"}));
  const payload=enc(JSON.stringify({iss:service.client_email,scope:SCOPE,aud:"https://oauth2.googleapis.com/token",iat:now,exp:now+300}));
  const unsigned=header+"."+payload;
  const pem=service.private_key.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g,"");
  const binary=atob(pem);
  const key=await crypto.subtle.importKey("pkcs8",Uint8Array.from(binary,c=>c.charCodeAt(0)),{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
  const signature=bytesToUrl(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5",key,new TextEncoder().encode(unsigned))));
  const response=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams({grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:unsigned+"."+signature}),signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error("service_token_unavailable");
  const data=await response.json();
  if(typeof data.access_token!=="string")throw Error("service_token_invalid");
  return data.access_token;
}
function docName(path){return "projects/"+PROJECT+"/databases/(default)/documents/"+path;}
const field=(value)=>typeof value==="boolean"?{booleanValue:value}:{stringValue:value};
export async function provisionPapaMember(env,{uid,email}){
  if(typeof uid!=="string"||!/^[-_a-zA-Z0-9]{1,128}$/.test(uid)||typeof email!=="string"||email.length>254)throw Error("invalid_member");
  const token=await serviceToken(env);
  const profile=docName("users/"+uid);
  const membership=docName("portals/papa/members/"+uid);
  // Firestore commit atomique : soit les deux documents sont écrits, soit aucun.
  // Les comptes existants doivent être contrôlés avant invocation (pas d'élévation de privilèges).
  const writes=[
    {update:{name:profile,fields:{active:field(true),role:field("contributor"),email:field(email)}},currentDocument:{exists:false}},
    {update:{name:membership,fields:{active:field(true),role:field("contributor")}},currentDocument:{exists:false}}
  ];
  const response=await fetch("https://firestore.googleapis.com/v1/projects/"+PROJECT+"/databases/(default)/documents:commit",{
    method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+token},
    body:JSON.stringify({writes}),signal:AbortSignal.timeout(10000)
  });
  if(!response.ok){
    if(response.status===409||response.status===412){
      const headers={authorization:"Bearer "+token};
      const [pr,mr]=await Promise.all([
        fetch("https://firestore.googleapis.com/v1/"+profile,{headers,signal:AbortSignal.timeout(10000)}),
        fetch("https://firestore.googleapis.com/v1/"+membership,{headers,signal:AbortSignal.timeout(10000)})
      ]);
      if(pr.ok&&mr.ok){
        const [p,m]=await Promise.all([pr.json(),mr.json()]);
        if(p.fields?.active?.booleanValue===true&&p.fields?.role?.stringValue==="contributor"&&p.fields?.email?.stringValue===email&&m.fields?.active?.booleanValue===true&&m.fields?.role?.stringValue==="contributor")return {provisioned:true,alreadyPresent:true};
      }
      throw Error("member_conflict");
    }
    throw Error("provisioning_unavailable");
  }
  return {provisioned:true};
}
