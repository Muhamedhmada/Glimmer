import Icons from "./Icons.js";
console.log("js file test")

// display the icon needed from icons js
document.querySelectorAll("[data-icon]").forEach(el => {
  const iconName = el.getAttribute("data-icon");
  if (Icons[iconName]) {
    el.innerHTML = Icons[iconName];
  }
});

// show mobile menue
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobileMenu");
const mainMenu = document.getElementById("mainMenu");
const subMenu = document.getElementById("subMenu");
const backBtn = document.getElementById("backBtn");
const submenuBtns = document.querySelectorAll(".subMenuBtn");

//  open menu
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("hidden","translate-x-full");
  mobileMenu.classList.add("translate-x-0");
});

// close menu
closeBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("translate-x-0");
  mobileMenu.classList.add("translate-x-full");
  setTimeout(() => mobileMenu.classList.add("hidden"), 300);
});

// open sub menu
submenuBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    mainMenu.classList.add("hidden");
    subMenu.classList.remove("hidden");
  });
});

//  back button in sub menu
backBtn.addEventListener("click", () => {
  subMenu.classList.add("hidden");
  mainMenu.classList.remove("hidden");
});


// offer page slider

const OfferImages = [
  { card: "./Images/ring.png", big: "./Images/offerImage.png" },
  { card: "./Images/hair.png", big: "./Images/img1.jpg" },
  { card: "./Images/necklak.png", big: "./Images/img2.jpg" }
];

let currentIndex = 0;

function showSlide(index) {
  const cardImage = document.getElementById("cardImage");
  const bigImage = document.getElementById("bigImage");

  // move the image and make animation on it
  cardImage.classList.add("opacity-100", "-translate-x-full");
  bigImage.classList.add("opacity-100", "-translate-x-full");

  setTimeout(() => {
    // change image
    cardImage.src = OfferImages[index].card;
    bigImage.src = OfferImages[index].big;

    cardImage.classList.remove("-translate-x-full");
    bigImage.classList.remove("-translate-x-full");

    cardImage.classList.remove("opacity-100");
    bigImage.classList.remove("opacity-100");
  }, 300);
}

// handle next slide button
function nextSlide() {
  currentIndex = (currentIndex + 1) % OfferImages.length;
  showSlide(currentIndex);
}
// handle prev slide button
function prevSlide() {
  currentIndex = (currentIndex - 1 + OfferImages.length) % OfferImages.length;
  showSlide(currentIndex);
} 


window.nextSlide = nextSlide;
window.prevSlide = prevSlide;

// show default image
document.addEventListener("DOMContentLoaded", () => {
  showSlide(currentIndex);
});


// time counter in offer page
const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 8);

function updateCountdown() {
  const now = new Date().getTime();
  const timeFromNow = targetDate - now;

  if (timeFromNow <= 0) {
    document.getElementById("days").innerText = "00";
    document.getElementById("hours").innerText = "00";
    document.getElementById("minutes").innerText = "00";
    document.getElementById("seconds").innerText = "00";
    clearInterval(timer);
    return;
  }

  const days = Math.floor(timeFromNow / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeFromNow % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeFromNow % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeFromNow % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = String(days).padStart(2, '0');
  document.getElementById("hours").innerText = String(hours).padStart(2, '0');
  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}  

const timer = setInterval(updateCountdown, 1000);
updateCountdown();




  // slider page
const images = [
  "./Images/slider1.jpg",
  "./Images/slider2.jpg",
  "./Images/slider3.jpg",
  "./Images/slider.jpg",
  "./Images/slider5.jpg",
  "./Images/slider3.jpg",
  "./Images/slider2.jpg",
  "./Images/slider1.jpg"
];

const slider = document.getElementById("slider");
let slideIndex = 0;
const itemsPerView = 5;

// create slide in slider 
function renderSlides() {
  slider.innerHTML = "";
  const visibleImages = images.slice(slideIndex, slideIndex + itemsPerView);
  visibleImages.forEach((src) => {
    const slide = document.createElement("div");
    slide.className = "slide relative w-[240px] sm:w-[300px] lg:w-[260px] flex-shrink-0";
    slide.innerHTML = `
      <div class="h-[400px] object-fill">
      <img class="h-full w-full rounded-[26px]" src="${src}" alt="slide">
      </div>
      <div class="w-full flex flex-col items-center absolute bottom-[50px] left-1/2 transform -translate-x-1/2">
        <h4 class="text-[22px] lg:text-[32px] text-white">الساعات <span class="text-[14px] lg:text-[20px]">( 33 قطعه )</span></h4>
        <a class="text-[14px] lg:text-[24px] text-white underline" href="#">تسوق الان</a>
      </div>
    `;
    slider.appendChild(slide);
  });
}  

function handleSlide(step) {
  slideIndex += step;
  if (slideIndex < 0) slideIndex = 0;
  if (slideIndex > images.length - itemsPerView) {
    slideIndex = images.length - itemsPerView;
  }
  renderSlides();
}

renderSlides();
window.handleSlide = handleSlide
window.renderSlides = renderSlides  





// product page image
function overCard(){
  console.log("hover on card")
}
window.overCard = overCard;  


// faqs page
document.querySelectorAll('.faq-header').forEach(header => {
  header.addEventListener('click', () => {
    const faq = header.parentElement;
    const content = faq.querySelector('.faq-content');
    const icon = faq.querySelector('.icon');
    const title = faq.querySelector('.faq-title');

    if (content.classList.contains('max-h-40')) {
      content.classList.remove('max-h-40');
      content.classList.add('max-h-0');
      icon.src = "./Images/plus.png";
      title.classList.add('text-[#CE9461]');
      title.classList.remove('text-[#1E3231]');
    } else {
      document.querySelectorAll('.faq-content').forEach(i => {
        i.classList.remove('max-h-40');
        i.classList.add('max-h-0');
      });

      document.querySelectorAll('.icon').forEach(i => i.src = "./Images/plus.png");
      document.querySelectorAll('.faq-title').forEach(i => {
        i.classList.add('text-[#CE9461]');
        i.classList.remove('text-[#1E3231]');
      });

      content.classList.remove('max-h-0');
      content.classList.add('max-h-40');
      icon.src = "./Images/minus.png";
      title.classList.remove('text-[#CE9461]');
      title.classList.add('text-[#1E3231]');
    }
  });
});
  
  