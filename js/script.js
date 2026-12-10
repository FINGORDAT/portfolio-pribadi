// FORM CONTACT
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function () {
        const button = contactForm.querySelector("button[type='submit']");

        button.disabled = true;
        button.innerHTML = "Mengirim...";
    });
}
});
