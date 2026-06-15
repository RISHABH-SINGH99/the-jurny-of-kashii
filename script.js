/* ================= HAMBURGER MENU ================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if(menuToggle && navLinks){
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
  });
}




/* ================= GOOGLE TRANSLATE INIT ================= */

function googleTranslateElementInit(){
  new google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages: "en,hi,bn,ta,te,mr,gu,pa,ur,fr,de,es",
      autoDisplay: false
    },
    "google_translate_element"
  );
}

window.googleTranslateElementInit = googleTranslateElementInit;


/* ================= CUSTOM TRANSLATE DROPDOWN ================= */

document.addEventListener("DOMContentLoaded", () => {

  const translateBtn = document.getElementById("translateBtn");
  const translateDropdown = document.getElementById("translateDropdown");
  const langSearch = document.getElementById("langSearch");
  const selectedLang = document.getElementById("selectedLang");
  const langButtons = document.querySelectorAll(".lang-list button");

  translateBtn.addEventListener("click", () => {
    translateDropdown.classList.toggle("show");
    langSearch.focus();
  });

  langSearch.addEventListener("input", () => {
    const value = langSearch.value.toLowerCase();

    langButtons.forEach(btn => {
      btn.style.display = btn.textContent.toLowerCase().includes(value)
        ? "block"
        : "none";
    });
  });

  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      selectedLang.textContent = btn.textContent;

      changeLanguage(lang);

      translateDropdown.classList.remove("show");
    });
  });

  document.addEventListener("click", (e) => {
    if(!e.target.closest(".custom-translate")){
      translateDropdown.classList.remove("show");
    }
  });

});


/* ================= CHANGE LANGUAGE FIX ================= */

function changeLanguage(lang){

  const interval = setInterval(() => {

    const select = document.querySelector(".goog-te-combo");

    if(select){

      select.value = lang;

      select.dispatchEvent(new Event("change"));
      select.dispatchEvent(new Event("change", { bubbles: true }));

      clearInterval(interval);

    }

  }, 300);

}





/* ================= HERO SLIDER ================= */

const slides = document.querySelectorAll(".slide");
const indicatorsBox = document.querySelector(".indicators");

let currentSlide = 0;
let slideTimer = null;
const imageSlideTime = 5000;

/* create indicators */
slides.forEach((_, index) => {
  const dot = document.createElement("span");

  if(index === currentSlide){
    dot.classList.add("active");
  }

  dot.addEventListener("click", () => {
    showSlide(index);
  });

  indicatorsBox.appendChild(dot);
});

const dots = document.querySelectorAll(".indicators span");

function showSlide(index){

  clearTimeout(slideTimer);

  slides.forEach(slide => {
    slide.classList.remove("active");

    const video = slide.querySelector("video");

    if(video){
      video.pause();
      video.currentTime = 0;
    }
  });

  dots.forEach(dot => {
    dot.classList.remove("active");
  });

  currentSlide = index;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");

  const activeVideo = slides[currentSlide].querySelector("video");

  if(activeVideo){

    activeVideo.currentTime = 0;
    activeVideo.play();

    activeVideo.onloadedmetadata = () => {
      startVideoTimer(activeVideo);
    };

    if(activeVideo.readyState >= 1){
      startVideoTimer(activeVideo);
    }

  }else{

    slideTimer = setTimeout(nextSlide, imageSlideTime);

  }

}

function startVideoTimer(video){

  const duration = video.duration;

  if(duration && isFinite(duration)){
    slideTimer = setTimeout(nextSlide, duration * 1000);
  }else{
    slideTimer = setTimeout(nextSlide, 7000);
  }

}

function nextSlide(){

  let next = currentSlide + 1;

  if(next >= slides.length){
    next = 0;
  }

  showSlide(next);

}

showSlide(0);




// most popular place 

const popularPlaces = [
  {
    name: "Kashi Vishwanath Temple",
    short: "One of the twelve Jyotirlingas and the spiritual heart of Kashi.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/kashi-vishwanath-temple-varanasi.jpg.jpg",
    location: "Vishwanath Gali, Varanasi",
    built: "1780",
    builtBy: "Maharani Ahilyabai Holkar",
    timing: "Approx. 3:00 AM – 11:00 PM",
    entry: "Free",
    bestTime: "Early morning during Mangala Aarti (3:00 AM – 4:00 AM) or evening during Sapt Rishi Aarti (7:00 PM – 8:15 PM).",
    history: "Kashi Vishwanath Temple is one of the most sacred Shiva temples in India. It is one of the twelve Jyotirlingas and attracts millions of devotees every year. The present structure was rebuilt by Maharani Ahilyabai Holkar in 1780.",
    images: [
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/kasi%20visvanath%20mandir.jpeg",
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/kashi-vishwanath-temple-varanasi-jyotirlinga.jpg"
    ],
    videos: [
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/kashi%20entry.mp4?updatedAt=1776327368228"
    ],
    map: "https://www.google.com/maps?q=Kashi+Vishwanath+Temple+Varanasi&output=embed"
  },
  {
    name: "Dashashwamedh Ghat",
    short: "Famous for the grand Ganga Aarti and divine evening atmosphere.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/dashashwamedh-ghat-ganga-aarti-varanasi.jpg",
    location: "Near Godowlia, Varanasi",
    built: "Ancient period",
    builtBy: "Associated with Lord Brahma legends",
    timing: "Open 24 hours",
    entry: "Free",
    bestTime: "Evening Ganga Aarti",
    history: "Dashashwamedh Ghat is one of the oldest and most vibrant ghats in Varanasi. According to Hindu tradition, Lord Brahma performed ten Ashwamedh Yajnas here to welcome Lord Shiva. The present ghat was constructed by Peshwa Balaji Baji Rao in 1748 and later renovated by Queen Ahilyabai Holkar. Today, it is famous for the grand Ganga Aarti held every evening.",
    images: [
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/pexels-sudipto-chakrabarty-2152424918-36613304.jpg?updatedAt=1775994005969"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Dashashwamedh+Ghat+Varanasi&output=embed"
  },
  {
    name: "Assi Ghat",
    short: "A peaceful ghat known for sunrise, yoga, music and spiritual vibes.",
    image: "https://images.unsplash.com/photo-1561361058-c24cecae35ca",
    location: "Assi, Varanasi",
    built: "Ancient period",
    builtBy: "Traditional sacred ghat",
    timing: "Open 24 hours",
    entry: "Free",
    bestTime: "Sunrise and Subah-e-Banaras",
    history: "Assi Ghat is one of the oldest and most iconic ghats in Varanasi, located at the southern end of the city where the ancient Assi River once met the Ganga. According to Hindu mythology, Goddess Durga threw her sword (Asi) here after defeating the demons Shumbha and Nishumbha, giving the ghat its name. Over the centuries, Assi Ghat has remained an important center of spirituality, culture, and daily life in Kashi. Today, Assi Ghat is famous for its peaceful sunrise views, Subah-e-Banaras program, morning Ganga Aarti, yoga sessions, classical music performances, and vibrant local atmosphere. Visitors gather here early in the morning to enjoy tea by the Ganga, watch the sunrise, take boat rides, practice yoga, and experience the authentic lifestyle of Varanasi. It is one of the best places to witness the cultural and spiritual essence of Kashi.",
    images: [
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Assi+Ghat+Varanasi&output=embed"
  },
 {
  name: "Sankat Mochan Temple",
  short: "A revered Hanuman temple in Varanasi, known for devotion, spiritual peace, and its connection to Goswami Tulsidas.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/sankat-mochan-hanuman-temple-varanasi.jpg",
  location: "Durga Kund Road, Varanasi",
  built: "16th Century",
  builtBy: "Goswami Tulsidas",
  timing: "5:00 AM – 10:00 PM",
  entry: "Free",
  bestTime: " Early morning during Hanuman Aarti (5:00 AM) or evening Aarti (8:00 PM) for a peaceful spiritual experience.",
  history: "Sankat Mochan Temple is one of the most famous Hanuman temples in India. It was established in the 16th century by the saint-poet Goswami Tulsidas, who is believed to have had a divine vision of Lord Hanuman at this site. The temple has remained a major center of devotion and spirituality in Kashi for centuries. Thousands of devotees visit daily to seek blessings and relief from difficulties, as 'Sankat Mochan' means 'the remover of troubles'.",
  importance: "The temple is considered one of the holiest Hanuman shrines in India and is especially popular among devotees seeking strength, protection, and spiritual peace.",
  nearby: "Durga Kund Temple, Tulsi Manas Mandir, Assi Ghat, Banaras Hindu University",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/sankat-mochan-hanuman-temple-varanasi-2.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Sankat+Mochan+Temple+Varanasi&output=embed"
},
{
  name: "Durga Kund Mandir",
  short: "One of the most revered temples in Varanasi, dedicated to Maa Durga and famous for its sacred kund and spiritual significance.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/durga-kund-temple-varanasi.jpeg",
  location: "Durga Kund, Varanasi",
  built: "18th Century",
  builtBy: "Rani Bhabani of Natore",
  timing: "5:00 AM – 9:00 PM",
  entry: "Free",
  bestTime: "Early morning or during Navratri celebrations",
  history: "Durga Kund Mandir is one of the most important temples dedicated to Goddess Durga in Varanasi. The present temple was built in the 18th century by Rani Bhabani of Natore, a renowned queen of Bengal. The temple is famous for its striking red-colored architecture and the sacred pond (kund) located beside it. Unlike many temples, Maa Durga is worshipped here in a powerful Yantra form, making it a unique spiritual destination in Kashi.",
  importance: "The temple is considered a major Shakti Peetha-like center of devotion in Varanasi and attracts thousands of devotees seeking the blessings of Maa Durga for strength, protection, and prosperity.",
  nearby: "Sankat Mochan Temple, Tulsi Manas Mandir, Assi Ghat, Banaras Hindu University",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/durga-kund-temple-varanasi-2.jpeg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Durga+Kund+Temple+Varanasi&output=embed"
},
   {
  name: "New Vishwanath Temple, BHU",
  short: "A magnificent marble temple inside Banaras Hindu University, dedicated to Lord Shiva and inspired by the original Kashi Vishwanath Temple.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/kashi-vishwanath-temple-bhu-varanasi-temples.webp",
  location: "Banaras Hindu University (BHU), Varanasi",
  built: "1966",
  builtBy: "Pandit Madan Mohan Malaviya (Vision) & Birla Family",
  timing: "5:00 AM – 9:00 PM",
  entry: "Free",
  bestTime: "Early morning or evening",
  history: "The New Vishwanath Temple, also known as Birla Temple, is located within the campus of Banaras Hindu University. The temple was envisioned by Pandit Madan Mohan Malaviya, the founder of BHU, and later constructed by the Birla family. Completed in 1966, it is one of the tallest temples in India and is dedicated to Lord Shiva. Built entirely from white marble, the temple is admired for its peaceful atmosphere, beautiful architecture, and inscriptions from the Bhagavad Gita on its walls.",
  importance: "The temple serves as a symbol of spirituality, education, and cultural heritage, attracting students, devotees, and tourists from around the world.",
  nearby: "Bharat Kala Bhavan, Sankat Mochan Temple, Durga Kund Temple, Assi Ghat",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/new-vishwanath-temple-bhu-varanasi.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=New+Vishwanath+Temple+BHU+Varanasi&output=embed"
}
];

const placesGrid = document.getElementById("placesGrid");
const placePopup = document.getElementById("placePopup");
const popupBody = document.getElementById("popupBody");
const popupClose = document.getElementById("popupClose");

popularPlaces.forEach((place, index) => {
  placesGrid.innerHTML += `
    <div class="place-card" onclick="openPlacePopup(${index})">
      <img
  src="${place.image}"
  alt="${place.name} Varanasi Uttar Pradesh"
  title="${place.name} Travel Guide"
  loading="lazy"
>
      <div class="place-card-info">
        <h3>${place.name}</h3>
        <p>${place.short}</p>
      </div>
    </div>
  `;
});

function openPlacePopup(index){
  const place = popularPlaces[index];

 const imagesHTML = place.images.map(img => `
  <img
    src="${img}"
    alt="${place.name} Varanasi"
    title="${place.name}">
`).join("");

  const videosHTML = place.videos.map(video => `
  <video
    controls
    preload="metadata"
    playsinline
    title="${place.name} Varanasi Video Tour"
    aria-label="${place.name} Varanasi Video Tour">
    
    <source src="${video}" type="video/mp4">

    Your browser does not support the video tag.
  </video>
`).join("");


  popupBody.innerHTML = `
    <div class="popup-details">
      <h2>${place.name}</h2>

      <p><b>📍 Location:</b> ${place.location}</p>
      <p><b>🏛 Built:</b> ${place.built}</p>
      <p><b>👑 Built By:</b> ${place.builtBy}</p>
      <p><b>⏰ Timing:</b> ${place.timing}</p>
      <p><b>🎟 Entry Fee:</b> ${place.entry}</p>
      <p><b>🌅 Best Time:</b> ${place.bestTime}</p>

      <div class="media-gallery">
        ${imagesHTML}
        ${videosHTML}
      </div>

      <p><b>📖 History:</b> ${place.history}</p>

      <div class="map">
        <iframe src="${place.map}" loading="lazy" allowfullscreen></iframe>
      </div>
    </div>
  `;

  placePopup.classList.add("show");
}

popupClose.addEventListener("click", () => {
  placePopup.classList.remove("show");
});

placePopup.addEventListener("click", (e) => {
  if(e.target === placePopup){
    placePopup.classList.remove("show");
  }
});





/* ================= GHATS DATA ================= */

const ghatsData = [

  {
    name: "Dashashwamedh Ghat",
    short: "Famous for the grand Ganga Aarti and spiritual atmosphere.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/dashashwamedh-ghat-varanasi%20(1).jpg",
    location: "Near Godowlia, Varanasi",
    bestTime: "Evening Ganga Aarti",
    timing: "Open 24 Hours",
    entry: "Free",
    history: "Dashashwamedh Ghat is one of the oldest and most vibrant ghats of Varanasi. It is believed that Lord Brahma performed a great yajna here. Today, it is world-famous for the evening Ganga Aarti.",
    importance: "This ghat is considered one of the most spiritually active places in Kashi.",
    nearby: "Kashi Vishwanath Temple, Godowlia Market, Man Mandir Ghat",
    images: [
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/pexels-sudipto-chakrabarty-2152424918-36613304.jpg?updatedAt=1775994005969"
    ],
    videos: [
      "https://ik.imagekit.io/sob1cbgky/varanasi-web/kashi%20entry.mp4?updatedAt=1776327368228"
    ],
    map: "https://www.google.com/maps?q=Dashashwamedh+Ghat+Varanasi&output=embed"
  },
    {
  name: "Assi Ghat",
  short: "The most vibrant ghat of Varanasi, famous for sunrise views, Subah-e-Banaras, yoga sessions and cultural programs.",

  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/assi-ghat-varanasi.jpg",

  location: "Assi, Varanasi",

  built: "Ancient Period",
  builtBy: "Traditional Sacred Ghat",

  bestTime: "Sunrise (5:00 AM - 7:00 AM)",
  timing: "Open 24 Hours",
  entry: "Free",

  history: "Assi Ghat is the southernmost and one of the most popular ghats of Varanasi. It is located near the confluence of the Assi River and the holy Ganga River. The ghat is famous for its peaceful atmosphere, beautiful sunrise views, boat rides, yoga sessions and the world-famous Subah-e-Banaras cultural program. Thousands of devotees, tourists and students visit Assi Ghat every day to experience the spiritual charm of Kashi.",

  importance: "Assi Ghat marks the traditional southern boundary of Kashi and is considered one of the most sacred bathing ghats. It is a major center for spirituality, yoga, meditation and cultural activities. The daily Subah-e-Banaras event features Vedic chanting, classical music, Ganga worship and yoga sessions.",

  nearby: "Tulsi Ghat, Sankat Mochan Temple, Banaras Hindu University (BHU), Durga Kund Temple",

  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/assi-ghat-varanasi.jpg",
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/subah-e-banaras-assi-ghat.jpg",
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/assi-ghat-sunrise.jpg"
  ],

  videos: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/assi-ghat-varanasi-video.mp4"
  ],

  map: "https://www.google.com/maps?q=Assi+Ghat+Varanasi&output=embed"
},
{
  name: "Manikarnika Ghat",

  short: "The most sacred cremation ghat of Varanasi, believed to grant moksha and liberation from the cycle of birth and death.",

  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/Manikarnika%20Ghat%20Varanasi%20Uttar%20Pradesh.jpeg",

  location: "Near Scindia Ghat, Varanasi",

  built: "Ancient Period",
  builtBy: "Traditional Sacred Ghat",

  bestTime: "Any Time of Day",
  timing: "Open 24 Hours",
  entry: "Free",

  history: "Manikarnika Ghat is one of the oldest and most sacred ghats in Varanasi. According to Hindu tradition, Lord Vishnu performed intense penance here, and a sacred kund known as Manikarnika Kund was created. It is believed that Goddess Parvati's earring (Mani = jewel, Karnika = ear ornament) fell at this place, giving the ghat its name. For centuries, it has been regarded as the holiest cremation ground where funeral pyres burn continuously day and night.",

  importance: "Hindus believe that cremation at Manikarnika Ghat helps the soul attain moksha (liberation) and breaks the cycle of birth and rebirth. It is one of the most important spiritual sites in Kashi and attracts pilgrims from across India.",

  nearby: "Scindia Ghat, Kashi Vishwanath Temple, Lalita Ghat, Man Mandir Ghat",

  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/manikarnika-ghat-varanasi.jpg",
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/manikarnika-kund-varanasi.jpg"
  ],

  videos: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/manikarnika-ghat-varanasi.mp4"
  ],

  map: "https://www.google.com/maps?q=Manikarnika+Ghat+Varanasi&output=embed"
},

  {
  name: "Harishchandra Ghat",

  short: "One of the oldest cremation ghats in Varanasi, associated with the legendary King Harishchandra and his unwavering commitment to truth.",

  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/harishchandra-ghat-kashi-varanasi.jpg",

  location: "Near Kedar Ghat, Varanasi",

  built: "Ancient Period",
  builtBy: "Traditional Sacred Ghat",

  bestTime: "Early Morning & Evening",
  timing: "Open 24 Hours",
  entry: "Free",

  history: "Harishchandra Ghat is one of the oldest and most sacred cremation ghats in Varanasi. According to Hindu tradition, the legendary King Harishchandra, renowned for his honesty and dedication to truth, worked at this cremation ground after sacrificing his kingdom, wealth and family to keep his promise. His story symbolizes truth, sacrifice and righteousness. The ghat has served as an important cremation site for centuries and remains a significant place in Hindu funeral traditions.",

  importance: "Harishchandra Ghat is considered one of the holiest cremation ghats in Kashi. Hindus believe that cremation here helps the soul move closer to moksha (liberation). The ghat represents the values of truth, duty and self-sacrifice associated with King Harishchandra.",

  nearby: "Kedar Ghat, Hanuman Ghat, Assi Ghat, Tulsi Ghat",

  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/harishchandra-ghat-kashi-varanasi.jpg",
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/harishchandra-ghat-cremation-ground.jpg"
  ],

  videos: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/harishchandra-ghat-varanasi.mp4"
  ],

  map: "https://www.google.com/maps?q=Harishchandra+Ghat+Varanasi&output=embed"
},

  {
    name: "Chet Singh Ghat",
    short: "Known for its fort architecture and beautiful riverfront views.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/chet-singh-fort-ghat-varanasi.webp",
    location: "Chet Singh Fort Area, Varanasi",
    bestTime: "Morning and Evening",
    timing: "Open 24 Hours",
    entry: "Free",
    history: "Chet Singh Ghat is famous for its historic fort-like architecture. It is linked with Maharaja Chet Singh and the political history of Varanasi.",
    importance: "The ghat is admired for its heritage architecture and scenic riverfront.",
    nearby: "Shivala Ghat, Kedar Ghat, Harishchandra Ghat",
    images: [
      "https://images.unsplash.com/photo-1627894483216-2138af692e32"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Chet+Singh+Ghat+Varanasi&output=embed"
  },

  {
    name: "Kedar Ghat",
    short: "Popular for Kedareshwar Temple and South Indian architecture.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/kedareshwar-temple-kedar-ghat-varanasi.jpg",
    location: "Near Harishchandra Ghat, Varanasi",
    bestTime: "Morning",
    timing: "Open 24 Hours",
    entry: "Free",
    history: "Kedar Ghat is a colorful and spiritually important ghat in Varanasi. It is famous for Kedareshwar Temple and its South Indian style temple architecture.",
    importance: "It is a major religious spot for Shiva devotees.",
    nearby: "Harishchandra Ghat, Hanuman Ghat, Mansarovar Ghat",
    images: [
      "https://images.unsplash.com/photo-1626014303757-6366ef55c4ab"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Kedar+Ghat+Varanasi&output=embed"
  },
  {
  name: "Tulsi Ghat",
  short: "Famous for its association with Goswami Tulsidas and spiritual heritage.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/tulsi-ghat-kashi-varanasi.jpg",
  location: "Near Assi Ghat, Varanasi",
  bestTime: "Sunrise and Evening",
  timing: "Open 24 Hours",
  entry: "Free",
  history: "Tulsi Ghat is one of the historic ghats of Varanasi, closely associated with Goswami Tulsidas, the author of Ramcharitmanas. It is believed that Tulsidas lived and composed parts of his famous work here.",
  importance: "A revered cultural and spiritual site linked to the life and legacy of Goswami Tulsidas.",
  nearby: "Assi Ghat, Lolark Kund, Sankat Mochan Temple",
  images: [
    "https://ik.imagekit.io/yourid/tulsi-ghat-varanasi.png"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Tulsi+Ghat+Varanasi&output=embed"
},
{
  name: "Namo Ghat",
  short: "A modern riverside ghat known for its scenic views, cultural events, and world-class tourist facilities.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/namo-ghat-varanasi.jpg",
  location: "Khidkiya Ghat Area, Varanasi",
  bestTime: "Sunrise and Evening",
  timing: "Open 24 Hours",
  entry: "Free",
  history: "Namo Ghat is one of the newest and most developed ghats in Varanasi. Redeveloped under modern riverfront projects, it has quickly become a popular destination for tourists, cultural programs, yoga activities, and recreational events.",
  importance: "A symbol of modern Varanasi, blending spiritual heritage with contemporary tourism infrastructure.",
  nearby: "Raj Ghat, Ravidas Ghat, Ganga Riverfront",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/namo-ghat-varanasi.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Namo+Ghat+Varanasi&output=embed"
},
{
  name: "Lalita Ghat",
  short: "A historic ghat near Kashi Vishwanath Corridor, famous for its Nepali Temple and Ganga views.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/lalita-ghat-varanasi.jpg",
  location: "Near Kashi Vishwanath Corridor, Varanasi",
  bestTime: "Morning and Evening",
  timing: "Open 24 Hours",
  entry: "Free",
  history: "Lalita Ghat was built by the King of Nepal and is best known for the nearby Nepali Temple, often called the Mini Pashupatinath Temple. Located close to Kashi Vishwanath Corridor, it offers stunning views of the Ganga and surrounding ghats.",
  importance: "A culturally significant ghat showcasing Indo-Nepalese architecture and spiritual heritage.",
  nearby: "Kashi Vishwanath Corridor, Manikarnika Ghat, Dashashwamedh Ghat",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/lalita-ghat-varanasi.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Lalita+Ghat+Varanasi&output=embed"
}

];


/* ================= RENDER GHATS ================= */

const ghatsContainer = document.getElementById("ghatsContainer");
const searchGhat = document.getElementById("searchGhat");

const ghatPopup = document.getElementById("ghatPopup");
const ghatPopupBody = document.getElementById("ghatPopupBody");
const ghatPopupClose = document.getElementById("ghatPopupClose");

function renderGhats(data){

  ghatsContainer.innerHTML = "";

  data.forEach((ghat) => {

    ghatsContainer.innerHTML += `
      <div class="ghat-card" onclick="openGhatPopup('${ghat.name}')">
        <img src="${ghat.image}" alt="${ghat.name}">
        <div class="ghat-info">
          <h3>${ghat.name}</h3>
          <p>${ghat.short}</p>
        </div>
      </div>
    `;

  });

}

renderGhats(ghatsData);


/* ================= SEARCH GHATS ================= */

searchGhat.addEventListener("input", () => {

  const value = searchGhat.value.toLowerCase();

  const filteredGhats = ghatsData.filter(ghat =>
    ghat.name.toLowerCase().includes(value)
  );

  renderGhats(filteredGhats);

});


/* ================= OPEN POPUP ================= */

function openGhatPopup(name){

  const ghat = ghatsData.find(item => item.name === name);

  if(!ghat) return;

  const imagesHTML = (ghat.images || []).map(img => `
    <img src="${img}" alt="${ghat.name}">
  `).join("");

  const videosHTML = (ghat.videos || []).map(video => `
    <video src="${video}" controls></video>
  `).join("");

  ghatPopupBody.innerHTML = `
    <div class="popup-details">

      <h2>${ghat.name}</h2>

      <p><b>📍 Location:</b> ${ghat.location}</p>
      <p><b>🌅 Best Time:</b> ${ghat.bestTime}</p>
      <p><b>⏰ Timing:</b> ${ghat.timing}</p>
      <p><b>🎟 Entry Fee:</b> ${ghat.entry}</p>

      <div class="media-gallery">
        ${imagesHTML}
        ${videosHTML}
      </div>

      <p><b>📖 History:</b> ${ghat.history}</p>
      <p><b>🕉 Importance:</b> ${ghat.importance}</p>
      <p><b>📌 Nearby Attractions:</b> ${ghat.nearby}</p>

      <div class="map">
        <iframe src="${ghat.map}" loading="lazy" allowfullscreen></iframe>
      </div>

    </div>
  `;

  ghatPopup.classList.add("show");

}

window.openGhatPopup = openGhatPopup;


/* ================= CLOSE POPUP ================= */

ghatPopupClose.addEventListener("click", () => {
  ghatPopup.classList.remove("show");
});

ghatPopup.addEventListener("click", (e) => {
  if(e.target === ghatPopup){
    ghatPopup.classList.remove("show");
  }
});







/* ================= HIDDEN GEMS DATA ================= */

const hiddenGemsData = [

  {
    name: "Nepali Temple",
    short: "A unique wooden temple inspired by Nepalese architecture near Lalita Ghat.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/mini-pashupatinath-temple-varanasi.jpg",
    location: "Lalita Ghat, Varanasi",
    bestTime: "Morning",
    timing: "6:00 AM – 8:00 PM",
    entry: "Free",
    history: "Nepali Temple is one of the most beautiful hidden gems of Kashi. It was built by the King of Nepal and is famous for its wooden carvings, peaceful surroundings and Nepalese pagoda-style architecture.",
    importance: "This temple gives visitors a unique cultural connection between Kashi and Nepal.",
    nearby: "Lalita Ghat, Manikarnika Ghat, Kashi Vishwanath Temple",
    images: [
      "https://images.unsplash.com/photo-1609948543911-7f01ff385be5"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Nepali+Temple+Varanasi&output=embed"
  },

  {
    name: "Ratneshwar Mahadev Temple",
    short: "The mysterious leaning temple often called the Leaning Tower of Varanasi.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/ratneshwar-mahadev-temple-varanasi.jpg",
    location: "Near Manikarnika Ghat, Varanasi",
    bestTime: "Sunrise",
    timing: "Visible from outside anytime",
    entry: "Free",
    history: "Ratneshwar Mahadev Temple is famous for its unusual tilted structure. Located close to Manikarnika Ghat, this temple remains partly submerged during monsoon and is surrounded by many local legends.",
    importance: "It is one of the most mysterious and photogenic temples of Varanasi.",
    nearby: "Manikarnika Ghat, Scindia Ghat, Nepali Temple",
    images: [
      "https://images.unsplash.com/photo-1599831069477-b2acdc0bcb91"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Ratneshwar+Mahadev+Temple+Varanasi&output=embed"
  },

  {
    name: "Man Mandir Observatory",
    short: "An ancient astronomical observatory built for studying stars and planets.",
image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/man-mandir-observatory-varanasi.jpeg",
    location: "Man Mandir Ghat, Varanasi",
    bestTime: "Morning or afternoon",
    timing: "Approx. 10:00 AM – 5:00 PM",
    entry: "Paid",
    history: "Man Mandir Observatory was built by Maharaja Jai Singh. It contains ancient astronomical instruments used to study time, stars, planets and celestial movements.",
    importance: "It shows the scientific and architectural brilliance of ancient India.",
    nearby: "Dashashwamedh Ghat, Man Mandir Ghat, Ganga Aarti Point",
    images: [
      "https://images.unsplash.com/photo-1627894483216-2138af692e32"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Man+Mandir+Observatory+Varanasi&output=embed"
  },

  {
    name: "Kardameshwar Temple",
    short: "One of the oldest surviving temples of Varanasi with ancient stone carvings.",
    image: "https://images.unsplash.com/photo-1626014303757-6366ef55c4ab",
    location: "Kandwa, Varanasi",
    bestTime: "Morning",
    timing: "6:00 AM – 7:00 PM",
    entry: "Free",
    history: "Kardameshwar Temple is believed to be one of the oldest surviving temples in Varanasi. It is dedicated to Lord Shiva and is known for ancient stone architecture and peaceful surroundings.",
    importance: "This temple is important for devotees who want to explore the ancient spiritual roots of Kashi.",
    nearby: "Kandwa Pokhara, Local temples, Old Kashi routes",
    images: [
      "https://images.unsplash.com/photo-1626014303757-6366ef55c4ab"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Kardameshwar+Temple+Varanasi&output=embed"
  },

  {
    name: "Ramnagar Fort Museum",
    short: "A royal museum showcasing vintage cars, weapons and Kashi heritage.",
    image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/ramnagar-fort-museum-varanasi.jpeg",
    location: "Ramnagar, Varanasi",
    bestTime: "Daytime",
    timing: "Approx. 10:00 AM – 5:00 PM",
    entry: "Paid",
    history: "Ramnagar Fort Museum is located inside the historic Ramnagar Fort. It displays royal weapons, vintage cars, costumes, manuscripts and items connected with the royal family of Kashi.",
    importance: "It is a perfect place to understand the royal and cultural history of Varanasi.",
    nearby: "Ramnagar Fort, Ganga River View Point",
    images: [
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca"
    ],
    videos: [],
    map: "https://www.google.com/maps?q=Ramnagar+Fort+Museum+Varanasi&output=embed"
  },

 {
  name: "Tulsi Temple",
  short: "A sacred temple dedicated to Lord Rama, closely associated with Goswami Tulsidas and the legacy of Ramcharitmanas.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/tulsi-manas-mandir-varanasi.jpeg",
  location: "Tulsi Ghat Area, Varanasi",
  bestTime: "Morning and Evening",
  timing: "6:00 AM – 8:00 PM",
  entry: "Free",
  history: "Tulsi Temple, also known as Tulsi Manas Mandir, is one of the most revered temples in Varanasi. It is believed to stand at the place where Goswami Tulsidas composed the Ramcharitmanas. The temple walls are inscribed with verses from the sacred text.",
  importance: "A major spiritual and cultural landmark celebrating the life and works of Goswami Tulsidas.",
  nearby: "Tulsi Ghat, Sankat Mochan Temple, Durga Kund Temple",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/tulsi-temple-varanasi.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Tulsi+Manas+Mandir+Varanasi&output=embed"
},
  
{
  name: "Sarvagya Mandir",
  short: "An ancient temple known for its spiritual significance and connection to the rich heritage of Kashi.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/sarvagya-mandir-varanasi.webp",
  location: "Varanasi, Uttar Pradesh",
  bestTime: "Morning and Evening",
  timing: "6:00 AM – 8:00 PM",
  entry: "Free",
  history: "Sarvagya Mandir is a revered temple in Varanasi known for its peaceful atmosphere and deep spiritual importance. It attracts devotees and visitors seeking a quieter and less-crowded experience of Kashi's religious heritage.",
  importance: "A sacred place that reflects the spiritual traditions and timeless culture of Varanasi.",
  nearby: "Kashi Vishwanath Temple, Dashashwamedh Ghat, Manikarnika Ghat",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/sarvagya-mandir-varanasi.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Sarvagya+Mandir+Varanasi&output=embed"
},
{
  name: "Sarnath",
  short: "The sacred Buddhist site where Lord Buddha delivered his first sermon after attaining enlightenment.",
  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/sarnath-varanasi-uttar-pradesh-buddhist-site.jpeg",
  location: "Sarnath, Varanasi",
  bestTime: "Morning & Evening",
  timing: "9:00 AM – 5:00 PM",
  entry: "Paid (Monuments), Free (Some Areas)",
  history: "Sarnath is one of the most important Buddhist pilgrimage destinations in the world. After attaining enlightenment in Bodh Gaya, Lord Buddha came to Sarnath and delivered his first sermon, known as the Dhammacakkappavattana Sutta. The site is home to ancient stupas, monasteries, temples and the famous Ashoka Pillar.",
  importance: "Sarnath marks the birthplace of Buddhist teachings and attracts pilgrims, monks and tourists from around the globe.",
  nearby: "Dhamek Stupa, Chaukhandi Stupa, Mulagandha Kuti Vihar, Sarnath Museum",
  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/sarnath-dhamek-stupa-varanasi.jpg"
  ],
  videos: [],
  map: "https://www.google.com/maps?q=Sarnath+Varanasi&output=embed"
},
{
  name: "Rani Lakshmibai Birthplace",

  short: "The birthplace of Rani Lakshmibai, the legendary Queen of Jhansi and one of India's greatest freedom fighters.",

  image: "https://ik.imagekit.io/sob1cbgky/varanasi-web/rani-lakshmibai-birthplace-varanasi.jpg",

  location: "Bhadaini, Varanasi",

  built: "1828 (Historical Site)",
  builtBy: "Associated with the Tambe Family",

  bestTime: "Morning & Evening",
  timing: "9:00 AM – 6:00 PM",
  entry: "Free",

  history: "Rani Lakshmibai, one of the most celebrated heroines of India's First War of Independence in 1857, was born in Varanasi on 19 November 1828. Her birth name was Manikarnika Tambe, affectionately called 'Manu'. She spent her early childhood in Varanasi before moving with her family. Later, she became the Queen of Jhansi and played a historic role in the fight against British rule.",

  importance: "The birthplace of Rani Lakshmibai is an important historical landmark in Varanasi. It symbolizes courage, patriotism and the spirit of resistance against colonial rule. Visitors come here to learn about the early life of the Queen of Jhansi and her connection to Kashi.",

  nearby: "Assi Ghat, Tulsi Ghat, Durga Kund Temple, Sankat Mochan Temple",

  images: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/rani-lakshmibai-birthplace-varanasi.jpg"
  ],

  videos: [
    "https://ik.imagekit.io/sob1cbgky/varanasi-web/rani-lakshmibai-birthplace-varanasi.mp4"
  ],

  map: "https://www.google.com/maps?q=Bhadaini+Varanasi&output=embed"
}



];


/* ================= RENDER HIDDEN GEMS ================= */

const gemsContainer = document.getElementById("gemsContainer");
const searchGem = document.getElementById("searchGem");

const gemPopup = document.getElementById("gemPopup");
const gemPopupBody = document.getElementById("gemPopupBody");
const gemPopupClose = document.getElementById("gemPopupClose");

function renderHiddenGems(data){

  gemsContainer.innerHTML = "";

  data.forEach((gem) => {

    gemsContainer.innerHTML += `
      <div class="gem-card" onclick="openGemPopup('${gem.name}')">
       <img
  src="${gem.image}"
  alt="${gem.name} Varanasi Uttar Pradesh"
  title="${gem.name} Travel Guide"
  loading="lazy"
>
        <div class="gem-info">
          <h3>${gem.name}</h3>
          <p>${gem.short}</p>
        </div>
      </div>
    `;

  });

}

renderHiddenGems(hiddenGemsData);


/* ================= SEARCH HIDDEN GEMS ================= */

searchGem.addEventListener("input", () => {

  const value = searchGem.value.toLowerCase();

  const filteredGems = hiddenGemsData.filter(gem =>
    gem.name.toLowerCase().includes(value)
  );

  renderHiddenGems(filteredGems);

});


/* ================= OPEN GEM POPUP ================= */

function openGemPopup(name){

  const gem = hiddenGemsData.find(item => item.name === name);

  if(!gem) return;

const imagesHTML = (gem.images || []).map(img => `
  <img
    src="${img}"
    alt="${gem.name} Varanasi Uttar Pradesh"
    title="${gem.name}"
    loading="lazy"
  >
`).join("");

  const videosHTML = (gem.videos || []).map(video => `
  <video
    controls
    preload="metadata"
    playsinline
    title="${gem.name} Varanasi Video Tour"
    aria-label="${gem.name} Varanasi Video Tour">

    <source src="${video}" type="video/mp4">

    Your browser does not support the video tag.
  </video>
`).join("");
  gemPopupBody.innerHTML = `
    <div class="popup-details">

      <h2>${gem.name}</h2>

      <p><b>📍 Location:</b> ${gem.location}</p>
      <p><b>🌅 Best Time:</b> ${gem.bestTime}</p>
      <p><b>⏰ Timing:</b> ${gem.timing}</p>
      <p><b>🎟 Entry Fee:</b> ${gem.entry}</p>

      <div class="media-gallery">
        ${imagesHTML}
        ${videosHTML}
      </div>

      <p><b>📖 History:</b> ${gem.history}</p>
      <p><b>🕉 Importance:</b> ${gem.importance}</p>
      <p><b>📌 Nearby Attractions:</b> ${gem.nearby}</p>

      <div class="map">
        <iframe src="${gem.map}" loading="lazy" allowfullscreen></iframe>
      </div>

    </div>
  `;

  gemPopup.classList.add("show");

}

window.openGemPopup = openGemPopup;


/* ================= CLOSE GEM POPUP ================= */

gemPopupClose.addEventListener("click", () => {
  gemPopup.classList.remove("show");
});

gemPopup.addEventListener("click", (e) => {
  if(e.target === gemPopup){
    gemPopup.classList.remove("show");
  }
});