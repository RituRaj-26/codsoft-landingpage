function scrollToSection() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill all fields");
        return false;
    }

    alert("Thank you " + name + "! Your message has been sent.");
    return false;
}

function showAnswer(index) {
    let answers = document.querySelectorAll(".faq-box p");

    if (answers[index].style.display === "block") {
        answers[index].style.display = "none";
    } else {
        answers[index].style.display = "block";
    }
}

let counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    counter.innerText = "0";

    let updateCounter = () => {
        let target = +counter.getAttribute("data-target");
        let current = +counter.innerText;
        let increment = target / 100;

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});

let topBtn = document.querySelector(".top-btn");

window.onscroll = function() {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

function goTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}