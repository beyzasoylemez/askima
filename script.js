const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const question = document.getElementById("question");

const messages = [

"Nasıl yani? 🥺",

"Gerçekten mi? 😢",

"Beni affeder misin sevgilim? ❤️",

"Bir daha düşün olur mu?🥹",

"Neeee? 😭",

"Bak çok üzülüyorum...",

"Lütfen son bir şans...",

"Hayır cevabını kabul etmiyorum 😂",

"Tamam... Son kez soruyorum.",

"Lütfeeeen 🥹❤️"

];

let index = 0;
let yesSize = 1;

noButton.addEventListener("click", function(){

    if(index < messages.length){

        question.innerHTML = messages[index];

        index++;

    }

    yesSize += 0.20;

    yesButton.style.transform = `scale(${yesSize})`;

});yesButton.addEventListener("click",function(){

    confetti({

    particleCount:250,

    spread:180,

    origin:{y:0.6}

});
setInterval(createHeart,150);

document.body.innerHTML=`

<div style="height:100vh;
display:flex;
justify-content:center;
align-items:center;
flex-direction:column;
background:linear-gradient(135deg,#ff9ac4,#ffd8eb);
font-family:Arial;
text-align:center;">

<h1 style="font-size:70px;color:white;">
🎉🎉 YAŞASINNNN 🎉🎉
</h1>

<h2 style="margin-top:20px;color:white;font-size:35px;">
Seni çok seviyorum ❤️
</h2>

<p style="font-size:25px;margin-top:25px;color:white;">
Bana bir şans verdiğin için teşekkür ederim bebikim.
</p>

</div>

`;

});noButton.addEventListener("mouseover", function(){

    if(index >= 10){

        const x = Math.random() * 500 - 250;
        const y = Math.random() * 300 - 150;

        noButton.style.transform = `translate(${x}px, ${y}px)`;

    }

});function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.classList.add("heart");

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-50px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},5000);

}