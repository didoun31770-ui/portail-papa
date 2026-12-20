export const ZONES=["jalberterie","savignac","ispagnac"];
export const FAVORITE_KEY="tourisme:favorites:v1:";
export const TOP_KEY="portail-papa:tourisme:top10:v1";
export const cleanIds=items=>Array.isArray(items)?[...new Set(items.filter(id=>typeof id==="string"&&id.length>0&&id.length<=512))]:[];
export function readLocal(storage,key,fallback){try{return cleanIds(JSON.parse(storage.getItem(key)??(fallback?storage.getItem(fallback):null)??"[]"))}catch{return []}}
export function outingIds(mode,favorites,mine,other){return cleanIds(mode==="favorites"?favorites:mode==="mine"?mine:mode==="other"?other:[...mine,...other])}
export function dateValid(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!isNaN(Date.parse(s))&&new Date(s+"T12:00:00Z").toISOString().slice(0,10)===s}
export function validSelection(start,end,today){return dateValid(start)&&start>=today&&(!end||(dateValid(end)&&end>=start))}
export function formatDate(s){return new Date(s+"T12:00:00Z").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}
export function datePhrase(start,end){return !end||end===start?"le "+formatDate(start):"du "+formatDate(start)+" au "+formatDate(end)}
export function ficheLink(base,outing){if(!outing||!ZONES.includes(outing.zone)||typeof outing.id!=="string"||!outing.id)return "";const u=new URL("explorer/",base);u.searchParams.set("zone",outing.zone);u.searchParams.set("fiche",outing.id);return u.href}
export function buildMessage({start,end,note="",outing=null,role=null,base}){const salutation=role==="superadmin"?"Salut Papa !":role==="user"?"Salut Sylvain !":"Salut !";const date=datePhrase(start,end);return salutation+"\n\nEst-ce que tu es libre "+date+(outing?" pour faire cette sortie ensemble ?\n\n"+outing.label+"\n"+ficheLink(base,outing):" pour qu’on se retrouve à la Jalberterie ?")+(note.trim()?"\n\n"+note.trim():"")+"\n\nÇa te dirait ?"}
