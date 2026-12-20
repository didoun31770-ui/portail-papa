/* Chronologie indépendante pour chaque domaine. Contenu stocké dans les JSON dédiés. */
(() => {
  const feed=document.getElementById('domainNewsFeed');
  if(!feed)return;
  const element=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
  const validDate=date=>typeof date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&!Number.isNaN(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date;
  const validImage=image=>typeof image==='string'&&/^assets\/images\/[a-zA-Z0-9_/-]+\.(?:webp|jpe?g|png)$/i.test(image)&&!image.includes('..');
  function render(rows){
    if(!Array.isArray(rows))throw new Error('Données invalides');
    const entries=rows.filter(row=>row&&validDate(row.date)&&typeof row.title==='string'&&row.title.trim()&&typeof row.text==='string').sort((a,b)=>b.date.localeCompare(a.date));
    feed.replaceChildren();
    if(!entries.length){feed.append(element('p','Aucune actualité publiée pour le moment.','domain-news-empty'));return;}
    for(const entry of entries){
      const article=element('article',undefined,'domain-news-entry');
      if(validImage(entry.image)){const img=element('img');img.src=entry.image;img.alt=typeof entry.alt==='string'?entry.alt:'';img.loading='lazy';article.append(img);}
      const copy=element('div',undefined,'domain-news-copy');
      const date=element('time',new Intl.DateTimeFormat('fr-FR',{dateStyle:'long',timeZone:'UTC'}).format(new Date(entry.date)));date.dateTime=entry.date;
      copy.append(date,element('h2',entry.title),element('p',entry.text));if(Array.isArray(entry.links)){const links=element('div',undefined,'domain-news-links');for(const item of entry.links){if(!item||typeof item.label!=='string'||!item.label.trim()||typeof item.url!=='string')continue;let url;try{url=new URL(item.url)}catch{continue}if(url.protocol!=='https:'||url.hostname!=='chateaudesavignacmona.fr')continue;const a=element('a',item.label,'domain-news-link');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';links.append(a)}if(links.childElementCount)copy.append(links)}article.append(copy);feed.append(article);
    }
  }
  fetch(feed.dataset.newsSource,{cache:'no-cache'}).then(response=>{if(!response.ok)throw new Error('Chargement impossible');return response.json();}).then(render).catch(()=>feed.replaceChildren(element('p','Les actualités sont momentanément indisponibles.','domain-news-empty')));
})();
