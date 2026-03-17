// Dark Mode Toggle
let toggle = document.getElementById("darkModeToggle");

toggle.onclick = () => {
    document.body.classList.toggle("dark");
};

// Scroll Top Button
let topBtn = document.getElementById("topBtn");

window.onscroll = () => {
    if (document.documentElement.scrollTop > 100) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};