const properties = [
  {title:"Residential Plot Opportunity",type:"Land",purpose:"For Sale",location:"Abuja, FCT",price:"Enquire for price",size:"Sample listing",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"},
  {title:"Commercial Space",type:"Commercial",purpose:"For Lease",location:"Lagos, Nigeria",price:"Enquire for rate",size:"Sample listing",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"},
  {title:"Modern Family Residence",type:"Residential",purpose:"For Lease",location:"Ilorin, Kwara",price:"Enquire for rent",size:"Sample listing",image:"https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"}
];
const grid=document.querySelector("#property-grid");
function render(items){
  grid.innerHTML="";
  if(!items.length){grid.innerHTML='<p>No matching sample listings. Please contact us about your requirements.</p>';return;}
  items.forEach(p=>{
    const card=document.createElement("article");card.className="property-card";
    card.innerHTML=`<div class="property-image" style="background-image:url('${p.image}')"><span class="property-tag">${p.purpose}</span></div><div class="property-body"><h3>${p.title}</h3><p class="property-location">⌖ ${p.location}</p><p class="property-price">${p.price}</p><div class="property-meta"><span>${p.type}</span><span>${p.size}</span></div><p style="margin:18px 0 0"><a class="card-link" href="#contact">REQUEST DETAILS ↗</a></p></div>`;
    grid.appendChild(card);
  });
}
render(properties);
document.querySelector("#search-form").addEventListener("submit",e=>{
  e.preventDefault();
  const type=document.querySelector("#type-filter").value;
  const purpose=document.querySelector("#purpose-filter").value;
  const location=document.querySelector("#location-filter").value.trim().toLowerCase();
  render(properties.filter(p=>(type==="all"||p.type===type)&&(purpose==="all"||p.purpose===purpose)&&(!location||p.location.toLowerCase().includes(location))));
});
document.querySelector(".menu-toggle").addEventListener("click",()=>{
  const nav=document.querySelector(".main-nav"),btn=document.querySelector(".menu-toggle");
  nav.classList.toggle("open");btn.setAttribute("aria-expanded",nav.classList.contains("open"));
});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));
document.querySelector("#year").textContent=new Date().getFullYear();
