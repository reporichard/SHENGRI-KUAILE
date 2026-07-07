// ==========================
// ELEMENT
// ==========================

const intro = document.getElementById("intro");
const birthday = document.getElementById("birthday");
const curtain = document.getElementById("curtain");
const balloons = document.getElementById("balloons");
const confetti = document.getElementById("confetti");
const birthdayTitle = document.getElementById("birthdayTitle");
const birthdayName = document.getElementById("birthdayName");
const birthdayText = document.getElementById("birthdayText");
const songVoice = document.getElementById("songVoice");
const cakeScene = document.getElementById("cakeScene");
const voiceLetter = document.getElementById("voiceLetter");
const bgMusic = document.getElementById("bgMusic");
const flame1 = document.getElementById("flame1");
const flame2 = document.getElementById("flame2");
bgMusic.volume = 0.4;
let candleCount = 0;

// ==========================
// BALLOON
// ==========================

const balloonColors = [
    "#ff5f95",
    "#ffd166",
    "#5ec8ff",
    "#7dff91",
    "#d27dff",
    "#ff8fab",
    "#9bf6ff"
];

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.style.left = Math.random() * 100 + "vw";

    balloon.style.background =
        balloonColors[Math.floor(Math.random() * balloonColors.length)];

    balloon.style.animation = `
        fly ${8 + Math.random() * 6}s linear infinite
    `;

    balloon.style.animationDelay =
        Math.random() * 5 + "s";

    balloon.style.transform =
        `scale(${0.8 + Math.random() * .6})`;

    balloons.appendChild(balloon);

}



// ==========================
// CONFETTI
// ==========================

const confettiColors = [

"#ff4d6d",
"#ffd93d",
"#5ec8ff",
"#7dff91",
"#d27dff",
"#ff8fab"

];

function createConfetti(){

    for(let i=0;i<120;i++){

        const piece=document.createElement("span");

        piece.style.position="absolute";

        piece.style.left=Math.random()*100+"vw";

        piece.style.top="-20px";

        piece.style.width="8px";

        piece.style.height="14px";

        piece.style.background=
        confettiColors[
            Math.floor(
                Math.random()*confettiColors.length
            )
        ];

        piece.style.opacity=".9";

        piece.style.transform=
        `rotate(${Math.random()*360}deg)`;

        piece.style.animation=`
        confettiFall
        ${3+Math.random()*3}s
        linear forwards`;

        piece.style.animationDelay=
        Math.random()*0.6+"s";

        confetti.appendChild(piece);

    }

}

// ==========================
// AUTO OPEN

birthday.style.display = "block";
birthday.style.visibility = "hidden";

setTimeout(() => {

    // Intro fade
    intro.style.opacity = "0";
    intro.style.transform = "scale(1.05)";

    setTimeout(() => {

        intro.style.display = "none";
        birthday.style.visibility = "visible";

    },500);

    // Tirai buka
    setTimeout(() => {
        curtain.classList.add("open");
    },600);

    // Sparkle
    setTimeout(() => {
        sparkles.innerHTML="";
        createSparkles();
    },800);

    // Sakura
    setTimeout(() => {
        petals.innerHTML="";
        createPetals();
    },900);

    // Balon
    setTimeout(() => {

        balloons.innerHTML="";

        for(let i=0;i<25;i++){
            createBalloon();
        }

    },1100);

    // Confetti
    setTimeout(() => {

        confetti.innerHTML="";
        createConfetti();

    },1300);

    // Hero muncul
setTimeout(() => {

    showHero();

},1700);

},3000);
// Hilangkan tirai setelah animasi selesai
setTimeout(() => {

    curtain.style.opacity = "0";

    setTimeout(() => {

        curtain.style.display = "none";

    }, 500);

}, 6500);

const sparkles=document.getElementById("sparkles");

function createSparkles(){

    for(let i=0;i<40;i++){

        const s=document.createElement("div");

        s.className="sparkle";

        s.style.left=Math.random()*100+"vw";
        s.style.top=Math.random()*100+"vh";

        s.style.animationDelay=
        Math.random()*3+"s";

        sparkles.appendChild(s);

    }

}

const petals=document.getElementById("petals");

function createPetals(){

    for(let i=0;i<35;i++){

        const p=document.createElement("div");

        p.className="petal";

        p.style.left=Math.random()*100+"vw";

        p.style.animationDuration=
        8+Math.random()*6+"s";

        p.style.animationDelay=
        Math.random()*6+"s";

        petals.appendChild(p);

    }

}
function blowCandle(flame){

    if(flame.classList.contains("off")) return;

    flame.classList.add("off");

    candleCount++;

    if(candleCount==2){

        createConfetti();

    }

}

flame1.onclick=()=>{

    blowCandle(flame1);

}

flame2.onclick=()=>{

    blowCandle(flame2);

}
function fadeAudio(audio, targetVolume, duration){

    const startVolume = audio.volume;

    const steps = 30;

    const stepTime = duration / steps;

    const volumeStep = (targetVolume - startVolume) / steps;

    let currentStep = 0;

    const interval = setInterval(() => {

        currentStep++;

        audio.volume += volumeStep;

        if(currentStep >= steps){

            audio.volume = targetVolume;

            clearInterval(interval);

        }

    }, stepTime);

}
// ==========================
// OPEN LETTER
// ==========================

const openLetter = document.getElementById("openLetter");
const letter = document.querySelector(".letter");
const letterContent = document.getElementById("letterContent");

openLetter.addEventListener("click", () => {

    openLetter.style.display = "none";

    birthday.classList.add("song-mode");

    cakeScene.classList.add("show");

    // Fade out background music
    fadeAudio(bgMusic, 0, 1000);

    setTimeout(() => {

        songVoice.currentTime = 0;
        songVoice.play();

    }, 1000);

});

songVoice.addEventListener("ended", async () => {
fadeAudio(bgMusic, 1, 1200);

    cakeScene.classList.add("hide");

    birthday.classList.remove("song-mode");

    await sleep(1000);

    cakeScene.classList.remove("show");
    cakeScene.classList.remove("hide");

    letter.style.display="block";

    requestAnimationFrame(()=>{

        letter.classList.add("show");

    });

   // Background naik sebentar
fadeAudio(bgMusic, 1, 1000);

setTimeout(() => {

    // Turunkan lagi karena mau baca surat
    fadeAudio(bgMusic, 0, 800);

    voiceLetter.currentTime = 0;
    voiceLetter.play();

},1000);

    await typeText(

        letterContent,

        isiSurat,

        40

    );

});

const isiSurat=`

Hai sayang ❤️

Selamat ulang tahun.

Semoga semua impianmu tercapai.

Aku sayang kamu.

❤️

`;
// ==========================
// TYPEWRITER
// ==========================

function sleep(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

async function typeText(element,text,speed=100){

    element.textContent="";

    for(const char of text){

        element.textContent+=char;

        await sleep(speed);

    }

}

async function showHero(){

    await typeText(
        birthdayTitle,
        "🎂 生日快乐!!!! 🎂",
        100
    );

    await sleep(300);

    await typeText(
        birthdayName,
        "❤️ 思思 ❤️",
        80
    );

    await sleep(400);

    await typeText(
        birthdayText,
        `宝宝，22岁生日快乐呀！！🎉🎂

这是我为我的宝宝准备的小惊喜，嘻嘻～ ❤️

今天是你的生日，我有一些话想对你说。

点击下面的按钮吧！✨
`,
        100
    );

    // Baru tampilkan tombol
   openLetter.style.display="block";

requestAnimationFrame(()=>{

    openLetter.classList.add("show");

});
}
// ==========================
// STYLE ANIMATION
// ==========================

const style=document.createElement("style");

style.innerHTML=`


@keyframes confettiFall{

0%{

transform:
translateY(0)
rotate(0deg);

opacity:1;

}

100%{

transform:
translateY(120vh)
rotate(720deg);

opacity:0;

}

}

`;
setInterval(() => {

    sparkles.innerHTML="";
    createSparkles();

},4000);

setInterval(() => {

    petals.innerHTML="";
    createPetals();

},12000);
document.head.appendChild(style);