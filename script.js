/*=========================================
  AOS INITIALIZATION
=========================================*/

console.log("JavaScript is working!");

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 1000,
        once: true,
        easing: "ease-in-out"
    });
}
 AOS.init({
        duration: 900,
        once: true,
        offset: 80
    });

/*=========================================
  MOBILE MENU TOGGLE
=========================================*/

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

}



/*=========================================
  MOBILE MENU + DROPDOWN
=========================================*/

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function(e) {

        const dropdown = this.parentElement;

        /* Services dropdown */
        if (dropdown.classList.contains("dropdown")) {

            e.preventDefault();

            dropdown.classList.toggle("active");

            return;
        }

        /* Normal links */
        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.classList.remove("active");
        }

    });

});




/* ================= HERO SLIDER JS ================= */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".hero-dot");
const heroNext = document.getElementById("heroNext");
const heroPrev = document.getElementById("heroPrev");
const heroCurrent = document.getElementById("heroCurrent");
const heroSlider = document.getElementById("heroSlider");

let currentSlide = 0;
let heroTimer;

function showHeroSlide(index) {

    heroSlides[currentSlide].classList.remove("active");
    heroDots[currentSlide].classList.remove("active");

    currentSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides[currentSlide].classList.add("active");
    heroDots[currentSlide].classList.add("active");

    heroCurrent.textContent = String(currentSlide + 1).padStart(2, "0");
    
}

function nextHeroSlide() {
    showHeroSlide(currentSlide + 1);
}

function previousHeroSlide() {
    showHeroSlide(currentSlide - 1);
}

// Automatic change every 4 seconds

function startHeroSlider() {
    stopHeroSlider();

    heroTimer = setInterval(() => {
        nextHeroSlide();
    }, 4000);
}

function stopHeroSlider() {
    clearInterval(heroTimer);
}

// Previous and Next buttons

heroNext.addEventListener("click", () => {
    nextHeroSlide();
    startHeroSlider();
});

heroPrev.addEventListener("click", () => {
    previousHeroSlide();
    startHeroSlider();
});

// Click on slide indicators

heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showHeroSlide(index);
        startHeroSlider();
    });
});

// Pause while mouse is over the slider

heroSlider.addEventListener("mouseenter", stopHeroSlider);
heroSlider.addEventListener("mouseleave", startHeroSlider);

// Pause when browser tab is hidden

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopHeroSlider();
    } else {
        startHeroSlider();
    }
});

// Start slider

startHeroSlider();








// document.querySelectorAll('.faq-question').forEach(button => {

//     button.addEventListener('click', function () {

//         const currentItem = this.closest('.faq-item');
//         const isActive = currentItem.classList.contains('active');

//         document.querySelectorAll('.faq-item').forEach(item => {
//             item.classList.remove('active');
//             item.querySelector('.faq-question')
//                 .setAttribute('aria-expanded', 'false');
//             item.querySelector('.faq-icon').textContent = '+';
//         });

//         if (!isActive) {
//             currentItem.classList.add('active');
//             this.setAttribute('aria-expanded', 'true');
//             this.querySelector('.faq-icon').textContent = '×';
//         }

//     });

// });





// document.getElementById("varshaFooterYear").textContent =
//     new Date().getFullYear();

// document.getElementById("varshaSimpleForm").addEventListener("submit", function(e) {
//     e.preventDefault();

//     const mobile = document.getElementById("varshaSimpleMobile").value.trim();

//     if (!/^[0-9]{10}$/.test(mobile)) {
//         alert("Please enter a valid 10-digit mobile number.");
//         return;
//     }

//     const whatsappNumber = "919591222171";

//     const message = "Hello Varsha Safety Nets, I need a callback. My mobile number is " + mobile;

//     window.open(
//         "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message),
//         "_blank"
//     );
// });







document.addEventListener("DOMContentLoaded", function () {

    const enquiryForm = document.getElementById("viratEnquiryForm");

    if (!enquiryForm) return;

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get customer details

        const name = document.getElementById("veName").value.trim();

        const phone = document.getElementById("vePhone").value.trim();

        const location = document.getElementById("veLocation").value.trim();

        const service = document.getElementById("veService").value;

        const requirement = document.getElementById("veMessage").value.trim();


        // Validate required fields

        if (!name || !phone || !location || !service) {

            alert("Please fill in all required fields.");

            return;
        }


        // Validate Indian mobile number

        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone)) {

            alert("Please enter a valid 10-digit mobile number.");

            document.getElementById("vePhone").focus();

            return;
        }


        // Business WhatsApp Number

        const whatsappNumber = "919035393418";


        // Create WhatsApp Message

        const whatsappMessage =
`Hello Virat Safety Nets,

I would like to enquire about your safety net installation services.

*NEW CUSTOMER ENQUIRY*

*Customer Name:* ${name}
*Mobile Number:* ${phone}
*Location:* ${location}
*Required Service:* ${service}
*Additional Requirements:* ${requirement || "Not specified"}

Please contact me with installation details and pricing.

Thank you.`;



        // Encode message for WhatsApp

        const whatsappURL =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(whatsappMessage);


        // Redirect customer to WhatsApp

        window.location.href = whatsappURL;

    });

});



