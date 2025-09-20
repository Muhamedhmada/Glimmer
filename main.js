import Icons from "./Icons.js";



document.querySelectorAll("[data-icon]").forEach(el => {
  const iconName = el.getAttribute("data-icon");
  if (Icons[iconName]) {
    el.innerHTML = Icons[iconName];
  }
});
console.log("js file loaded")
console.log("js file test")


// show mobile menue

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobile-menu");
const mainMenu = document.getElementById("menu-main");
const subMenu = document.getElementById("submenu");
const backBtn = document.getElementById("back-btn");
const submenuBtns = document.querySelectorAll(".subMenuBtn");

// فتح القائمة
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("hidden", "translate-x-full");
  mobileMenu.classList.add("translate-x-0");
});

// إغلاق القائمة
closeBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("translate-x-0");
  mobileMenu.classList.add("translate-x-full");
  setTimeout(() => mobileMenu.classList.add("hidden"), 300);
});

// فتح Submenu
submenuBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    mainMenu.classList.add("hidden");
    subMenu.classList.remove("hidden");
  });
});

// زر رجوع
backBtn.addEventListener("click", () => {
  subMenu.classList.add("hidden");
  mainMenu.classList.remove("hidden");
});


// offer slider

const OfferImages = [
  { card: "./Images/ring.png", big: "./Images/offerImage.png" },
  { card: "./Images/hair.png", big: "./Images/img1.jpg" },
  { card: "./Images/necklak.png", big: "./Images/img2.jpg" }
];

let currentIndex = 0;

function showSlide(index) {
  const cardImage = document.getElementById("cardImage");
  const bigImage = document.getElementById("bigImage");

  // حرك الصور القديمة لليسار واخفض شفافيتها
  cardImage.classList.add("opacity-100", "-translate-x-full");
  bigImage.classList.add("opacity-100", "-translate-x-full");

  setTimeout(() => {
    // غير الصورة
    cardImage.src = OfferImages[index].card;
    bigImage.src = OfferImages[index].big;

    // رجّع الصور الجديدة بمكانها (من الشمال لليمين)
    cardImage.classList.remove("-translate-x-full");
    bigImage.classList.remove("-translate-x-full");

    cardImage.classList.remove("opacity-100");
    bigImage.classList.remove("opacity-100");
  }, 300); // متزامن مع duration-500 (نخلي delay أقل شوية)
}

  function nextSlide() {
    currentIndex = (currentIndex + 1) % OfferImages.length;
    showSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + OfferImages.length) % OfferImages.length;
    showSlide(currentIndex);
  }

 
  // خلى الدوال global علشان onclick يقدر يشوفها
  window.nextSlide = nextSlide;
  window.prevSlide = prevSlide;

  // أول ما الصفحة تفتح اعرض أول صورة
  document.addEventListener("DOMContentLoaded", () => {
    showSlide(currentIndex);
  });


// time counter

const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 8); // +8 أيام من دلوقتي

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      document.getElementById("days").innerText = "00";
      document.getElementById("hours").innerText = "00";
      document.getElementById("minutes").innerText = "00";
      document.getElementById("seconds").innerText = "00";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
  }

  const timer = setInterval(updateCountdown, 1000);
  updateCountdown(); // أول مرة مباشرة


  // slider
 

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
  const itemsPerView = 5; // عدد الصور اللي بتظهر مره واحده

  // توليد الشرائح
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

  // تحريك السلايدر
  function handleSlide(direction) {
    slideIndex += direction;
    if (slideIndex < 0) slideIndex = 0;
    if (slideIndex > images.length - itemsPerView) {
      slideIndex = images.length - itemsPerView;
    }
    renderSlides();
  }

  // أول تحميل
  renderSlides();
  window.handleSlide = handleSlide
  window.renderSlides = renderSlides

  // product image


  function overCard(){
    console.log("hover on card")
  }
  window.overCard = overCard;


  // faqs

  document.querySelectorAll('.faq-header').forEach(header => {
    header.addEventListener('click', () => {
      const faq = header.parentElement;
      const content = faq.querySelector('.faq-content');
      const icon = faq.querySelector('.icon');
      const title = faq.querySelector('.faq-title');
  
      if (content.classList.contains('max-h-40')) {
        // لو مفتوح → يقفله
        content.classList.remove('max-h-40');
        content.classList.add('max-h-0');
        icon.src = "./Images/plus.png";
        title.classList.add('text-[#CE9461]'); // النص يبقى باللون
        title.classList.remove('text-[#1E3231]');
      } else {
        // يقفل كل التانيين
        document.querySelectorAll('.faq-content').forEach(c => {
          c.classList.remove('max-h-40');
          c.classList.add('max-h-0');
        });
        document.querySelectorAll('.icon').forEach(i => i.src = "./Images/plus.png");
        document.querySelectorAll('.faq-title').forEach(t => {
          t.classList.add('text-[#CE9461]');
          t.classList.remove('text-[#1E3231]');
        });
  
        // يفتح الحالي
        content.classList.remove('max-h-0');
        content.classList.add('max-h-40');
        icon.src = "./Images/minus.png";
        title.classList.remove('text-[#CE9461]');
        title.classList.add('text-[#1E3231]');
      }
    });
  });
  
  