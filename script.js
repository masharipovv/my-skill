/* CURSOR FOLLOW */
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", e=>{
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});

/* TYPING */
const text = "I am a Web Developer";
let i = 0;
function typing(){
  if(i < text.length){
    document.querySelector(".typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing,80);
  }
}
typing();

/* SKILL ANIMATION */
window.onload = function(){
  document.querySelector(".html").style.width = "80%";
  document.querySelector(".css").style.width = "60%";
  document.querySelector(".js").style.width = "10%";
};

/* SCROLL ANIMATION */
const about = document.getElementById("about");
const skills = document.querySelector(".skills");
window.addEventListener("scroll", ()=>{
  let triggerBottom = window.innerHeight / 5 * 4;
  if(about.getBoundingClientRect().top < triggerBottom) about.classList.add("show");
  if(skills.getBoundingClientRect().top < triggerBottom) skills.classList.add("show");
});

// LANGUAGE SWITCH
const langSelect = document.getElementById("lang");
langSelect.addEventListener("change", ()=>{
  const lang = langSelect.value;
  document.querySelectorAll('[data-lang-uz]').forEach(el=>{
    el.textContent = el.getAttribute(`data-lang-${lang}`);
  });
});