const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");
const botao1 = document.getElementById("botao1");
const botao2 = document.getElementById("botao2");
const botao3 = document.getElementById("botao3");

if (card1 && botao1 && botao2 && botao3) {
    botao1.addEventListener("click", (e) => {
        e.preventDefault();
        card1.style.display = "flex";
        card2.style.display = "none";
        card3.style.display = "none";
        botao1.style.backgroundColor = "var(--color2)";
        botao2.style.backgroundColor = "transparent";
        botao3.style.backgroundColor = "transparent";
    });

    botao2.addEventListener("click", (e) => {
        e.preventDefault();
        card1.style.display = "none";
        card2.style.display = "flex";
        card3.style.display = "none";
        botao1.style.backgroundColor = "transparent";
        botao2.style.backgroundColor = "var(--color2)";
        botao3.style.backgroundColor = "transparent";
    });

    botao3.addEventListener("click", (e) => {
        e.preventDefault();
        card1.style.display = "none";
        card2.style.display = "none";
        card3.style.display = "flex";
        botao1.style.backgroundColor = "transparent";
        botao2.style.backgroundColor = "transparent";
        botao3.style.backgroundColor = "var(--color2)";
    });
}

const formContato = document.getElementById("formContato");
if (formContato) {
    formContato.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("name").value.trim();
        const tel = document.getElementById("phone").value.trim();
        const msg = document.getElementById("message").value.trim();
        const feedback = document.getElementById("contatoFeedback");

        let erro = "";
        if (nome.length < 3) erro = "Informe seu nome completo.";
        else if (tel.length < 9) erro = "Informe um telefone válido.";
        else if (msg.length < 5) erro = "Escreva uma mensagem com pelo menos 5 caracteres.";

        if (erro) {
            feedback.textContent = erro;
            feedback.style.color = "#b00020";
        } else {
            feedback.textContent = "Mensagem enviada com sucesso! Entraremos em contato.";
            feedback.style.color = "green";
            formContato.reset();
        }
    });
}

const formAdocao = document.getElementById("formAdocao");
if (formAdocao) {
    formAdocao.addEventListener("submit", (e) => {
        e.preventDefault();
        const nome = document.getElementById("adocaoNome").value.trim();
        const email = document.getElementById("adocaoEmail").value.trim();
        const msg = document.getElementById("adocaoMsg").value.trim();
        const feedback = document.getElementById("adocaoFeedback");

        let erro = "";
        if (nome.length < 3) erro = "Informe seu nome completo.";
        else if (email.length < 3) erro = "Informe um e-mail válido.";
        else if (msg.length < 5) erro = "Escreva uma mensagem.";

        if (erro) {
            feedback.textContent = erro;
            feedback.style.color = "#b00020";
        } else {
            feedback.textContent = "Ficha enviada! Obrigado pelo interesse.";
            feedback.style.color = "green";
            formAdocao.reset();
        }
    });
}