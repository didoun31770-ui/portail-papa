import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync} from "node:crypto";
import {provisionPapaMember} from "../src/firestore-provisioning.js";

const {privateKey}=generateKeyPairSync("rsa",{modulusLength:2048});
const service={project_id:"atc-portails",client_email:"tests@atc-portails.iam.gserviceaccount.com",private_key:privateKey.export({type:"pkcs8",format:"pem"})};
const env={GOOGLE_SERVICE_ACCOUNT_JSON:JSON.stringify(service)};
const uid="firebaseUser1",email="papa@example.fr";
const originalFetch=globalThis.fetch;
function mockFetch(handler){
 globalThis.fetch=async (url,options={})=>{
   if(String(url).includes("oauth2.googleapis.com/token"))return new Response(JSON.stringify({access_token:"test-access-token"}),{status:200,headers:{"content-type":"application/json"}});
   return handler(String(url),options);
 };
}
test("provisionnement crée deux documents atomiquement sans modifier les existants",async()=>{
 let commits=0;
 mockFetch((url,options)=>{
   assert.match(url,/documents:commit$/);
   assert.equal(options.method,"POST");
   assert.equal(options.headers.authorization,"Bearer test-access-token");
   const body=JSON.parse(options.body);
   assert.equal(body.writes.length,2);
   assert.ok(body.writes.every(w=>w.currentDocument.exists===false));
   assert.equal(body.writes[0].update.fields.role.stringValue,"contributor");
   assert.equal(body.writes[1].update.fields.active.booleanValue,true);
   commits++;
   return new Response("{}",{status:200});
 });
 try{assert.deepEqual(await provisionPapaMember(env,{uid,email}),{provisioned:true});assert.equal(commits,1);}
 finally{globalThis.fetch=originalFetch;}
});
test("provisionnement reprend un commit déjà effectué avec mêmes droits",async()=>{
 mockFetch((url)=>{
   if(url.endsWith("documents:commit"))return new Response("{}",{status:409});
   if(url.includes("/users/"))return Response.json({fields:{active:{booleanValue:true},role:{stringValue:"contributor"},email:{stringValue:email}}});
   if(url.includes("/portals/papa/members/"))return Response.json({fields:{active:{booleanValue:true},role:{stringValue:"contributor"}}});
   throw Error("unexpected_url");
 });
 try{assert.deepEqual(await provisionPapaMember(env,{uid,email}),{provisioned:true,alreadyPresent:true});}
 finally{globalThis.fetch=originalFetch;}
});
test("provisionnement refuse un profil superadmin existant",async()=>{
 mockFetch(url=>{
   if(url.endsWith("documents:commit"))return new Response("{}",{status:409});
   if(url.includes("/users/"))return Response.json({fields:{active:{booleanValue:true},role:{stringValue:"superadmin"},email:{stringValue:email}}});
   return Response.json({fields:{active:{booleanValue:true},role:{stringValue:"contributor"}}});
 });
 try{await assert.rejects(provisionPapaMember(env,{uid,email}),/member_conflict/);}
 finally{globalThis.fetch=originalFetch;}
});
test("provisionnement refuse identifiants invalides avant OAuth",async()=>{
 let calls=0;globalThis.fetch=async()=>{calls++;throw Error("unexpected_fetch");};
 try{
  await assert.rejects(provisionPapaMember(env,{uid:"bad/path",email}),/invalid_member/);
  assert.equal(calls,0);
 }finally{globalThis.fetch=originalFetch;}
});
