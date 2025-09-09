const navbar = document.getElementById("navbar")

let prevScroll = window.scrollY

window.addEventListener("scroll", () => {
    currentScroll = window.scrollY

    if (currentScroll > prevScroll && currentScroll > 50){
        navbar.classList.add("hidden")
    } else if(currentScroll < prevScroll){
        navbar.classList.remove("hidden")
    }
    prevScroll = currentScroll
})