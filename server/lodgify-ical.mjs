/* PAPA-100 — parseur iCalendar côté serveur uniquement.
   Ne jamais exposer le flux ICS Lodgify ni ses métadonnées aux navigateurs.
   V1: événements datés sur journée entière uniquement; fail closed sinon. */
const isoDate=s=>{if(!/^\d{8}$/.test(s))throw Error("Date iCal invalide");const x=s.slice(0,4)+"-"+s.slice(4,6)+"-"+s.slice(6,8);const d=new Date(x+"T00:00:00Z");if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==x)throw Error("Date iCal invalide");return x};
const nextDay=s=>{const d=new Date(s+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10)};
export function parseLodgifyCalendar(ics){
 if(typeof ics!=="string"||ics.length>2_000_000)throw Error("Flux iCal absent ou trop volumineux");
 const lines=ics.replace(/\r\n?/g,"\n").split("\n").reduce((acc,line)=>{if(/^[ \t]/.test(line)&&acc.length)acc[acc.length-1]+=line.slice(1);else acc.push(line);return acc},[]);
 if(!lines.some(l=>l.trim()==="BEGIN:VCALENDAR")||!lines.some(l=>l.trim()==="END:VCALENDAR"))throw Error("Flux iCal incomplet");
 let current=null;const periods=[];
 for(const line of lines){
  if(line==="BEGIN:VEVENT"){if(current)throw Error("Événement imbriqué");current={};continue}
  if(line==="END:VEVENT"){if(!current)throw Error("Événement invalide");
   if(current.recurrence||current.exdate)throw Error("Récurrences iCal non prises en charge : synchronisation refusée");
   if(!current.start||!current.end)throw Error("Dates de réservation manquantes");
   if(current.end<=current.start)throw Error("Période iCal invalide");
   if(current.status!=="CANCELLED")periods.push({start:current.start,endExclusive:current.end});
   current=null;continue;
  }
  if(!current)continue;
  const colon=line.indexOf(":");if(colon<0)continue;const key=line.slice(0,colon).toUpperCase(),value=line.slice(colon+1).trim();
  const field=key.split(";")[0];
  if(field==="RRULE"||field==="RDATE"||field==="RECURRENCE-ID")current.recurrence=true;
  if(field==="EXDATE")current.exdate=true;
  if(field==="STATUS")current.status=value.toUpperCase();
  if(field==="DTSTART"||field==="DTEND"){
   if(!key.includes("VALUE=DATE")&&value.length!==8)throw Error("Événement horaire non pris en charge : synchronisation refusée");
   if(!/^\d{8}$/.test(value))throw Error("Événement horaire non pris en charge : synchronisation refusée");
   current[field==="DTSTART"?"start":"end"]=isoDate(value);
  }
 }
 if(current)throw Error("Événement non terminé");
 const sorted=periods.sort((a,b)=>a.start.localeCompare(b.start)||a.endExclusive.localeCompare(b.endExclusive));
 const merged=[];for(const p of sorted){const last=merged.at(-1);if(last&&p.start<=last.endExclusive){if(p.endExclusive>last.endExclusive)last.endExclusive=p.endExclusive}else merged.push({...p})}
 return merged.map(p=>({start:p.start,endExclusive:p.endExclusive,lastOccupiedDay:nextDayBackward(p.endExclusive)}));
}
function nextDayBackward(s){const d=new Date(s+"T00:00:00Z");d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)}
export function intersectsBooking(start,endExclusive,periods){return periods.some(p=>start<p.endExclusive&&p.start<endExclusive)}
