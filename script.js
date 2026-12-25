const navtoggle = document.getElementById('navtoggle');
const navLinks = document.getElementById('navLinks');

if (navtoggle && navLinks) {
    navtoggle.addEventListener('click', function () {
        navLinks.classList.toggle('open');
    });
}