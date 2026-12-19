import test from "node:test";
import assert from "node:assert/strict";
import { createInvitation, checkInvitation } from "../src/invitations.js";

class FakeStorage {
  data = new Map();
  async put(k,v){this.data.set(k,v);}
  async get(k){return this.data.get(k);}
  async transaction(fn){return fn(this);}
}
test("invitation privée non consommée avant provisionnement", async()=>{
  const storage=new FakeStorage();
  const created=await createInvitation(storage,{email:"PAPA@example.fr",portal:"papa"});
  assert.equal(created.status,201);
  assert.match(created.token,/^[0-9a-f]{64}$/);
  assert.equal([...storage.data.keys()][0].includes(created.token),false);
  const first=await checkInvitation(storage,{token:created.token,email:"papa@example.fr",portal:"papa",uid:"firebase-user"});
  assert.equal(first.status,200);
  const second=await checkInvitation(storage,{token:created.token,email:"papa@example.fr",portal:"papa",uid:"firebase-user"});
  assert.equal(second.status,200);
  assert.equal(first.pendingProvisioning,true);
});
test("invitation refusée à une autre adresse et à un autre portail",async()=>{
 const storage=new FakeStorage();
 const created=await createInvitation(storage,{email:"papa@example.fr",portal:"papa"});
 assert.equal((await checkInvitation(storage,{token:created.token,email:"autre@example.fr",portal:"papa",uid:"u"})).status,403);
 assert.equal((await checkInvitation(storage,{token:created.token,email:"papa@example.fr",portal:"savignac",uid:"u"})).status,400);
 assert.equal((await checkInvitation(storage,{token:created.token,email:"papa@example.fr",portal:"papa",uid:"u"})).status,200);
});
test("invitation expirée ou portail invalide refusé",async()=>{
 const storage=new FakeStorage();
 assert.equal((await createInvitation(storage,{email:"papa@example.fr",portal:"savignac"})).status,400);
 assert.equal((await createInvitation(storage,{email:"papa@example.fr",portal:"papa",expiresAt:"2020-01-01T00:00:00Z"})).status,400);
});

test("invitation expire par défaut sous sept jours",async()=>{
 const storage=new FakeStorage();
 const before=Date.now();
 const created=await createInvitation(storage,{email:"papa@example.fr",portal:"papa"});
 assert.equal(created.status,201);
 const expiration=Date.parse(created.expiresAt);
 assert.ok(expiration>before+6*24*60*60*1000);
 assert.ok(expiration<=Date.now()+7*24*60*60*1000);
 const stored=[...storage.data.values()][0];
 assert.equal(stored.expiresAt,created.expiresAt);
});
test("invitation refuse expiration au-delà de trente jours",async()=>{
 const storage=new FakeStorage();
 const far=new Date(Date.now()+31*24*60*60*1000).toISOString();
 assert.equal((await createInvitation(storage,{email:"papa@example.fr",portal:"papa",expiresAt:far})).status,400);
 assert.equal(storage.data.size,0);
});
