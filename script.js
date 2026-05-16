function checkName(){

let name=document.getElementById("nameInput").value.toLowerCase();

if(name==="my life srestha goyal"){

document.querySelector(".login").style.display="none";

document.getElementById("main").style.display="block";

}

else{

document.getElementById("popup").style.display="block";

}

}

function closePopup(){

document.getElementById("popup").style.display="none";

}

let heart=document.getElementById("heart");

heart.addEventListener("click",function(){

document.getElementById("song").play();

for(let i=0;i<40;i++){

let h=document.createElement("div");

h.className="heart";

h.innerHTML="❤️";

h.style.left="50%";

h.style.top="50%";

h.style.transform=`translate(${Math.random()*400-200}px,${Math.random()*400-200}px)`;

document.body.appendChild(h);

setTimeout(()=>{

h.remove();

},3000);

}

setTimeout(()=>{

document.getElementById("finalMessage").innerHTML=

"I love you Shikha baby ❤️ <br> Happy Birthday meri jaan 🎂 <br> I wish your life will always be full of happiness.";

},2000);

});