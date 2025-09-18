const resultsDiv = document.getElementById("results");

async function fetchCharacters() {
    resultsDiv.innerHTML = "<p>Carregando...</p>";

    try {
        const response = await fetch(`../Dados/data.json`);
        const data = await response.json();

        if (data.error) {
            resultsDiv.innerHTML = "<p>Erro ao buscar dados...</p>";
            return;
        }

        resultsDiv.innerHTML = "";

        data.forEach(fruits => {

            const card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `
        <img class="img" src="${fruits.imagem}" alt="${fruits.id}">
        <h3>${fruits.descricao}</h3>
        <p><strong>Status:</strong> ${fruits.preco}</p>
      `;

            resultsDiv.appendChild(card);

        });

    } catch (error) {

        resultsDiv.innerHTML = "<p>Erro ao buscar personagens!</p>";

    }
}


fetchCharacters();