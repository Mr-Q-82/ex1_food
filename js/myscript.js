function ChangeScrollY() {
    const nav = document.getElementById("navbar");
    const scrollY = window.scrollY;

    const scrolltop = nav.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;


    if (scrollY >= 100 && scrolltop <= windowHeight) {
        nav.style.width = "100%";
        nav.style.transition = "width 0.5s ";
    } else {

        nav.style.width = "70%";
        nav.style.transition = "width 0.5s ";
    }
}
window.addEventListener("scroll", ChangeScrollY);



const foodbox = document.getElementsByClassName("food-box");
for (let i = 0; i <= foodbox.length; i++) {
    foodbox[i].style;

}
