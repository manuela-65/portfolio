/* =====================================
   MENU MOBILE
===================================== */


const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});



document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});







/* =====================================
   ANIMATION AU SCROLL
===================================== */


const sections = document.querySelectorAll("section");


function animationScroll(){

    sections.forEach(section => {

        const position = section.getBoundingClientRect().top;

        const hauteur = window.innerHeight;


        if(position < hauteur - 100){

            section.classList.add("active");

        }

    });

}


window.addEventListener("scroll", animationScroll);


animationScroll();







/* =====================================
   EFFET MACHINE A ECRIRE
===================================== */


const text = [
    "Étudiante en Génie Logiciel",
    "Développeuse Web Junior",
    "Passionnée par l'Intelligence Artificielle"
];


const typingElement = document.querySelector(".typing-text");


let textIndex = 0;
let charIndex = 0;
let deleting = false;



function typing(){


    let currentText = text[textIndex];


    if(!deleting){

        typingElement.textContent =
        currentText.substring(0,charIndex++);


        if(charIndex > currentText.length){

            deleting = true;

            setTimeout(typing,1500);

            return;

        }


    }else{


        typingElement.textContent =
        currentText.substring(0,charIndex--);


        if(charIndex < 0){

            deleting = false;

            textIndex++;

            if(textIndex >= text.length){

                textIndex = 0;

            }

        }


    }



    setTimeout(typing,80);


}



typing();







/* =====================================
   BOUTON RETOUR EN HAUT
===================================== */


const topButton = document.querySelector(".top-button");


window.addEventListener("scroll", () => {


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







/* =====================================
   ANIMATION DES CARTES
===================================== */


const cards = document.querySelectorAll(
    ".skill-card, .project-card, .service-card"
);



cards.forEach(card => {


    card.addEventListener("mouseenter",()=>{


        card.style.transform="translateY(-15px)";


    });



    card.addEventListener("mouseleave",()=>{


        card.style.transform="translateY(0)";


    });



});







/* =====================================
   FORMULAIRE CONTACT
===================================== */


const form = document.querySelector(".contact-form");


form.addEventListener("submit",(e)=>{


    e.preventDefault();


    alert(
        "Merci pour votre message ! Je vous répondrai rapidement."
    );


    form.reset();


});







/* =====================================
   MESSAGE CONSOLE
===================================== */


console.log(
"Portfolio de Manuela chargé avec succès 🚀"
);