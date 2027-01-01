// ---------- JavaScript features ----------

// 1. Light / dark theme (choice is remembered)
var themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

var savedTheme = "light";
try { savedTheme = localStorage.getItem("theme") || "light"; } catch (e) {}
applyTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  var theme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
});

// 2. Greeting, date and time (Home page)
var clock = document.getElementById("clock");
if (clock) {
  var showTime = function () {
    var now = new Date();
    var hour = now.getHours();
    var greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    document.getElementById("greeting").textContent = greeting;
    clock.textContent = now.toLocaleDateString("en-IN", { dateStyle: "full" }) + " | " + now.toLocaleTimeString("en-IN");
  };
  showTime();
  setInterval(showTime, 1000);
}

// Footer year
document.querySelector(".year").textContent = new Date().getFullYear();

// 3. Contact form validation (Contact page)
var form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var nameMsg = /^[A-Za-z .]{3,}$/.test(name) ? "" : "Enter at least 3 letters.";
    var emailMsg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.";
    var messageMsg = message.length >= 10 ? "" : "Message must be at least 10 characters.";

    document.getElementById("nameError").textContent = nameMsg;
    document.getElementById("emailError").textContent = emailMsg;
    document.getElementById("messageError").textContent = messageMsg;

    if (!nameMsg && !emailMsg && !messageMsg) {
      $("#formSuccess").fadeIn();
      form.reset();
    } else {
      $("#formSuccess").hide();
    }
  });
}

// ---------- jQuery effects ----------
$(function () {
  // fadeIn: page content appears smoothly
  $("main").hide().fadeIn(600);

  // slideToggle: mobile menu, interests list and certificate details
  $("#menuBtn").on("click", function () { $("nav").slideToggle(); });
  $("#interestBtn").on("click", function () { $("#interests").slideToggle(); });
  $(".details-btn").on("click", function () { $(this).siblings(".details").slideToggle(); });

  // Filter projects by category
  $(".filter").on("click", function () {
    var category = $(this).data("filter");
    $(".filter").removeClass("active");
    $(this).addClass("active");
    $(".project").hide();
    if (category === "all") {
      $(".project").fadeIn();
    } else {
      $('.project[data-category="' + category + '"]').fadeIn();
    }
  });

  // animate: card grows slightly on hover
  $(".card").hover(
    function () { $(this).stop().animate({ marginTop: "-6px" }, 150); },
    function () { $(this).stop().animate({ marginTop: "0px" }, 150); }
  );
});

// Show the menu again if the window is made wide
window.addEventListener("resize", function () {
  if (window.innerWidth > 700) { document.querySelector("nav").style.display = ""; }
});
