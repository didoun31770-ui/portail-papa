import test from "node:test";
import assert from "node:assert/strict";
import {createInvitation} from "../src/invitations.js";
import {finalizeActivation} from "../src/activation-finalization.js";
class Storage {
 data=new Map();
 async get(k){return this.data.get(k);}
 async put(k,v){this.data.set(k,v);}
 async transaction(fn){return fn(this);}
}
const identity={uid:"userA",email:"papa@example.fr",emailVerified:true};
async function setup(){const storage=new Storage();const invitation=await createInvitation(storage,{email:identity.email,portal:"papa"});return {storage,token:invitation.token};}
test("refuse identite non verifiee et token invalide",async()=>{
 const {storage,token}=await setup();
 let calls=0;const provision=async()=>{calls++;};
 assert.equal((await finalizeActivation({storage,token,identity:{...identity,emailVerified:false},provision})).status,403);
 assert.equal((await finalizeActivation({storage,token:"bad",identity,provision})).status,400);
 assert.equal(calls,0);
});
test("ne consomme pas le code en cas d'echec puis reprend",async()=>{
 const {storage,token}=await setup();
 const failed=await finalizeActivation({storage,token,identity,provision:async()=>{throw Error("network");}});
 assert.equal(failed.status,503);
 assert.equal(failed.retryable,true);
 let calls=0;
 const completed=await finalizeActivation({storage,token,identity,provision:async()=>{calls++;}});
 assert.equal(completed.activated,true);
 assert.equal(calls,1);
 const replay=await finalizeActivation({storage,token,identity,provision:async()=>{calls++;}});
 assert.equal(replay.alreadyRedeemed,true);
 assert.equal(calls,1);
});
test("refuse reservation par autre UID",async()=>{
 const {storage,token}=await setup();
 await finalizeActivation({storage,token,identity,provision:async()=>{throw Error("network");}});
 const other=await finalizeActivation({storage,token,identity:{...identity,uid:"userB"},provision:async()=>{}});
 assert.equal(other.status,409);
});
test("refuse code lie a autre adresse",async()=>{
 const {storage,token}=await setup();
 const result=await finalizeActivation({storage,token,identity:{...identity,email:"intrus@example.fr"},provision:async()=>{}});
 assert.equal(result.status,403);
});

test("reprise autorisee apres expiration pour UID deja reserve",async()=>{
 const {storage,token}=await setup();
 const failed=await finalizeActivation({storage,token,identity,provision:async()=>{throw Error("temporary");}});
 assert.equal(failed.status,503);
 const key=[...storage.data.keys()][0];
 await storage.put(key,{...await storage.get(key),expiresAt:"2020-01-01T00:00:00Z"});
 const resumed=await finalizeActivation({storage,token,identity,provision:async()=>{}});
 assert.equal(resumed.status,200);
 assert.equal(resumed.activated,true);
});
test("une invitation consommee ne permet pas de rejouer avec une autre adresse",async()=>{
 const {storage,token}=await setup();
 assert.equal((await finalizeActivation({storage,token,identity,provision:async()=>{}})).status,200);
 const replay=await finalizeActivation({storage,token,identity:{...identity,email:"intrus@example.fr"},provision:async()=>{}});
 assert.equal(replay.status,403);
 assert.equal(replay.alreadyRedeemed,undefined);
});
