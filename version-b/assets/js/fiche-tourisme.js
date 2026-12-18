/* Fiche DATAtourisme — lecture de l'export mutualisé, sans stockage de médias. */
(()=>{'use strict';
const base='https://didoun31770-ui.github.io/tourisme-mutualise/data/tourisme-index-60/jalberterie/';
const $=id=>document.getElementById(id);
const id=new URLSearchParams(location.search).get('id');
const favoriteKey='portail-papa.tourisme.favoris.v1';
const make=(tag,value,cls)=>{const e=document.createElement(tag);if(value!=null)e.textContent=String(value);if(cls)e.className=cls;return e};
const safePath=p=>typeof p==='string'&&!p.startsWith('/')&&!p.includes('..')&&/^[-a-zA-Z0-9_./]+\.json$/.test(p);
const httpUrl=v=>{try{const u=new URL(v);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}};
const favs=()=>{try{const v=JSON.parse(localStorage.getItem(favoriteKey)||'[]');return Array.isArray(v)?v:[]}catch{return []}};
function section(body,title,content){if(!content)return;const s=make('section',null,'tour-detail-section');s.append(make('h2',title));if(typeof content==='string')s.append(make('p',content));else s.append(content);body.append(s)}
function links(values){const wrap=make('div',null,'tour-detail-links');for(const v of values){const href=httpUrl(v);if(!href)continue;const a=make('a','Site internet ↗','tour-link');a.href=href;a.target='_blank';a.rel='noopener noreferrer';wrap.append(a)}return wrap}
function addressText(a){if(!a)return '';return [...(Array.isArray(a.streetAddress)?a.streetAddress:[a.streetAddress]),a.postalCode,a.addressLocality||a.hasAddressCity?.label?.['@fr']].filter(Boolean).join(', ')}
async function run(){try{
if(!id)throw Error('Identifiant manquant');
const response=await fetch(base+'index.json');if(!response.ok)throw Error('Index HTTP '+response.status);
const index=await response.json();const row=index.records?.find(x=>x.id===id);
if(!row||!safePath(row.detail))throw Error('Fiche absente de l’index');
const detailResponse=await fetch(base+row.detail);if(!detailResponse.ok)throw Error('Détail HTTP '+detailResponse.status);
const data=await detailResponse.json();const norm=data.normalized||{},fiche=data.fiche||{},loc=row.location||{};
const title=norm.name||row.label||fiche.label?.['@fr']||'Découverte';
document.title=title+' — Portail Papa';$('place-title').textContent=title;
const address=norm.addresses?.[0]||fiche.isLocatedAt?.[0]?.address?.[0];
$('place-location').textContent=[address?.addressLocality||address?.hasAddressCity?.label?.['@fr'],Number.isFinite(loc.distanceKm)?loc.distanceKm.toFixed(1)+' km à vol d’oiseau':null].filter(Boolean).join(' · ');
const body=$('detail-body');body.replaceChildren();
const favorite=make('button',null,'tour-fav');favorite.type='button';
function updateFav(){const active=favs().includes(id);favorite.textContent=active?'♥ Retirer de nos envies':'♡ Ajouter à nos envies';favorite.setAttribute('aria-pressed',String(active))}
favorite.addEventListener('click',()=>{const set=new Set(favs());if(set.has(id))set.delete(id);else set.add(id);try{localStorage.setItem(favoriteKey,JSON.stringify([...set]));updateFav()}catch(e){console.error(e)}});updateFav();body.append(favorite);
const media=Array.isArray(norm.mediaCandidates)?norm.mediaCandidates:[];const gallery=make('div',null,'tour-detail-gallery');let count=0;
for(const m of media){if(count>=6)break;const src=httpUrl(m.url);if(!src)continue;const figure=make('figure',null,'tour-photo');const img=document.createElement('img');img.src=src;img.alt=title;img.loading=count===0?'eager':'lazy';img.onerror=()=>figure.remove();figure.append(img);const credit=Array.isArray(m.credits)?m.credits.join(', '):m.credits;if(credit)figure.append(make('figcaption','Photo : '+credit));gallery.append(figure);count++}
if(count)body.append(gallery);
section(body,'Présentation',norm.description||norm.shortDescription||fiche.hasDescription?.[0]?.description?.['@fr']||'Aucune description communiquée pour ce lieu.');
if(norm.shortDescription&&norm.description&&norm.shortDescription!==norm.description)section(body,'En bref',norm.shortDescription);
const practical=make('div',null,'tour-detail-practical');const addr=addressText(address);if(addr)practical.append(make('p','Adresse : '+addr));
const phones=Array.isArray(norm.phones)?norm.phones:[];for(const p of phones.slice(0,3)){const line=make('p');line.append('Téléphone : ');const a=make('a',p);a.href='tel:'+String(p).replace(/[^+\d]/g,'');line.append(a);practical.append(line)}
const themes=norm.extended?.themes?.map(x=>x.label).filter(Boolean)||[];if(themes.length)practical.append(make('p','Thèmes : '+themes.join(', ')));
const pets=norm.extended?.petsAllowed;if(typeof pets==='boolean')practical.append(make('p','Animaux : '+(pets?'acceptés':'non acceptés')));
if(practical.children.length)section(body,'Informations pratiques',practical);
const sites=Array.isArray(norm.websites)?norm.websites:[];if(sites.length)section(body,'Pour en savoir plus',links(sites));
const lat=loc.lat??loc.latitude??fiche.isLocatedAt?.[0]?.geo?.latitude;const lon=loc.lon??loc.lng??loc.longitude??fiche.isLocatedAt?.[0]?.geo?.longitude;
if(lat!=null&&lon!=null&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lon))){const a=make('a','Préparer l’itinéraire ↗','tour-link');a.href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(lat+','+lon);a.target='_blank';a.rel='noopener noreferrer';body.append(a)}
body.hidden=false;$('detail-status').textContent='';
}catch(error){$('detail-status').textContent='Impossible de charger cette fiche pour le moment.';console.error('Fiche DATAtourisme',error)}}run();
})();