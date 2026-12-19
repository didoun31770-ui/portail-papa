import test from "node:test";
import assert from "node:assert/strict";
import {throttlePreflight} from "../src/activation-throttle.js";
class Storage{data=new Map();async get(k){return this.data.get(k);}async put(k,v){this.data.set(k,v);}async transaction(fn){return fn(this);}}
test("précontrôle limite 8 tentatives sur 15 minutes",async()=>{
 const storage=new Storage();
 for(let i=0;i<8;i++)assert.equal((await throttlePreflight(storage,{email:"papa@example.fr",now:1000})).status,200);
 assert.equal((await throttlePreflight(storage,{email:"PAPA@example.fr",now:1000})).status,429);
 assert.equal((await throttlePreflight(storage,{email:"papa@example.fr",now:901001})).status,200);
});
test("précontrôle refuse adresse incorrecte sans stockage",async()=>{
 const storage=new Storage();
 assert.equal((await throttlePreflight(storage,{email:"bad"})).status,400);
 assert.equal(storage.data.size,0);
});
