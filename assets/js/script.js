const slides = document.querySelectorAll(".hero-slide");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 6000);

// Nama tamu dari URL
const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

if (guest) {
    document.getElementById("guestName").textContent = decodeURIComponent(guest);
}

// Musik
const music = document.getElementById("bgMusic");

// Tombol buka undangan
document.getElementById("openInvitation").addEventListener("click", () => {

    music.play();

    const hero = document.getElementById("hero");
    const main = document.getElementById("mainContent");

    hero.style.transition = "opacity 1s ease";
    hero.style.opacity = "0";

    setTimeout(() => {
        hero.style.display = "none";

main.classList.remove("hidden");

document.getElementById("opening").scrollIntoView({
    behavior: "smooth"
});
    }, 1000);

});