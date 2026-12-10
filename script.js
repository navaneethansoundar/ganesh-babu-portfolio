const pages=[...document.querySelectorAll('.page')];
const links=[...document.querySelectorAll('.nav-link')];
const nav=document.querySelector('.nav');
function showPage(id){
  if(!document.getElementById(id)) return;
  pages.forEach(page=>page.classList.toggle('active',page.id===id));
  links.forEach(link=>link.classList.toggle('active',link.dataset.page===id));
  nav.classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
  window.scrollTo({top:0,behavior:'smooth'});
  history.replaceState(null,'','#'+id);
}
links.forEach(link=>link.addEventListener('click',()=>showPage(link.dataset.page)));
document.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>showPage(button.dataset.go)));
document.querySelector('.menu-toggle').addEventListener('click',()=>{
  const opened=nav.classList.toggle('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded',String(opened));
});
const initial=location.hash.slice(1);
if(initial && document.getElementById(initial)) showPage(initial);

// =========================================
// PROJECT IMAGE GALLERY
// =========================================
const projectImages = {

  "al-meera": [
    "assets/projects/Al Meera Outlets/Picture36.jpg",
    "assets/projects/Al Meera Outlets/Picture37.png",
    "assets/projects/Al Meera Outlets/Picture38.png",
    "assets/projects/Al Meera Outlets/Picture39.png",
    "assets/projects/Al Meera Outlets/Picture40.png",
    "assets/projects/Al Meera Outlets/Picture41.png",
    "assets/projects/Al Meera Outlets/Picture42.png"
  ],

  "al-thumama": [
  "assets/projects/Al Thumama Stadium/Picture29.png",
  "assets/projects/Al Thumama Stadium/Picture30.png",
  "assets/projects/Al Thumama Stadium/Picture31.png",
  "assets/projects/Al Thumama Stadium/Picture32.png",
  "assets/projects/Al Thumama Stadium/Picture33.png",
  "assets/projects/Al Thumama Stadium/Picture34.png",
  "assets/projects/Al Thumama Stadium/Picture35.png"
  ],

  "kafd": [
  "assets/projects/King Abdullah Financial District/Picture24.png",
  "assets/projects/King Abdullah Financial District/Picture25.png",
  "assets/projects/King Abdullah Financial District/Picture26.png",
  "assets/projects/King Abdullah Financial District/Picture27.png",
  "assets/projects/King Abdullah Financial District/Picture28.png"
  ],

  "kingdom-centre": [
  "assets/projects/Kingdom Centre/Picture17.png",
  "assets/projects/Kingdom Centre/Picture18.png",
  "assets/projects/Kingdom Centre/Picture19.png",
  "assets/projects/Kingdom Centre/Picture20.png",
  "assets/projects/Kingdom Centre/Picture21.png",
  "assets/projects/Kingdom Centre/Picture22.png",
  "assets/projects/Kingdom Centre/Picture23.png"
  ],

  "lusail": [
    "assets/projects/Lusail Plaza Tower/Picture1.jpg",
    "assets/projects/Lusail Plaza Tower/Picture2.jpg",
    "assets/projects/Lusail Plaza Tower/Picture3.jpg",
    "assets/projects/Lusail Plaza Tower/Picture4.jpg",
    "assets/projects/Lusail Plaza Tower/Picture5.jpg",
    "assets/projects/Lusail Plaza Tower/Picture6.jpg",
    "assets/projects/Lusail Plaza Tower/Picture7.jpg"
  ],

  "ilmi": [
  "assets/projects/ILMI Science Discovery & Innovation Centre - Misk City/Picture11.png",
  "assets/projects/ILMI Science Discovery & Innovation Centre - Misk City/Picture12.png",
  "assets/projects/ILMI Science Discovery & Innovation Centre - Misk City/Picture13.png",
  "assets/projects/ILMI Science Discovery & Innovation Centre - Misk City/Picture14.png",
  "assets/projects/ILMI Science Discovery & Innovation Centre - Misk City/Picture15.png",
  "assets/projects/ILMI Science Discovery & Innovation Centre - Misk City/Picture16.png"
  ],

  "wadi-safar": [
  "assets/projects/Wadi Safar Public Realm - Diriyah Company/Picture5.png",
  "assets/projects/Wadi Safar Public Realm - Diriyah Company/Picture6.png",
  "assets/projects/Wadi Safar Public Realm - Diriyah Company/Picture7.png",
  "assets/projects/Wadi Safar Public Realm - Diriyah Company/Picture8.png",
  "assets/projects/Wadi Safar Public Realm - Diriyah Company/Picture9.png",
  "assets/projects/Wadi Safar Public Realm - Diriyah Company/Picture10.png"
  ]

};
/*const projectImages = {
  "al-meera": [
    "assets/projects/Al Meera Outlets/Picture36.jpg",
    "assets/projects/Al Meera Outlets/Picture37.png",
    "assets/projects/Al Meera Outlets/Picture38.png",
    "assets/projects/Al Meera Outlets/Picture39.png",
    "assets/projects/Al Meera Outlets/Picture40.png",
    "assets/projects/Al Meera Outlets/Picture41.png",
    "assets/projects/Al Meera Outlets/Picture42.png"
  ]
};*/


const projectCards = document.querySelectorAll(".project-card");
const projectGallery = document.getElementById("projectGallery");
const galleryTitle = document.getElementById("galleryTitle");
const galleryImages = document.getElementById("galleryImages");
const closeGallery = document.getElementById("closeGallery");

projectCards.forEach(card => {
  card.addEventListener("click", () => {

    const projectId = card.dataset.project;

    // Only open projects with assigned photographs
    if (!projectId || !projectImages[projectId]) return;

    galleryTitle.textContent =
      card.querySelector("h2").textContent;

    galleryImages.innerHTML = "";

    projectImages[projectId].forEach((imagePath, index) => {

      const image = document.createElement("img");

      image.src = imagePath;
      image.alt = galleryTitle.textContent + " - Photograph " + (index + 1);
      image.loading = "lazy";

      galleryImages.appendChild(image);

    });

    projectGallery.classList.add("show");

    projectGallery.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });
});

// Close gallery

closeGallery.addEventListener("click", () => {
  projectGallery.classList.remove("show");
});

