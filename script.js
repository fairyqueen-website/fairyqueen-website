// Fairy Queen Professional Salon

document.addEventListener("DOMContentLoaded", function () {
    console.log("Fairy Queen website loaded successfully!");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {
        button.addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.05)";
        });

        button.addEventListener("mouseleave", function () {
            this.style.transform = "scale(1)";
        });
    });
});
