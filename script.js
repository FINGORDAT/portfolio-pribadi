// FORM CONTACT
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Terima kasih! Pesan kamu berhasil dikirim.");

            contactForm.reset();
        });
    }

});
