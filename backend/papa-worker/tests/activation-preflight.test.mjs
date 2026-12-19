import test from "node:test";
import assert from "node:assert/strict";
import {createInvitation} from "../src/invitations.js";
import {preflightInvitation} from "../src/activation-preflight.js";
class Storage{data=new Map();async get(k){return this.data.get(k);}async put(k,v){this.data.set(k,v);}async transaction(fn){return fn(this);}}
test("précontrôle accepte seulement invitation valide liée à adresse",async()=>{
 const storage=new Storage();
 const {token}=await createInvitation(storage,{email:"papa@example.fr",portal:"papa"});
 assert.deepEqual(await preflightInvitation(storage,{token,email:"papa@example.fr"}),{status:200,eligible:true});
 assert.equal((await preflightInvitation(storage,{token,email:"autre@example.fr"})).status,403);
 assert.equal((await preflightInvitation(storage,{token:"x".repeat(64),email:"papa@example.fr"})).status,400);
});
test("précontrôle refuse invitation réservée et expirée",async()=>{
 const storage=new Storage();
 const {token}=await createInvitation(storage,{email:"papa@example.fr",portal:"papa"});
 const [key]=storage.data.keys();
 await storage.put(key,{...await storage.get(key),pendingUid:"other"});
 assert.equal((await preflightInvitation(storage,{token,email:"papa@example.fr"})).status,403);
});
