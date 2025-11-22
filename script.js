let cardConteiner = document.querySelector(".card-container"); /* Jogar conteudo do console na tela */
let inputBusca = document.querySelector("#input-busca");
let dados = [];

async function iniciarBusca() {
   // Se os dados ainda não foram carregados, busca do JSON.
   // Isso evita carregar o arquivo a cada clique.
   if (dados.length === 0) {
      try {
         let resposta = await fetch("data.json");
         dados = await resposta.json();
      } catch (error) {
         console.error("Erro ao carregar os dados:", error);
         cardConteiner.innerHTML = `<p>Desculpe, não foi possível carregar os artigos. Tente novamente mais tarde.</p>`;
         return;
      }
   }

   // Pega o termo da busca, converte para minúsculas e remove espaços extras.
   let termoBusca = inputBusca.value.toLowerCase().trim();

   // Se a busca estiver vazia, não mostra nada.
   if (!termoBusca) {
      renderizarCards([]); // Passa um array vazio para limpar a tela
      return;
   }

   // Filtra os dados com base no termo de busca.
   const resultadosFiltrados = dados.filter(dado => {
      // Verifica se alguma palavra-chave corresponde ao termo de busca.
      const keywordsMatch = dado.keywords.some(keyword => keyword.toLowerCase().includes(termoBusca));
      
      // Verifica se o título ou a descrição correspondem.
      const titleMatch = dado.nome.toLowerCase().includes(termoBusca);
      const descriptionMatch = dado.descricao.toLowerCase().includes(termoBusca);

      return keywordsMatch || titleMatch || descriptionMatch;
   });

   renderizarCards(resultadosFiltrados);
}

function renderizarCards(dados) {
   cardConteiner.innerHTML = ""; // Limpa os resultados anteriores.

   if (dados.length === 0) {
      cardConteiner.innerHTML = `<p class="no-results">Nenhum broto encontrado para sua busca. Tente outra palavra!</p>`;
   } else {
      for (let dado of dados) {
         let article = document.createElement("article");
         article.classList.add("card");
         article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais...</a>
         `;
         cardConteiner.appendChild(article);
      }
   }
}

function limparTela() {
   cardConteiner.innerHTML = ""; // Limpa os cards da tela.
   inputBusca.value = ""; // Limpa o texto do campo de busca.
}