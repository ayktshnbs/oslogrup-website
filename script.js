document.addEventListener("DOMContentLoaded", () => {
    const btns = document.querySelectorAll(".btn");
    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Yönlendiriliyorsunuz!");
        });
    });

    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Mesajınız gönderildi! Teşekkürler.");
            form.reset();
        });
    }
});


