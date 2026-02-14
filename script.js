document.addEventListener("DOMContentLoaded", function(){

const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const introVideo = document.getElementById("introVideo");
const mainContent = document.getElementById("mainContent");
const bgMusic = document.getElementById("bgMusic");
const slideImage = document.getElementById("slideImage");
const slideText = document.getElementById("slideText");

const texts = [
"Aku tetap milih kamu.",
"Maaf kalau aku terlalu berlebihan tadi.",
"Aku cuma takut kehilangan kamu.",
"LDR ini berat, tapi kamu lebih berharga.",
"Aku belajar jadi lebih sabar.",
"Aku belajar jadi lebih dewasa.",
"Jarak nggak pernah bikin aku ragu.",
"Aku tetap di sini.",
"Kita nggak sempurna, tapi kita berusaha.",
"Aku nggak mau kehilangan kamu.",
"Aku nggak mau ego lebih besar dari sayang.",
"Aku kangen kamu.",
"Aku rindu pelukan itu.",
"Aku bangga punya kamu.",
"Aku bersyukur kamu masih di sini.",
"Aku ingin tumbuh bareng kamu.",
"Aku ingin jadi rumah buat kamu.",
"Aku ingin kamu tenang sama aku.",
"Aku tetap pilih kamu.",
"Selalu kamu."
];

startBtn.addEventListener("click", function(){
    startScreen.style.display = "none";
    introVideo.classList.remove("hidden");
    introVideo.play();
});

introVideo.addEventListener("ended", function(){
    introVideo.style.display = "none";
    mainContent.classList.remove("hidden");
    bgMusic.volume = 0.5;
    bgMusic.play();
    startSlider();
});

function startSlider(){
let current = 1;

setInterval(function(){

    current++;
    if(current > 20){
        current = 1;
    }

    slideImage.style.opacity = 0;

    setTimeout(function(){
        slideImage.src = "foto" + current + ".jpg";
        slideText.innerText = texts[current-1];
        slideImage.style.opacity = 1;
    },800);

},5000);

}

});