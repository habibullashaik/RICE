// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

// ===============================
// FAQ ACCORDION
// ===============================

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;
        const icon = question.querySelector("span");

        document.querySelectorAll(".faq-answer").forEach(item => {

            if (item !== answer) {
                item.style.display = "none";
            }

        });

        document.querySelectorAll(".faq-question span").forEach(sign => {

            if (sign !== icon) {
                sign.innerHTML = "+";
            }

        });

        if (answer.style.display === "block") {

            answer.style.display = "none";
            icon.innerHTML = "+";

        } else {

            answer.style.display = "block";
            icon.innerHTML = "−";

        }

    });

});

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".count");

const startCounter = () => {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let count = 0;

        const speed = target / 200;

        const update = () => {

            count += speed;

            if (count < target) {

                counter.innerHTML = Math.floor(count);

                requestAnimationFrame(update);

            } else {

                counter.innerHTML = target + "+";

            }

        };

        update();

    });

};

const counterSection = document.querySelector(".counter");

let started = false;

window.addEventListener("scroll", () => {

    if (!counterSection) return;

    const top = counterSection.getBoundingClientRect().top;

    if (top < window.innerHeight - 150 && !started) {

        started = true;

        startCounter();

    }

});

// ===============================
// STICKY HEADER
// ===============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 60) {

        header.style.background = "#000";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.3)";

    } else {

        header.style.background = "#111";
        header.style.boxShadow = "none";

    }

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// SCROLL REVEAL
// ===============================

const reveals = document.querySelectorAll(
    ".service-box, .loan-card, .why-card, .about-box, .testimonial-card, .process-card"
);

function reveal() {

    reveals.forEach(box => {

        const windowHeight = window.innerHeight;

        const top = box.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            box.style.opacity = "1";
            box.style.transform = "translateY(0px)";

        }

    });

}

reveals.forEach(box => {

    box.style.opacity = "0";
    box.style.transform = "translateY(50px)";
    box.style.transition = ".8s";

});

window.addEventListener("scroll", reveal);

reveal();

// ===============================
// ACTIVE NAVIGATION
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
// ===============================
// LOAN APPLICATION
// ===============================

const loanForm = document.getElementById("myForm");

if (loanForm) {

    loanForm.addEventListener("submit", async function(e){

        e.preventDefault();

        const formData = {

            employee_name: document.getElementById("employee_name").value,
            employee_id: document.getElementById("employee_id").value,

            full_name: document.getElementById("full_name").value,
            father_name: document.getElementById("father_name").value,
            gender: document.getElementById("gender").value,
            dob: document.getElementById("dob").value,

            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,

            aadhaar: document.getElementById("aadhaar").value,
            pan: document.getElementById("pan").value,

            address: document.getElementById("address").value,
            city: document.getElementById("city").value,
            state: document.getElementById("state").value,
            pincode: document.getElementById("pincode").value,

            occupation: document.getElementById("occupation").value,
            monthly_income: document.getElementById("monthly_income").value,

            loan_type: document.getElementById("loan_type").value,
            loan_amount: document.getElementById("loan_amount").value,
            loan_tenure: document.getElementById("loan_tenure").value,
            interest_rate: document.getElementById("interest_rate").value,

            payment_mode: document.getElementById("payment_mode").value,
            remarks: document.getElementById("remarks").value

        };

        try{

            const response = await fetch("http://127.0.0.1:5000/submit",{

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(formData)

            });

            const result = await response.json();

            alert(result.message);

            loanForm.reset();

        }

        catch(error){

            console.log(error);

            alert("Unable to connect to backend.");

        }

    });

}
