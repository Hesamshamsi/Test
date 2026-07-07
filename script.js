

window.addEventListener("load", function () {

    alert("به سایت رزومه شخصی من خوش آمدید 🌸");

});
function logout(){

    let answer = confirm("آیا مطمئن هستید که می‌خواهید خارج شوید؟");

    if(answer){

        window.location.href = "index.html";

    }

} 
emailjs.init({
    publicKey: "-Qjv_itWAOlZIzOD-"
});
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value.trim();

    const email = document.querySelector('input[type="email"]').value.trim();

    const message = document.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("لطفاً تمام قسمت‌ها را کامل کنید.");

        return;

    }
    emailjs.send(
        "service_wmat7gv",
        "template_psgolyt",
        {
            name: name,
            email: email,
            message: message,


        }
    )
        alert("✅ نظر شما با موفقیت ثبت شد.");

        form.reset();
    
    

  
});




const cards = document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("click",function(){

        alert("مهارت انتخاب شده: " + card.querySelector("h3").innerText);

    });

});




const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 100) {

        navbar.style.background = "#0d47a1";

    }

    else {

        navbar.style.background = "rgba(255,255,255,.85)";

    }

});




const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    sections.forEach(function(section){

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.style.opacity = "1";

            section.style.transform = "translateY(0)";

        }

    });

});




sections.forEach(function(section){

    section.style.opacity = "0";

    section.style.transform = "translateY(50px)";

    section.style.transition = "all .8s";

});