/* ===================================
   AFRICA SHOES - MAIN JAVASCRIPT
=================================== */


/* ===================================
   1. HEADER - CHANGEMENT AU SCROLL
=================================== */

const header = document.querySelector("#header");


window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "#000";

    }else{

        header.style.background = "#000";

    }

});



/* ===================================
   2. MENU MOBILE
=================================== */


const navbar = document.querySelector(".navbar");


// Création du bouton hamburger

const menuButton = document.createElement("div");

menuButton.classList.add("menu-toggle");

menuButton.innerHTML = `
<i class="fa-solid fa-bars"></i>
`;

navbar.appendChild(menuButton);



const navLinks = document.querySelector(".nav-links");


menuButton.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});



/* Fermer le menu après clic */

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});



/* ===================================
   3. ANIMATION AU SCROLL
=================================== */


const sections = document.querySelectorAll("section");


const observer = new IntersectionObserver(
(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:0.15
}
);


sections.forEach(section=>{

    observer.observe(section);

});




/* ===================================
   4. FAQ ACCORDEON
=================================== */
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const faqItem = question.parentElement;

        faqItem.classList.toggle("active");

    });

});





/* ===================================
   5. BOUTON WHATSAPP FLOTTANT
=================================== */


const whatsapp = document.createElement("a");


whatsapp.href =
"https://wa.me/221771025939";


whatsapp.target="_blank";


whatsapp.classList.add("whatsapp");


whatsapp.innerHTML =
`
<i class="fa-brands fa-whatsapp"></i>
`;


document.body.appendChild(whatsapp);



/* ===================================
   6. BOUTON RETOUR EN HAUT
=================================== */


const topButton = document.createElement("button");


topButton.classList.add("top-button");


topButton.innerHTML =
`
<i class="fa-solid fa-arrow-up"></i>
`;


document.body.appendChild(topButton);



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }


});


topButton.addEventListener("click",()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});




/* ==========================
   COMPTEURS ANIMÉS
========================== */

const counters = document.querySelectorAll('.counter');

const animateCounters = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute('data-target');

        const increment = target / 100;

        const updateCounter = () => {

            const current = +counter.innerText;

            if(current < target){

                counter.innerText = Math.ceil(current + increment);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

};

const statsSection = document.querySelector('#stats');

const statsObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            animateCounters();

            statsObserver.unobserve(entry.target);

        }

    });

});

statsObserver.observe(statsSection);

/* ==========================
   MENU ACTIF AU SCROLL
========================== */

const menuLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

   menuLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});




