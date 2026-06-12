const words = [
    "Python Full Stack Developer",
    "Django Developer",
    "Frontend Developer",
    "Backend Developer"
];

let wordIndex = 0;

function typeEffect(){
    document.getElementById("typing").innerHTML =
    words[wordIndex];

    wordIndex++;

    if(wordIndex >= words.length){
        wordIndex = 0;
    }
}

setInterval(typeEffect,2000);
typeEffect();

const btn = document.getElementById("themeBtn");

btn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

});
const counters = document.querySelectorAll('.counter');

counters.forEach(counter=>{

    const update=()=>{

        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        const increment = target / 100;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(update,20);
        }else{
            counter.innerText = target;
        }

    }

    update();

});