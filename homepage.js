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

const contact_us_form = document.getElementById("contact-us-form")
submit_button = document.getElementById("submit-btn")

contact_us_form.addEventListener("submit", (e) => {
    e.preventDefault()
    submit_button.classList.add("success")
    submit_button.innerHTML = "Thank You!"
    submit_button.disabled = true   
})