/* Prévisions réelles sur la page Venir, source Open-Meteo. */
(()=>{"use strict";
const host=document.getElementById("visit-forecast");if(!host)return;
const names={0:"Soleil",1:"Peu nuageux",2:"Éclaircies",3:"Couvert",45:"Brouillard",48:"Brouillard",51:"Bruine",53:"Bruine",55:"Bruine",61:"Pluie",63:"Pluie",65:"Forte pluie",71:"Neige",73:"Neige",75:"Neige",80:"Averses",81:"Averses",82:"Averses",95:"Orages",96:"Orages",99:"Orages"};
const url=new URL("https://api.open-meteo.com/v1/forecast");
url.search=new URLSearchParams({latitude:"44.137844",longitude:"1.897587",daily:"weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",timezone:"Europe/Paris",forecast_days:"5"}).toString();
fetch(url).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).then(data=>{
const d=data.daily;if(!d||!Array.isArray(d.time))throw Error("Données indisponibles");
const list=document.createElement("div");list.className="visit-forecast-list";
d.time.forEach((date,i)=>{const row=document.createElement("div");row.className="visit-forecast-day";const day=document.createElement("strong");day.textContent=new Date(date+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});const detail=document.createElement("span");detail.textContent=(names[d.weather_code[i]]||"Variable")+" · Pluie "+d.precipitation_probability_max[i]+" %";const temp=document.createElement("b");temp.textContent=Math.round(d.temperature_2m_min[i])+" / "+Math.round(d.temperature_2m_max[i])+" °C";row.append(day,detail,temp);list.append(row)});
host.replaceChildren(list);
}).catch(()=>{host.textContent="Prévisions indisponibles pour le moment. Tu peux consulter la météo détaillée.";});
})();