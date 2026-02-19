const btn_user = document.querySelector(".user");
const frag1 = document.querySelector(".fragment1");
const frag2 = document.querySelector(".fragment2");
const frag3 = document.querySelector(".fragment3");
const frag4 = document.querySelector(".fragment4");
const frag5 = document.querySelector(".fragment5");
const frag6 = document.querySelector(".fragment6");
const frag7 = document.querySelector(".fragment7");
const frag8 = document.querySelector(".fragment8");
btn_user.addEventListener("mousedown", () =>{
    frag1.classList.add("anim1");
    frag2.classList.add("anim2");
    frag3.classList.add("anim3");
    frag4.classList.add("anim4");
    frag5.classList.add("anim5");
    frag6.classList.add("anim6");
    frag7.classList.add("anim7");
    frag8.classList.add("anim8");
});
btn_user.addEventListener("mouseup", () =>{
    frag1.classList.remove("anim1");
    frag2.classList.remove("anim2");
    frag3.classList.remove("anim3");
    frag4.classList.remove("anim4");
    frag5.classList.remove("anim5");
    frag6.classList.remove("anim6");
    frag7.classList.remove("anim7");
    frag8.classList.remove("anim8");
});
