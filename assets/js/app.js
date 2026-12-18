
'use strict';
const $ = id => document.getElementById(id);
const seed = JSON.parse($('profile').textContent);
const original = document.documentElement.cloneNode(true);
const defaults = {
  ...seed, phone:'', route:'https://waze.com/ul?ll=44.137844%2C1.897587&navigate=yes',
  jalSite:'https://la-jalberterie.com/', jalBook:'https://lajalberterie.fr/livret/',
  savSite:'https://didoun31770-ui.github.io/savignac-renaissance/renaissance-v2.html', savBook:'', calendar:''
};
const keys = {
  route:'Itinéraire vers la Jalberterie', jalSite:'Site de la Jalberterie', jalBook:'Livret de la Jalberterie',
  savSite:'Site de Savignac-Mona', savBook:'Livret de Savignac-Mona', calendar:'Lien vers les disponibilités'
};
const prefix = 'portail-famille-v1:' + seed.id + ':';
const locationDomain = {lat:44.1377759,lon:1.8976153,label:'La Jalberterie, Varen'};
const freshId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
const safeLink = value => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
};
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(prefix + key, JSON.stringify(value)); return true; }
  catch { return false; }
}
let config = {...defaults,...load('settings',{})};
const savedNotes = load('notes',[]);
let notes = Array.isArray(savedNotes) ? savedNotes.filter(item => item && typeof item.text === 'string') : [];
let weatherStarted = false;
function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function link(label, url) {
  const node = element('a',label,'control');
  node.href = url;
  node.target = '_blank';
  node.rel = 'noopener';
  return node;
}
function openDialog(id) {
  const current = document.querySelector('dialog[open]');
  if (current?.id === id) return;
  current?.close();
  $(id).showModal();
  if (id === 'weather' && !weatherStarted) {
    weatherStarted = true;
    forecast(locationDomain);
  }
  if (id === 'settings') {
    for (const [key,value] of Object.entries(config)) {
      if ($('settings-form').elements.namedItem(key)) $('settings-form').elements.namedItem(key).value = value;
    }
  }
}
for (const dialog of document.querySelectorAll('dialog')) {
  const close = element('button','×','close');
  close.type = 'button';
  close.setAttribute('aria-label','Fermer');
  close.addEventListener('click',() => dialog.close());
  dialog.querySelector('.dialog-head').append(close);
}
document.addEventListener('click',event => {
  const opener = event.target.closest('[data-open]');
  if (opener) openDialog(opener.dataset.open);
});
for (const [key,label] of Object.entries(keys)) {
  const field = element('label',label,'field');
  const input = element('input');
  input.type = 'url';
  input.name = key;
  input.placeholder = 'https://…';
  field.append(input);
  $('settings-links').append(field);
}
function displayLinks(id, domainSite, domainBook) {
  const target = $(id);
  const site = safeLink(config[domainSite]);
  const book = safeLink(config[domainBook]);
  target.replaceChildren(
    site ? link('Ouvrir le site internet',site) : element('p','Adresse du site à renseigner.','muted'),
    book ? link('Ouvrir le livret d’accueil',book) : element('p','Livret d’accueil bientôt disponible.','muted')
  );
}
function updatePortal() {
  document.title = $('portal-label').textContent = 'Portail ' + config.name;
  $('greeting').textContent = 'Bonjour ' + config.name;
  $('route-label').textContent = config.routeLabel;
  $('route-link').href = safeLink(config.route) || defaults.route;
  displayLinks('jal-links','jalSite','jalBook');
  $('jal-links').append(link('Fiche du gîte sur Tarn-et-Garonne Tourisme','https://www.tourisme-tarnetgaronne.fr/hebergement-locatif/gite-de-la-jalberterie/'));
  displayLinks('sav-links','savSite','savBook');
  const calendar = safeLink(config.calendar);
  $('calendar-info').textContent = calendar
    ? 'Consulte les disponibilités du gîte, puis propose un créneau à Sylvain.'
    : 'Le calendrier du gîte reste à relier au portail. Tu peux déjà proposer un créneau à Sylvain.';
  $('calendar-link').replaceChildren(...(calendar ? [link('Consulter les disponibilités',calendar)] : []));
  $('calendar-link').hidden = !calendar;
}
$('settings-form').addEventListener('submit',event => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget));
  for (const key of Object.keys(values)) values[key] = values[key].trim();
  values.phone = values.phone.replace(/[\s().-]/g,'');
  if (!values.name || !values.routeLabel || (values.phone && !/^\+?\d{8,15}$/.test(values.phone))) {
    $('settings-status').textContent = 'Vérifie le nom, le titre du bouton ou le numéro de téléphone.';
    return;
  }
  for (const key of Object.keys(keys)) {
    if (values[key] && !safeLink(values[key])) {
      $('settings-status').textContent = keys[key] + ' doit commencer par https://.';
      return;
    }
  }
  config = {...config,...values};
  updatePortal();
  $('settings-status').textContent = save('settings',config) ? 'Réglages enregistrés.' : 'Réglages appliqués pour cette session.';
});
$('call-button').addEventListener('click',() => {
  if (config.phone) location.href = 'tel:' + config.phone;
  else openDialog('contact');
});

$('duplicate-form').addEventListener('submit',event => {
  event.preventDefault();
  const name = $('duplicate-name').value.trim();
  const routeLabel = $('duplicate-route').value.trim();
  if (!name || !routeLabel) return;
  const copy = original.cloneNode(true);
  copy.querySelector('#profile').textContent = JSON.stringify({id:freshId(),name,routeLabel}).replace(/</g,'\\u003c');
  const download = element('a');
  const blobUrl = URL.createObjectURL(new Blob(['<!doctype html>\n',copy.outerHTML],{type:'text/html;charset=utf-8'}));
  download.href = blobUrl;
  download.download = 'Portail-' + (name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'') || 'Famille') + '-V1.html';
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl),3000);
  $('duplicate-status').textContent = 'Copie préparée pour téléchargement.';
});
function drawNotes() {
  $('note-list').replaceChildren(...notes.map(note => {
    const item = element('li','','check-row');
    const label = element('label');
    const check = element('input');
    check.type = 'checkbox';
    check.checked = !!note.selected;
    check.addEventListener('change',() => {
      note.selected = check.checked;
      saveNotes();
      $('notes-send').disabled = !notes.some(item => item.selected);
    });
    label.append(check,element('span',note.text));
    const remove = element('button','Retirer','control');
    remove.type = 'button';
    remove.setAttribute('aria-label','Retirer la recommandation : ' + note.text);
    remove.addEventListener('click',() => {
      if (!confirm('Retirer cette recommandation ?')) return;
      notes = notes.filter(item => item !== note);
      saveNotes();
      drawNotes();
    });
    item.append(label,remove);
    return item;
  }));
  $('notes-send').disabled = !notes.some(note => note.selected);
}
function saveNotes() {
  $('notes-status').textContent = save('notes',notes) ? '' : 'Liste conservée pour cette session.';
}
$('notes-form').addEventListener('submit',event => {
  event.preventDefault();
  const text = $('note-text').value.trim();
  if (!text) return;
  notes.push({text,selected:false});
  $('note-text').value = '';
  saveNotes();
  drawNotes();
  $('note-text').focus();
});
function prepareShare(text) {
  $('share-text').value = text;
  $('share-status').textContent = '';
  $('share-sms').hidden = !config.phone;
  $('share-device').hidden = typeof navigator.share !== 'function';
  updateSms();
  openDialog('share');
}
function updateSms() {
  const join = /iPad|iPhone|iPod/.test(navigator.userAgent) ? '&' : '?';
  if (config.phone) $('share-sms').href = 'sms:' + config.phone + join + 'body=' + encodeURIComponent($('share-text').value);
}
$('share-text').addEventListener('input',updateSms);
$('notes-send').addEventListener('click',() => {
  const lines = notes.filter(note => note.selected).map(note => '• ' + note.text);
  if (lines.length) prepareShare('Bonjour Sylvain,\n\nVoici mes recommandations :\n' + lines.join('\n') + '\n\n' + config.name);
});
$('share-device').addEventListener('click',async () => {
  try { await navigator.share({text:$('share-text').value}); }
  catch (error) { if (error.name !== 'AbortError') $('share-status').textContent = 'Partage indisponible. Tu peux copier le message.'; }
});
$('share-copy').addEventListener('click',async () => {
  try {
    await navigator.clipboard.writeText($('share-text').value);
    $('share-status').textContent = 'Message copié.';
  } catch {
    $('share-text').focus();
    $('share-text').select();
    $('share-status').textContent = document.execCommand('copy') ? 'Message copié.' : 'Texte sélectionné. Utilise la commande Copier.';
  }
});
$('visit-form').addEventListener('submit',event => {
  event.preventDefault();
  const date = new Date($('visit-date').value + 'T12:00');
  const day = new Intl.DateTimeFormat('fr-FR',{dateStyle:'long'}).format(date);
  const time = $('visit-time').value.replace(':',' h ');
  const note = $('visit-note').value.trim();
  prepareShare('Bonjour Sylvain,\n\nEst-ce que je peux passer à la Jalberterie le ' + day + ' à ' + time + ' ?\n' + (note ? note + '\n' : '') + '\n' + config.name);
});
const now = new Date();
$('visit-date').min = [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');

async function getJson(url, params, timeout = 12000) {
  const full = new URL(url);
  full.search = new URLSearchParams(params);
  const response = await fetch(full,{signal:AbortSignal.timeout(timeout)});
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}
async function geocode(address) {
  const data = await getJson('https://data.geopf.fr/geocodage/search',{q:address,limit:5});
  return (data.features || []).map(feature => {
    const [lon,lat] = feature.geometry.coordinates;
    return {lat,lon,label:feature.properties.label};
  });
}
function gps() {
  return new Promise((resolve,reject) => {
    if (!window.isSecureContext || !navigator.geolocation) {
      reject(new Error('Le GPS est indisponible dans cet aperçu. Choisis « Autre adresse ou commune ».'));
      return;
    }
    navigator.geolocation.getCurrentPosition(({coords}) => {
      resolve({lat:coords.latitude,lon:coords.longitude,label:'Ta position'});
    },error => {
      const messages = {1:'Accès à la position refusé.',2:'Position introuvable.',3:'La recherche GPS a pris trop de temps.'};
      reject(new Error((messages[error.code] || 'Position indisponible.') + ' Tu peux saisir une adresse ou une commune.'));
    },{enableHighAccuracy:false,maximumAge:60000,timeout:12000});
  });
}
function distance(origin,lat,lon) {
  const toRad = Math.PI / 180;
  const halfLat = Math.sin((lat - origin.lat) * toRad / 2);
  const halfLon = Math.sin((lon - origin.lon) * toRad / 2);
  const value = halfLat ** 2 + Math.cos(origin.lat * toRad) * Math.cos(lat * toRad) * halfLon ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1,value)));
}
const fuelApi = 'https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2';
let stations = [];
let fuelRequest = 0;
function resetFuel() {
  fuelRequest++;
  stations = [];
  $('fuel-results').replaceChildren();
  $('fuel-status').textContent = '';
}
$('fuel-origin').addEventListener('change',() => {
  const address = $('fuel-origin').value === 'address';
  $('fuel-address-row').hidden = !address;
  $('fuel-address').required = address;
  resetFuel();
});
for (const id of ['fuel-type','fuel-radius','fuel-address']) $(id).addEventListener('input',resetFuel);
const priceFormat = new Intl.NumberFormat('fr-FR',{minimumFractionDigits:3,maximumFractionDigits:3});
const kmFormat = new Intl.NumberFormat('fr-FR',{maximumFractionDigits:1});
function renderStations() {
  const price = $('fuel-sort').value === 'price';
  const ordered = [...stations].sort((a,b) => price ? a.price - b.price || a.km - b.km : a.km - b.km || a.price - b.price);
  $('fuel-results').replaceChildren(...ordered.map(row => {
    const item = element('li');
    const station = [row.address,row.city].filter(Boolean).join(' · ');
    const date = row.date && new Date(row.date);
    const declared = date && !Number.isNaN(date.valueOf()) ? ' · Mis à jour le ' + date.toLocaleDateString('fr-FR') : '';
    item.append(
      element('strong',priceFormat.format(row.price) + ' €/L · ' + (station || 'Station-service')),
      element('small',kmFormat.format(row.km) + ' km à vol d’oiseau' + declared),
      link('Itinéraire Waze','https://waze.com/ul?ll=' + row.lat + ',' + row.lon + '&navigate=yes')
    );
    return item;
  }));
}
$('fuel-sort').addEventListener('change',renderStations);
async function stationRows(origin,radius,type,request) {
  const select = ['id','adresse','ville','geom','latitude','longitude',type + '_prix',type + '_maj',type + '_rupture_type'].join(',');
  const baseWhere = type + '_prix IS NOT NULL';
  const where = "within_distance(geom, geom'POINT(" + origin.lon + ' ' + origin.lat + ")', " + radius + 'km) AND ' + baseWhere;
  const records = [];
  try {
    for (let offset = 0; request === fuelRequest; offset += 100) {
      const page = await getJson(fuelApi + '/records',{select,where,limit:100,offset,order_by:'id'});
      records.push(...page.results);
      if (page.results.length < 100 || records.length >= page.total_count) break;
    }
    return records;
  } catch (error) {
    if (request !== fuelRequest) return [];
    return getJson(fuelApi + '/exports/json',{select,where:baseWhere},18000);
  }
}
$('fuel-form').addEventListener('submit',async event => {
  event.preventDefault();
  resetFuel();
  const request = fuelRequest;
  const choice = $('fuel-origin').value;
  const type = $('fuel-type').value;
  const radius = Number($('fuel-radius').value);
  let origin = locationDomain;
  try {
    if (choice === 'gps') {
      $('fuel-status').textContent = 'Recherche de ta position…';
      origin = await gps();
    }
    if (choice === 'address') {
      $('fuel-status').textContent = 'Recherche du lieu…';
      try { [origin] = await geocode($('fuel-address').value.trim()); }
      catch { throw new Error('La recherche d’adresse est indisponible. Réessaie ou choisis un autre point de départ.'); }
      if (!origin) throw new Error('Adresse introuvable. Essaie le nom de la commune ou son code postal.');
    }
  } catch (error) {
    if (request === fuelRequest) $('fuel-status').textContent = error.message;
    return;
  }
  if (request !== fuelRequest) return;
  $('fuel-status').textContent = 'Chargement des prix autour de ' + origin.label + '…';
  try {
    const records = await stationRows(origin,radius,type,request);
    if (request !== fuelRequest) return;
    stations = records.flatMap(row => {
      const lat = row.geom?.lat ?? Number(row.latitude) / 100000;
      const lon = row.geom?.lon ?? Number(row.longitude) / 100000;
      const price = Number(row[type + '_prix']);
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || !(price > 0) || row[type + '_rupture_type']) return [];
      const km = distance(origin,lat,lon);
      return km <= radius ? [{lat,lon,km,price,address:row.adresse,city:row.ville,date:row[type + '_maj']}] : [];
    });
    $('fuel-status').textContent = stations.length
      ? stations.length + ' station' + (stations.length > 1 ? 's' : '') + ' · ' + origin.label
      : 'Aucune station avec ce carburant dans ce rayon. Essaie un rayon plus large.';
    renderStations();
  } catch {
    if (request === fuelRequest) $('fuel-status').textContent = 'Les prix sont momentanément indisponibles. Réessaie ou ouvre la source officielle ci-dessous.';
  }
});

let weatherRequest = 0;
const weatherDay = new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'short'});
const degrees = value => Number.isFinite(value) ? Math.round(value) + ' °C' : '—';
const percent = value => Number.isFinite(value) ? value + ' %' : '—';
const wind = value => Number.isFinite(value) ? Math.round(value) + ' km/h' : '—';
function conditions(code) {
  if (code === 0) return 'Ciel dégagé';
  if (code <= 2) return 'Partiellement nuageux';
  if (code === 3) return 'Couvert';
  if (code <= 48) return 'Brouillard';
  if (code <= 57) return 'Bruine';
  if (code <= 67) return 'Pluie';
  if (code <= 77) return 'Neige';
  if (code <= 82) return 'Averses';
  if (code <= 86) return 'Averses de neige';
  return Number.isFinite(code) ? 'Orages' : 'Conditions indisponibles';
}
async function forecast(place) {
  const request = ++weatherRequest;
  const container = $('weather-results');
  container.replaceChildren();
  $('weather-status').textContent = 'Chargement des prévisions…';
  try {
    const data = await getJson('https://api.open-meteo.com/v1/forecast',{
      latitude:place.lat,longitude:place.lon,timezone:'Europe/Paris',forecast_days:7,
      current:'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
      daily:'temperature_2m_min,temperature_2m_max,precipitation_probability_max,weather_code',
      hourly:'temperature_2m,precipitation_probability,wind_speed_10m'
    });
    if (request !== weatherRequest) return;
    const {current,daily,hourly} = data;
    const list = element('ul','','list');
    daily.time.forEach((day,index) => {
      const item = element('li');
      const details = element('details');
      const label = weatherDay.format(new Date(day + 'T12:00:00'));
      details.append(
        element('summary',label + ' · ' + degrees(daily.temperature_2m_min[index]) + ' / ' + degrees(daily.temperature_2m_max[index])),
        element('p',conditions(daily.weather_code[index]) + ' · Risque de pluie ' + percent(daily.precipitation_probability_max[index]))
      );
      details.addEventListener('toggle',() => {
        if (!details.open || details.querySelector('ul')) return;
        const hours = element('ul','','list');
        hourly.time.forEach((time,i) => {
          if (time.startsWith(day)) hours.append(element('li',time.slice(11) + ' · ' + degrees(hourly.temperature_2m[i]) + ' · Pluie ' + percent(hourly.precipitation_probability[i]) + ' · Vent ' + wind(hourly.wind_speed_10m[i])));
        });
        details.append(hours);
      });
      item.append(details);
      list.append(item);
    });
    container.append(
      element('h3',place.label),
      element('p',degrees(current.temperature_2m),'weather-now'),
      element('p',conditions(current.weather_code) + ' · Ressenti ' + degrees(current.apparent_temperature) + ' · Vent ' + wind(current.wind_speed_10m)),
      element('h3','Les sept prochains jours'),
      list
    );
    $('weather-status').textContent = '';
  } catch {
    if (request === weatherRequest) $('weather-status').textContent = 'La météo est momentanément indisponible. Réessaie dans quelques instants.';
  }
}
$('weather-varen').addEventListener('click',() => forecast(locationDomain));
$('weather-form').addEventListener('submit',async event => {
  event.preventDefault();
  const query = $('weather-place').value.trim();
  if (!query) return;
  const request = ++weatherRequest;
  $('weather-status').textContent = 'Recherche de la commune…';
  const container = $('weather-results');
  container.replaceChildren();
  try {
    const places = await geocode(query);
    if (request !== weatherRequest) return;
    if (!places.length) {
      $('weather-status').textContent = 'Commune introuvable. Essaie son nom complet ou son code postal.';
      return;
    }
    if (places.length === 1) return forecast(places[0]);
    $('weather-status').textContent = 'Choisis le lieu voulu.';
    for (const place of places) {
      const button = element('button',place.label,'control');
      button.type = 'button';
      button.addEventListener('click',() => forecast(place));
      container.append(button);
    }
  } catch {
    if (request === weatherRequest) $('weather-status').textContent = 'La recherche est momentanément indisponible.';
  }
});
updatePortal();
drawNotes();
