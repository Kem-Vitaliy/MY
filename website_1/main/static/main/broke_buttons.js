//BUTTON USER
const main_container_frag = document.querySelector(".fragments-container");
const btn_user = document.querySelector(".user");
const user_frag = document.querySelector(".fragments-for-user");

const fragments_for_user = [];

for (let i = 1; i <= 8; i++) {
  fragments_for_user.push(user_frag.querySelector(`.fragment${i}-start`));
}

btn_user.addEventListener("click", () => {

    main_container_frag.classList.add("first-plan");
    btn_user.classList.add("anim-broke");

    fragments_for_user.forEach((frag, index) => {
        frag.classList.add(`anim${index + 1}`);
    });
});

btn_user.addEventListener("animationend", () => {
    setTimeout(() => {
        btn_user.classList.remove("anim-broke");
    }, 500);
});

fragments_for_user[fragments_for_user.length - 1].addEventListener("animationend", () => {
    
    main_container_frag.classList.remove("first-plan");
    fragments_for_user.forEach((frag, index) => {
        frag.classList.remove(`anim${index + 1}`);
    });

});


//BUTTON SEARCH
const btn_search = document.querySelector(".search");
const search_frag = document.querySelector(".fragments-for-search");

const fragments_for_search = [];
for (let i = 0; i < 8; i++){
    fragments_for_search.push(search_frag.querySelector(`.fragment${i+1}-start`));    
}

btn_search.addEventListener("click", () =>{

    main_container_frag.classList.add("first-plan");
    btn_search.classList.add("anim-broke");

    fragments_for_search.forEach((frag, index) => {
        frag.classList.add(`anim${index+1}`);
    });

});

btn_search.addEventListener("animationend", () => {
    setTimeout(() => {
        btn_search.classList.remove("anim-broke");
    }, 500);
});

fragments_for_search[fragments_for_search.length - 1].addEventListener("animationend", () =>{

    main_container_frag.classList.remove("first-plan");
    fragments_for_search.forEach((frag, index) => {
        frag.classList.remove(`anim${index+1}`);
    });

});

//ANY BUTTONS
//--------------------
//BUTTONS MENU OPTIONS
const options = document.querySelector(".options");
const btn_home = options.querySelector(".home");
const btn_shop = options.querySelector(".shop");
const btn_team = options.querySelector(".team");
const btn_information = options.querySelector(".information");

//BUTTON HOME
const container_with_containers_for_options = document.querySelector(".fragments-for-options");
const container_with_frag_for_home = container_with_containers_for_options.querySelector(".home-frag");
//fragments-home
const fragments_for_home = [];

for (let i = 0; i < 15; i++){
    fragments_for_home.push(container_with_frag_for_home.querySelector(`.fragment${i+1}-for-any-button`));
}

//home-btn-function

btn_home.addEventListener("click", () => {
    
    main_container_frag.classList.add("first-plan");
    btn_home.classList.add("anim-broke");
    fragments_for_home.forEach((frag, index) => {
        frag.classList.add(`anim${index+1}-for-any`);
    });
    
});

btn_home.addEventListener("animationend", () => {
    
    setTimeout(() =>{
        btn_home.classList.remove("anim-broke");
    }, 500);

});

fragments_for_home[fragments_for_home.length - 1].addEventListener("animationend", () => {
    
    main_container_frag.classList.remove("first-plan");
    fragments_for_home.forEach((frag, index) => {
        frag.classList.remove(`anim${index + 1}-for-any`);
    });

});

//BUTTON SHOP
const container_with_frag_for_shop = container_with_containers_for_options.querySelector(".shop-frag");
const fragments_for_shop = [];

for (let i = 0; i < 15; i++){
    fragments_for_shop.push(container_with_frag_for_shop.querySelector(`.fragment${i + 1}-for-any-button`));
}

btn_shop.addEventListener("click", () =>{
    
    main_container_frag.classList.add("first-plan");
    btn_shop.classList.add("anim-broke");
    fragments_for_shop.forEach((frag, index) => {
        frag.classList.add(`anim${index + 1}-for-any`)
    });

});

btn_shop.addEventListener("animationend", () => {

    setTimeout(() => {
        btn_shop.classList.remove("anim-broke")
    }, 500);

});

fragments_for_shop[fragments_for_shop.length - 1].addEventListener("animationend", () => {
    
    main_container_frag.classList.remove("first-plan");
    fragments_for_shop.forEach((frag, index) => {
        frag.classList.remove(`anim${index + 1}-for-any`)
    });

});

//BUTTON TEAM
const container_with_frag_for_team = container_with_containers_for_options.querySelector(".team-frag");
const fragments_for_team = [];

for (let i = 0; i < 15; i++){
    fragments_for_team.push(container_with_frag_for_team.querySelector(`.fragment${i + 1}-for-any-button`));
}

btn_team.addEventListener("click", () =>{
    
    main_container_frag.classList.add("first-plan");
    btn_team.classList.add("anim-broke");
    fragments_for_team.forEach((frag, index) => {
        frag.classList.add(`anim${index + 1}-for-any`)
    });

});

btn_team.addEventListener("animationend", () => {

    setTimeout(() => {
        btn_team.classList.remove("anim-broke")
    }, 500);

});

fragments_for_team[fragments_for_team.length - 1].addEventListener("animationend", () => {
    
    main_container_frag.classList.remove("first-plan");
    fragments_for_team.forEach((frag, index) => {
        frag.classList.remove(`anim${index + 1}-for-any`)
    });

});

//BUTTON SHOP
const container_with_frag_for_information = container_with_containers_for_options.querySelector(".information-frag");
const fragments_for_information = [];

for (let i = 0; i < 15; i++){
    fragments_for_information.push(container_with_frag_for_information.querySelector(`.fragment${i + 1}-for-any-button`));
}

btn_information.addEventListener("click", () =>{
    
    main_container_frag.classList.add("first-plan");
    btn_information.classList.add("anim-broke");
    fragments_for_information.forEach((frag, index) => {
        frag.classList.add(`anim${index + 1}-for-any`)
    });

});

btn_information.addEventListener("animationend", () => {

    setTimeout(() => {
        btn_information.classList.remove("anim-broke")
    }, 500);

});

fragments_for_information[fragments_for_information.length - 1].addEventListener("animationend", () => {
    
    main_container_frag.classList.remove("first-plan");
    fragments_for_information.forEach((frag, index) => {
        frag.classList.remove(`anim${index + 1}-for-any`)
    });

});