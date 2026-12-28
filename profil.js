
(function(){
let profile=JSON.parse(localStorage.getItem("kanisProfile")||"{}");
document.querySelectorAll("label").forEach(l=>{
let input=l.nextElementSibling;
if(!input||input.tagName!=="INPUT"||input.value)return;
let t=l.textContent.toLowerCase();
let k=t.includes("entreprise")?"entreprise":
t.includes("téléphone")?"telephone":
t.includes("adresse")?"adresse":
t.includes("mail")?"email":
t.includes("nom complet")?"nom":null;
if(k&&!t.includes("client")&&profile[k])input.value=profile[k];
});
})();
