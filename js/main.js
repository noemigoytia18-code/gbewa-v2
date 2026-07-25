// ======================================
// GBEWA PAGE LOADER
// ======================================

window.addEventListener("load", () => {

    setTimeout(() => {

        document
            .getElementById("loader")
            .classList.add("hide");

    }, 1500);

});

// ======================================
// STICKY NAVIGATION
// ======================================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

// ======================================
// MOBILE MENU
// ======================================

const menuBtn = document.getElementById("menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});
