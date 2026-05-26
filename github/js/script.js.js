// ==========================
// PORTFOLIO WEBSITE JAVASCRIPT
// ==========================


// ==========================
// 1. DOWNLOAD CV BUTTON
// ==========================

const cvBtn = document.querySelector(".cv-btn");

cvBtn.addEventListener("click", () => {

    // your cv file path
    const link = document.createElement("a");

    link.href = "cv.pdf";

    // download file name
    link.download = "Tapendra-CV.pdf";

    link.click();

});




// ==========================
// 2. SMOOTH SCROLL NAVBAR
// ==========================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const targetId = this.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if(targetSection){

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});




// ==========================
// 3. ACTIVE NAVBAR
// ==========================

window.addEventListener("scroll", () => {

    let sections = document.querySelectorAll("section");
    let navLinks = document.querySelectorAll("nav a");

    sections.forEach(section => {

        let top = window.scrollY;

        let offset = section.offsetTop - 150;

        let height = section.offsetHeight;

        let id = section.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {

                link.classList.remove("active");

                document.querySelector("nav a[href*=" + id + "]")
                .classList.add("active");

            });

        }

    });

});




// ==========================
// 4. IMAGE HOVER EFFECT
// ==========================

const images = document.querySelectorAll("img");

images.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.05)";
        img.style.transition = "0.5s";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});




// ==========================
// 5. BUTTON HOVER ANIMATION
// ==========================

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-5px)";
        button.style.transition = "0.4s";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px)";

    });

});




// ==========================
// 6. SCROLL REVEAL ANIMATION
// ==========================

const revealElements = document.querySelectorAll(
    ".home-text, .home-image, .about-box, .technical, .professional, .contact-right"
);

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const elementTop = element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            element.classList.add("show");

        }

    });

}

revealOnScroll();




// ==========================
// 7. TYPING EFFECT
// ==========================

const typingText = [
    "Frontend Developer",
    "Web Designer",
    "Creative Designer",
    "Freelancer"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".home-text h3");

function typeEffect(){

    if(charIndex < typingText[textIndex].length){

        typingElement.textContent += typingText[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else{

        setTimeout(eraseEffect, 1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typingElement.textContent =
        typingText[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }
    else{

        textIndex++;

        if(textIndex >= typingText.length){

            textIndex = 0;

        }

        setTimeout(typeEffect, 500);

    }

}

typingElement.textContent = "";

typeEffect();




// ==========================
// 8. CONTACT FORM VALIDATION
// ==========================

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let isValid = true;

    inputs.forEach(input => {

        if(input.value.trim() === ""){

            input.style.border = "1px solid red";

            isValid = false;

        }
        else{

            input.style.border = "1px solid #8b5cf6";

        }

    });

    if(isValid){

        alert("Message Sent Successfully!");

        form.reset();

    }
    else{

        alert("Please fill all fields!");

    }

});




// ==========================
// 9. FLOATING ANIMATION
// ==========================

const profileImage = document.querySelector(".home-image img");

let position = 0;

setInterval(() => {

    position++;

    profileImage.style.transform =
    `translateY(${Math.sin(position * 0.1) * 10}px)`;

}, 30);




// ==========================
// 10. PAGE LOADER EFFECT
// ==========================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});




// ==========================
// 11. SOCIAL ICON EFFECT
// ==========================

const socialIcons = document.querySelectorAll(".social-icons a");

socialIcons.forEach(icon => {

    icon.addEventListener("mouseenter", () => {

        icon.style.transform = "rotate(360deg)";
        icon.style.transition = "0.5s";

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = "rotate(0deg)";

    });

});




// ==========================
// 12. SCROLL TO TOP BUTTON
// ==========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "12px 16px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#8b5cf6";
topBtn.style.color = "#fff";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "1000";

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }
    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




// ==========================
// 13. CONSOLE MESSAGE
// ==========================

console.log("Tapendra Portfolio Website Loaded Successfully!");
