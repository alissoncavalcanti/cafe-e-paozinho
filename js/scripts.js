const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");
const botao1 = document.getElementById("botao1");
const botao2 = document.getElementById("botao2");
const botao3 = document.getElementById("botao3");

botao1.addEventListener("click", (e) => {
    e.preventDefault();
    card1.style.display = "flex";
    card2.style.display = "none";
    card3.style.display = "none";
    botao1.style.backgroundColor = "var(--color2)"
    botao2.style.backgroundColor = "transparent";
    botao3.style.backgroundColor = "transparent";
});

botao2.addEventListener("click", (e) => {
    e.preventDefault();
    card1.style.display = "none";
    card2.style.display = "flex";
    card3.style.display = "none";
    botao1.style.backgroundColor = "transparent"
    botao2.style.backgroundColor = "var(--color2)";
    botao3.style.backgroundColor = "transparent";
});

botao3.addEventListener("click", (e) => {
    e.preventDefault();
    card1.style.display = "none";
    card2.style.display = "none";
    card3.style.display = "flex";
    botao1.style.backgroundColor = "transparent"
    botao2.style.backgroundColor = "transparent";
    botao3.style.backgroundColor = "var(--color2)";
});