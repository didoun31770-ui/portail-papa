import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, collection, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

const projectId = 'atc-portails-rules-local';
const env = await initializeTestEnvironment({
  projectId,
  firestore: { rules: fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8') }
});
const admin = 'admin-test', father = 'father-test', outsider = 'outsider-test', disabled = 'disabled-test';

try {
  await env.withSecurityRulesDisabled(async context => {
    const db = context.firestore();
    await Promise.all([
      setDoc(doc(db,'users',admin),{role:'superadmin',active:true}),
      setDoc(doc(db,'users',father),{role:'user',active:true}),
      setDoc(doc(db,'users',outsider),{role:'user',active:true}),
      setDoc(doc(db,'users',disabled),{role:'superadmin',active:false}),
      setDoc(doc(db,'portals','papa','members',father),{role:'contributor',active:true}),
      setDoc(doc(db,'portals','papa','members',admin),{role:'contributor',active:true}),
      setDoc(doc(db,'portals','papa','albums','album1'),{title:'Privé',createdBy:father})
    ]);
  });
  const authDb = uid => env.authenticatedContext(uid).firestore();
  const anon = env.unauthenticatedContext().firestore();

  await test('anonyme ne lit aucun profil', async()=> assertFails(getDoc(doc(anon,'users',admin))));
  await test('administrateur lit son profil et les autres', async()=>{
    await assertSucceeds(getDoc(doc(authDb(admin),'users',admin)));
    await assertSucceeds(getDoc(doc(authDb(admin),'users',father)));
    await assertSucceeds(getDocs(collection(authDb(admin),'users')));
  });
  await test('administrateur ne peut ni modifier ni créer de rôles', async()=>{
    await assertFails(updateDoc(doc(authDb(admin),'users',admin),{role:'user'}));
    await assertFails(setDoc(doc(authDb(admin),'users','new'),{role:'superadmin',active:true}));
    await assertFails(setDoc(doc(authDb(admin),'portals','papa','members',outsider),{role:'contributor',active:true}));
  });
  await test('contributeur ne lit que son profil et son appartenance', async()=>{
    await assertSucceeds(getDoc(doc(authDb(father),'users',father)));
    await assertSucceeds(getDoc(doc(authDb(father),'portals','papa','members',father)));
    await assertFails(getDoc(doc(authDb(father),'users',admin)));
    await assertFails(getDocs(collection(authDb(father),'portals','papa','members')));
    await assertFails(updateDoc(doc(authDb(father),'portals','papa','members',father),{role:'superadmin'}));
  });
  await test('superadmin désactivé ne lit pas les autres profils', async()=>{
    await assertFails(getDoc(doc(authDb(disabled),'users',father)));
    await assertFails(getDocs(collection(authDb(disabled),'users')));
  });
  await test('les albums restent inaccessibles pour tous', async()=>{
    for(const db of [anon,authDb(admin),authDb(father),authDb(outsider)]) {
      await assertFails(getDoc(doc(db,'portals','papa','albums','album1')));
      await assertFails(setDoc(doc(db,'portals','papa','albums','album2'),{title:'x'}));
      await assertFails(deleteDoc(doc(db,'portals','papa','albums','album1')));
    }
  });
  await test('autres portails et chemins inconnus interdits', async()=>{
    await assertFails(getDoc(doc(authDb(admin),'portals','guillaume','albums','a')));
    await assertFails(setDoc(doc(authDb(admin),'misc','unknown'),{x:1}));
  });
  await test('Top 10 Papa : partage entre membres et écriture sur son UID uniquement', async()=>{
    const rank=(db,uid,zone='jalberterie')=>doc(db,'portals','papa','top10',zone,'rankings',uid);
    await assertSucceeds(setDoc(rank(authDb(admin),admin),{role:'superadmin',ids:['A','B']}));
    await assertSucceeds(setDoc(rank(authDb(father),father),{role:'user',ids:['B','C']}));
    await assertSucceeds(getDoc(rank(authDb(father),admin)));
    await assertSucceeds(getDoc(rank(authDb(admin),father)));
    await assertSucceeds(getDocs(collection(authDb(father),'portals','papa','top10','jalberterie','rankings')));
    for(const db of [anon,authDb(outsider),authDb(disabled)])await assertFails(getDoc(rank(db,admin)));
    await assertFails(setDoc(rank(authDb(father),admin),{role:'superadmin',ids:['A']}));
    await assertFails(setDoc(rank(authDb(father),father),{role:'superadmin',ids:['A']}));
    await assertFails(setDoc(rank(authDb(father),father),{role:'user',ids:['A','A']}));
    await assertFails(setDoc(rank(authDb(father),father),{role:'user',ids:Array.from({length:11},(_,i)=>String(i))}));
    await assertFails(setDoc(rank(authDb(father),father),{role:'user',ids:[42]}));
    await assertFails(setDoc(rank(authDb(father),father,'inconnu'),{role:'user',ids:[]}));
  });
} finally {
  await env.cleanup();
}