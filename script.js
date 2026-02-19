document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const popup = document.getElementById("successPopup");
    const closeBtn = document.getElementById("closePopup");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            popup.style.display = "flex";
            form.reset();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            popup.style.display = "none";
        });
    }

});
