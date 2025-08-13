let yesBtn = document.getElementById("yesBtn");
let noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("mouseover", () => {
    let x = Math.random() * (window.innerWidth - yesBtn.offsetWidth);
    let y = Math.random() * (window.innerHeight - yesBtn.offsetHeight);
    yesBtn.style.left = x+"px";
    yesBtn.style.top = y+"px";
});

noBtn.addEventListener("click", () => {
    alert("Ok! thanks for not loving");
});