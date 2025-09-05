document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById("Meuform");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Sua Dúvida foi enviada ao nosso suporte!");
    });
});