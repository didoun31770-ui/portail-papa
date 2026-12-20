import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {validSelection,datePhrase,buildMessage,ficheLink,outingIds,readLocal,TOP_KEY} from "../version-b/assets/js/visit-model.mjs";
const today="2026-12-20";
assert(validSelection("2026-12-20","",today));
assert(validSelection("2026-12-20","2026-12-20",today));
assert(validSelection("2026-12-20","2027-01-03",today));
assert(!validSelection("2026-12-19","",today));
assert(!validSelection("2026-12-20","2026-12-19",today));
assert(!validSelection("2027-02-31","",today));
assert.match(datePhrase("2027-01-23",""),/^le samedi 23 janvier 2027$/);
assert.match(datePhrase("2027-01-23","2027-01-24"),/^du samedi 23 janvier 2027 au dimanche 24 janvier 2027$/);
assert.deepEqual(outingIds("both",[],["a","b"],["b","c"]),["a","b","c"]);
assert.deepEqual(outingIds("other",["a"],["b"],["c"]),["c"]);
assert.deepEqual(readLocal({getItem:k=>k===TOP_KEY?'["a","a","b"]':null},TOP_KEY+":jalberterie",TOP_KEY),["a","b"]);
const base="https://portail.papa.latelierdescuriosites.fr/version-b/";
const outing={zone:"jalberterie",id:"a & b",label:"Les Jardins de Quercy"};
assert.equal(ficheLink(base,outing),base+"explorer/?zone=jalberterie&fiche=a+%26+b");
const message=buildMessage({start:"2027-01-23",end:"",outing,role:"superadmin",base,note:"À bientôt"});
assert.match(message,/Salut Papa !/);assert.match(message,/Les Jardins de Quercy/);assert.match(message,/fiche=a\+%26\+b/);assert.match(message,/À bientôt/);
assert.match(buildMessage({start:"2027-01-23",end:"",role:"user",base}),/Salut Sylvain !/);
assert(!buildMessage({start:"2027-01-23",end:"",base}).includes("explorer/"));
const files=["venir.html","assets/css/visit-outings.css","assets/js/visit-calendar.js","assets/js/visit-model.mjs","assets/js/visit-proposal.js","assets/js/visit-outings.js"];
const sources=Object.fromEntries(files.map(f=>[f,fs.readFileSync(new URL("../version-b/"+f,import.meta.url),"utf8")]));
for(const [file,s] of Object.entries(sources))assert(!/data:image\/|;base64,/i.test(s),file);
const html=sources["venir.html"];assert(!html.includes("type=\"date\""));assert.equal((html.match(/id="visit-preview"/g)||[]).length,1);assert(html.includes('id="visit-start"'));assert(html.includes('id="visit-end"'));assert(html.includes('id="lodgify-refresh"'));for(const id of ["calendrier","meteo","trajet"])assert(html.includes('href="#'+id+'"')&&html.includes('id="'+id+'"'));
const calendar=sources["assets/js/visit-calendar.js"];
class Element {
 constructor(){this.value="";this.children=[];this.handlers={};this.classes=new Set();this.classList={add:(x)=>this.classes.add(x)};this.style={setProperty:()=>{}}}
 setAttribute(k,v){this[k]=v} addEventListener(k,f){(this.handlers[k]??=[]).push(f)} dispatchEvent(e){for(const f of this.handlers[e.type]||[])f(e)}
 replaceChildren(){this.children=[]} append(e){this.children.push(e)} click(){if(!this.disabled)this.dispatchEvent({type:"click"})}
}
const ids=["visit-calendar-days","visit-month","visit-prev","visit-next","visit-start","visit-end","lodgify-status","lodgify-refresh","visit-clear-dates"];
const nodes=Object.fromEntries(ids.map(id=>[id,new Element()]));
const ctx={document:{getElementById:id=>nodes[id],querySelector:()=>({content:"https://example.invalid/availability"}),createElement:()=>new Element()},Intl,Date:class MyDate extends Date{constructor(...a){super(...(a.length?a:["2026-12-20T12:00:00Z"]))}static now(){return Date.parse("2026-12-20T12:00:00Z")}},Event:class {constructor(type){this.type=type}},fetch:async()=>({ok:true,json:async()=>({periods:[{start:"2026-12-22",end:"2026-12-24",type:"reserved"}]})})};
vm.runInNewContext(calendar,ctx);await new Promise(r=>setImmediate(r));
const day=n=>nodes["visit-calendar-days"].children.find(x=>x.textContent===String(n)&&x.className==="visit-date");
assert(day(19).disabled);assert(!day(22).disabled);assert(day(22).classes.has("lodgify-occupied"));day(22).click();assert.equal(nodes["visit-start"].value,"2026-12-22");assert.equal(nodes["visit-end"].value,"");day(24).click();assert.equal(nodes["visit-end"].value,"2026-12-24");day(25).click();assert.equal(nodes["visit-start"].value,"2026-12-25");day(21).click();assert.equal(nodes["visit-start"].value,"2026-12-21");assert.equal(nodes["visit-end"].value,"2026-12-25");nodes["visit-clear-dates"].click();assert.equal(nodes["visit-start"].value,"");assert.equal(nodes["visit-end"].value,"");
console.log("OK : calendrier, jour/période, dates passées, Lodgify, Top 10, liens et message, anti-Base64");
