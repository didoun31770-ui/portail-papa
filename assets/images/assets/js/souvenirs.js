'use strict';
const albums = {
  'cascade-ars.html': [
    {file:'cascade-ars-01.webp',alt:'Souvenir de la cascade d’Ars — photographie 1'},
    {file:'cascade-ars-02.webp',alt:'Souvenir de la cascade d’Ars — photographie 2'},
    {file:'cascade-ars-03.webp',alt:'Souvenir de la cascade d’Ars — photographie 3'},
    {file:'cascade-ars-04.webp',alt:'Souvenir de la cascade d’Ars — photographie 4'},
    {file:'cascade-ars-05.webp',alt:'Souvenir de la cascade d’Ars — photographie 5'},
    {file:'cascade-ars-06.webp',alt:'Souvenir de la cascade d’Ars — photographie 6'},
    {file:'cascade-ars-07.webp',alt:'Souvenir de la cascade d’Ars — photographie 7'},
  ],
  'via-ferrata.html': [
    {file:'via-ferrata-01.webp',alt:'Souvenir de la via ferrata de Saint-Antonin — photographie 1'},
    {file:'via-ferrata-02.webp',alt:'Souvenir de la via ferrata de Saint-Antonin — photographie 2'},
    {file:'via-ferrata-03.webp',alt:'Souvenir de la via ferrata de Saint-Antonin — photographie 3'},
    {file:'via-ferrata-04.webp',alt:'Souvenir de la via ferrata de Saint-Antonin — photographie 4'},
    {file:'via-ferrata-05.webp',alt:'Souvenir de la via ferrata de Saint-Antonin — photographie 5'},
    {file:'via-ferrata-06.webp',alt:'Souvenir de la via ferrata de Saint-Antonin — photographie 6'},
  ],
};
const name=location.pathname.split('/').pop();
const container=document.getElementById('album');
if(container){const photos=albums[name]||[];for(const photo of photos){if(!/^[a-z0-9-]+\.webp$/.test(photo.file))continue;const figure=document.createElement('figure');const a=document.createElement('a');a.href='../assets/images/souvenirs/'+photo.file;a.target='_blank';a.rel='noopener';const img=document.createElement('img');img.src=a.href;img.alt=photo.alt||'';img.loading='lazy';a.append(img);figure.append(a);if(photo.caption){const caption=document.createElement('figcaption');caption.textContent=photo.caption;figure.append(caption)}container.append(figure)}const empty=document.getElementById('album-empty');if(empty)empty.hidden=photos.length>0}
