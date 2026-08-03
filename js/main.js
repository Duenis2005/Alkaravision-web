const header = document.querySelector(".header");
const topButton = document.querySelector(".top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("scroll");

    }else{

        header.classList.remove("scroll");

    }

    if(topButton){

        if(window.scrollY > 500){

            topButton.style.opacity="1";
            topButton.style.visibility="visible";

        }else{

            topButton.style.opacity="0";
            topButton.style.visibility="hidden";

        }

    }

});

if(topButton){

    topButton.addEventListener("click",(e)=>{

        e.preventDefault();

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}
const menu = document.querySelector(".menu");
const mobileMenu = document.querySelector(".mobile-menu");

menu.addEventListener("click",()=>{

    menu.classList.toggle("active");

    mobileMenu.classList.toggle("show");

});

document.querySelectorAll(".mobile-menu a").forEach(link=>{

    link.addEventListener("click",()=>{

        mobileMenu.classList.remove("show");

        menu.classList.remove("active");

    });

});