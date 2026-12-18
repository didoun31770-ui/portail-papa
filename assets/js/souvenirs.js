'use strict';
// Les photos sont déclarées ici uniquement après sélection et publication des versions optimisées.
// Exemple : {file:'cascade-ars-01.webp',alt:'Description de la photo',caption:'Un moment partagé'}
const albums={'cascade-ars.html':[],'via-ferrata.html':[]};
const name=location.pathname.split('/').pop();
const container=document.getElementById('album');
if(container){const photos=albums[name]||[];for(const photo of photos){if(!/^[a-z0-9-]+\.webp$/.test(photo.file))continue;const figure=document.createElement('figure');const a=document.createElement('a');a.href='../assets/images/souvenirs/'+photo.file;a.target='_blank';a.rel='noopener';const img=document.createElement('img');img.src=a.href;img.alt=photo.alt||'';img.loading='lazy';a.append(img);figure.append(a);if(photo.caption){const caption=document.createElement('figcaption');caption.textContent=photo.caption;figure.append(caption)}container.append(figure)}const empty=document.getElementById('album-empty');if(empty)empty.hidden=photos.length>0}
