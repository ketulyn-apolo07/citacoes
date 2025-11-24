const quotes = [
    {
        quote: "A vida é o que acontece enquanto você está ocupado fazendo outros planos.",
        author: "John Lennon"
    },
    {
        quote: "O único modo de fazer um ótimo trabalho é amar o que você faz.",
        author: "Steve Jobs"
    },
    {
        quote: "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
        author: "Robert Collier"
    },
    {
        quote: "A excelência nasce do hábito: faça hoje o que o seu futuro agradecerá.",
        author: "Aristóteles"
    },
    {
        quote: "O caminho para a sabedoria começa com a coragem de admitir que ainda há o que aprender.",
        author: "Sócrates"
    },
    {
        quote: "Mesmo quando a alma pesa, ainda existe um passo possível. E às vezes é o passo que muda tudo.",
        author: "Osamu Dazai"
    },
    {
        quote: "Seja como Odisseu: persista. O caminho pode ser longo, mas o retorno será grandioso.",
        author: "inspirado na mitologia grega"

    },
    {
        quote: "Tal como os filósofos gregos, questione, aprenda e evolua todos os dias.",
        author: "inspirado na mitologia grega"

    },
    
];

// Seleciona os elementos no HTML
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const newQuoteBtn = document.getElementById('new-quote-btn');

// Função para gerar uma citação aleatória
function generateQuote() {
    // Gera um índice aleatório baseado no tamanho do array de citações
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];

    // Atualiza o texto e o autor no HTML
    quoteText.textContent = `"${randomQuote.quote}"`;
    quoteAuthor.textContent = `- ${randomQuote.author}`;
}

// Adiciona um "ouvinte de evento" (event listener) ao botão
newQuoteBtn.addEventListener('click', generateQuote);

// Gera uma citação inicial ao carregar a página
generateQuote();