// ================= MENU =================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.classList.toggle("active");
});


// ================= THEME =================
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");

  toggleBtn.textContent =
    document.body.classList.contains("dark") ? "🌙" : "☀️";
});


// ================= TRANSLATE =================
function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'en',
  }, 'google_translate_element');
}


// ================= SCROLL EFFECT =================
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){
    navbar.style.background = "rgba(10,15,28,0.9)";
    navbar.style.backdropFilter = "blur(18px)";
  } else {
    navbar.style.background = "rgba(10,15,28,0.75)";
  }
});


// ================= HERO SLIDER =================
const slides = document.querySelectorAll(".slide");
const indicatorsContainer = document.querySelector(".indicators");

let current = 0;

// CREATE DOTS
slides.forEach((_, i) => {
  const dot = document.createElement("span");

  if(i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    showSlide(i);
  });

  indicatorsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".indicators span");

// SHOW SLIDE
function showSlide(index){
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");

  current = index;

  slides[current].classList.add("active");
  dots[current].classList.add("active");
}

// AUTO SLIDE
setInterval(() => {
  let next = (current + 1) % slides.length;
  showSlide(next);
}, 5000);





// ================= UNIVERSAL POPUP =================
const popup = document.getElementById("popup");
const popupBody = document.getElementById("popupBody");

function openUniversalPopup(data){

  popup.style.display = "flex";

  // IMAGES
  let imagesHTML = (data.images || []).map(img => 
    `<img src="${img}" class="media-item">`
  ).join("");

  // VIDEOS
  let videosHTML = (data.videos || []).map(v => 
    v ? `<video controls class="media-item" src="${v}"></video>` : ""
  ).join("");

  // MAP SYSTEM
  let mapHTML = data.map 
    ? `<div class="map"><iframe src="${data.map}"></iframe></div>`
    : `
      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.name + " Varanasi")}" target="_blank">
        <img 
          src="https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(data.name + " Varanasi")}&zoom=15&size=600x250&markers=color:orange|${encodeURIComponent(data.name + " Varanasi")}" 
          class="map-preview">
      </a>
      <p class="map-text">👉 Click map to open in Google Maps</p>
    `;

  // FINAL HTML
  popupBody.innerHTML = `
    <h2>${data.name || ""}</h2>

    ${data.location ? `<p><b>📍 Location:</b> ${data.location}</p>` : ""}
    ${data.built ? `<p><b>🏛 Built:</b> ${data.built}</p>` : ""}
    ${data.by ? `<p><b>👑 By:</b> ${data.by}</p>` : ""}

    <div class="media-gallery">
      ${imagesHTML}
      ${videosHTML}
    </div>

    ${data.desc ? `<p>${data.desc}</p>` : ""}

    ${mapHTML}
  `;
}


// ================= CLOSE POPUP =================
function closePopup(){
  popup.style.display = "none";
}

// CLICK OUTSIDE CLOSE
window.addEventListener("click", (e)=>{
  if(e.target === popup){
    closePopup();
  }
});


// ====== food and fastival list =====


// ================= POPULAR PLACES DATA =================
const placesData = [
  {
    name: "Kashi Vishwanath",
    location: "Varanasi, Uttar Pradesh",
    built: "1780",
    by: "Ahilyabai Holkar",
    desc: "One of the most sacred temples of Lord Shiva.",

    images: [
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/pexels-patricia-luquet-293443066-17869847.jpg?updatedAt=1775994006466",
      "https://images.unsplash.com/photo-1580828343064-fde4fc206bc6"
    ],

    videos: [],

    map: "https://www.google.com/maps?q=Kashi+Vishwanath&output=embed"
  },

  {
    name: "Dashashwamedh Ghat",
    location: "Varanasi",
    built: "Ancient",
    by: "Peshwa Balaji Baji Rao",
    desc: "Famous for Ganga Aarti.",

    images: [
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09b"
    ],

    videos: []
  },
  {
    name: "Dashashwamedh Ghat",
    location: "Varanasi",
    built: "Ancient",
    by: "Peshwa Balaji Baji Rao",
    desc: "Famous for Ganga Aarti.",

    images: [
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09b"
    ],

    videos: []
  }
];


// ================= GHATS DATA =================
const ghatsData = [
  {
    name: "Dashashwamedh Ghat",
    location: "Varanasi",
    desc: "Most famous ghat known for Ganga Aarti.",
    images: ["https://images.unsplash.com/photo-1599661046827-dacff0c0f09b"]
  },
  {
    name: "Assi Ghat",
    location: "Varanasi",
    desc: "Popular for sunrise and youth culture.",
    images: ["https://images.unsplash.com/photo-1580828343064-fde4fc206bc6"]
  },
  {
    name: "Manikarnika Ghat",
    location: "Varanasi",
    desc: "Sacred cremation ghat.",
    images: ["https://images.unsplash.com/photo-1600431521340-491eca880813"]
  }
];


// ================= RENDER GHATS =================
const container = document.getElementById("ghatsContainer");

function renderGhats(data){
  container.innerHTML = "";

  data.forEach((g, i)=>{
    container.innerHTML += `
      <div class="ghat-card" onclick="openUniversalPopup(ghatsData[${i}])">
        <img src="${g.images[0]}">
        <h3>${g.name}</h3>
      </div>
    `;
  });
}

renderGhats(ghatsData);




// ================= HIDDEN DATA =================
const hiddenData = [
  {
    name: "Ramnagar Fort",
    location: "Varanasi",
    desc: "Historic fort of Kashi Naresh.",

    images: [
      "https://images.unsplash.com/photo-1600431521340-491eca880813"
    ]
  },
  {
    name: "Tulsi Manas Mandir",
    location: "Varanasi",
    desc: "Place where Ramcharitmanas was written.",

    images: [
      "https://images.unsplash.com/photo-1580828343064-fde4fc206bc6"
    ]
  }
];

function createCard(data, index, type){
  return `
    <div class="place-card" onclick="openUniversalPopup(${type}[${index}])">
      <img src="${data.images[0]}">
      <h3>${data.name}</h3>
      <p>${data.location || ""}</p>
    </div>
  `;
}
const hiddenContainer = document.getElementById("hiddenContainer");

if(hiddenContainer){
  hiddenData.forEach((item, i)=>{
    hiddenContainer.innerHTML += createCard(item, i, "hiddenData");
  });
}





