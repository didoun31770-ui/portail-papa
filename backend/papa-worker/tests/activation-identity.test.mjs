import test from "node:test";
import assert from "node:assert/strict";
import {verifyActivationIdentity} from "../src/activation-identity.js";
const originalFetch=globalThis.fetch;
const now=Math.floor(Date.now()/1000);
const claims={aud:"atc-portails",iss:"https://securetoken.google.com/atc-portails",sub:"user1",exp:now+3600,iat:now-30,auth_time:now-30};
const encode=object=>Buffer.from(JSON.stringify(object)).toString("base64url");
const jwt=payload=>"a."+encode(payload)+".signature";
const req=payload=>new Request("https://worker.example/activation",{headers:{authorization:"Bearer "+jwt(payload)}});
const env={FIREBASE_WEB_API_KEY:"public-test-key"};
const user={localId:"user1",email:"papa@example.fr",emailVerified:true,validSince:String(now-60)};
test("identité Firebase vérifiée acceptée après lookup",async()=>{
 globalThis.fetch=async(url,options)=>{
  assert.match(String(url),/accounts:lookup/);
  assert.equal(JSON.parse(options.body).idToken,jwt(claims));
  return Response.json({users:[user]});
 };
 try{assert.deepEqual(await verifyActivationIdentity(req(claims),env),{uid:"user1",email:"papa@example.fr",emailVerified:true});}
 finally{globalThis.fetch=originalFetch;}
});
test("identité Firebase refuse jeton expiré avant requête réseau",async()=>{
 let calls=0;globalThis.fetch=async()=>{calls++;throw Error("unexpected");};
 try{assert.equal(await verifyActivationIdentity(req({...claims,exp:now-1}),env),null);assert.equal(calls,0);}
 finally{globalThis.fetch=originalFetch;}
});
test("identité Firebase refuse e-mail non vérifié et UID divergent",async()=>{
 globalThis.fetch=async()=>Response.json({users:[{...user,emailVerified:false}]});
 try{assert.equal(await verifyActivationIdentity(req(claims),env),null);}
 finally{globalThis.fetch=originalFetch;}
 globalThis.fetch=async()=>Response.json({users:[{...user,localId:"attacker"}]});
 try{assert.equal(await verifyActivationIdentity(req(claims),env),null);}
 finally{globalThis.fetch=originalFetch;}
});
test("identité Firebase refuse jeton révoqué",async()=>{
 globalThis.fetch=async()=>Response.json({users:[{...user,validSince:String(now+10)}]});
 try{assert.equal(await verifyActivationIdentity(req(claims),env),null);}
 finally{globalThis.fetch=originalFetch;}
});
