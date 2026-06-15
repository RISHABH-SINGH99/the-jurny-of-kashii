// ================= SAFE MENU =================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });
}


// ================= SAFE THEME =================
const toggleBtn = document.getElementById("themeToggle");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");

    toggleBtn.textContent =
      document.body.classList.contains("dark") ? "🌙" : "☀️";
  });
}


// ================= SAFE SCROLL =================
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10,15,28,0.9)";
    navbar.style.backdropFilter = "blur(18px)";
  } else {
    navbar.style.background = "rgba(10,15,28,0.75)";
  }
});


// ================= FORM =================


document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("tripForm");
  const btn = document.getElementById("submitBtn");
  const msg = document.getElementById("msgBox");

  form.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const days = document.getElementById("days").value;
    const budget = document.getElementById("budget").value;
    const type = document.getElementById("type").value;
    const message = document.getElementById("message").value.trim();

    if(name==="" || phone==="" || days==="" || budget==="" || type===""){
      msg.innerText = "⚠️ Please fill all fields";
      return;
    }

    btn.innerText = "Sending...";

    let text = `🙏 Har Har Mahadev!\n\n`;
    text += `Name: ${name}\n`;
    text += `Phone: ${phone}\n`;
    text += `Days: ${days}\n`;
    text += `Budget: ${budget}\n`;
    text += `Type: ${type}\n`;
    text += `Message: ${message || "None"}`;

    window.open(`https://wa.me/916387721166?text=${encodeURIComponent(text)}`);

    form.reset();
    msg.innerText = "✅ Request Sent";

    setTimeout(()=>{
      btn.innerText="Plan My Trip 🚀";
      msg.innerText="";
    },2000);

  });

});