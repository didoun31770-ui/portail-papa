/* API des messages photos : aucune opération réseau n'est simulée. */
(()=>{"use strict";
function open({title="Photos",message="",operation="upload",working=false,progress=null,onCancel=null}={}){
const dialog=document.createElement("dialog");dialog.className="papa-message";dialog.dataset.operation=operation;
const heading=document.createElement("h2");heading.textContent=title;
const body=document.createElement("div");body.className="papa-message-body";
const status=document.createElement("p");status.setAttribute("role","status");status.setAttribute("aria-live","polite");body.append(status);
const bar=document.createElement("progress");bar.setAttribute("aria-label","Progression du traitement");body.append(bar);
const actions=document.createElement("div");actions.className="papa-message-actions";
const close=document.createElement("button");close.type="button";close.textContent="J’ai compris";close.className="primary";close.onclick=()=>dialog.close();actions.append(close);
dialog.append(heading,body,actions);document.body.append(dialog);
let busy=false;function update({title:nextTitle,message:nextMessage,working:nextWorking,progress:nextProgress,outcome}={}){
if(nextTitle!==undefined)heading.textContent=nextTitle;
if(nextMessage!==undefined)status.textContent=nextMessage;
if(nextWorking!==undefined)busy=!!nextWorking;
status.dataset.state=busy?"working":outcome||"";
close.hidden=busy;bar.hidden=!busy;
if(Number.isFinite(nextProgress)){bar.max=100;bar.value=Math.max(0,Math.min(100,nextProgress))}else if(busy)bar.removeAttribute("value");
}
dialog.addEventListener("cancel",e=>{if(busy){e.preventDefault();if(onCancel)onCancel()}});
dialog.addEventListener("close",()=>dialog.remove(),{once:true});
update({message,working,progress});dialog.showModal();
return {dialog,update,close:()=>{if(!busy)dialog.close()}};
}
window.PapaPhotoMessages=Object.freeze({open});
})();