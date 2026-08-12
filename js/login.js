const btnPerfil = document.getElementById("btnPerfil");
const perfilCard = document.querySelector(".perfil-card");
const fecharPerfil = document.getElementById("fecharPerfil");

btnPerfil.addEventListener("click", function () {
    perfilCard.classList.add("ativo");
});

fecharPerfil.addEventListener("click", function () {
    perfilCard.classList.remove("ativo");
});