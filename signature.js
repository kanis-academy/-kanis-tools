
const canvas=document.getElementById("signature");
const ctx=canvas.getContext("2d");
canvas.width=1000;
canvas.height=360;
ctx.lineWidth=4;
ctx.lineCap="round";
ctx.lineJoin="round";
ctx.strokeStyle="#10243d";
let drawing=false;
function pos(e){
let r=canvas.getBoundingClientRect();
return [(e.clientX-r.left)*canvas.width/r.width,
(e.clientY-r.top)*canvas.height/r.height];
}
canvas.addEventListener("pointerdown",e=>{
e.preventDefault();
drawing=true;
canvas.setPointerCapture(e.pointerId);
let [x,y]=pos(e);
ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.1,y+.1);ctx.stroke();
});
canvas.addEventListener("pointermove",e=>{
if(!drawing)return;
let [x,y]=pos(e);ctx.lineTo(x,y);ctx.stroke();
});
canvas.addEventListener("pointerup",()=>drawing=false);
canvas.addEventListener("pointercancel",()=>drawing=false);
function clearSign(){ctx.clearRect(0,0,canvas.width,canvas.height);}
function loadSign(){
let src=localStorage.getItem("kanisSignature");
if(src){let img=new Image();img.onload=()=>ctx.drawImage(img,0,0,canvas.width,canvas.height);img.src=src;}
}
loadSign();
