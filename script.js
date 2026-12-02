const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
      "Ao comparar a trajetória dos dois, o que mais mexe com a sua percepção do esporte?",
    alternativas: [
      {
        texto: "A lenda de Pelé na era pré-digital, que parou guerras, criou o futebol arte e virou um mito quase folclórico.",
        afirmacoes: "você possui uma mente naturalmente observadora e inventiva, capaz de transformar momentos comuns em pontos de partida para novas ideias."
      },
            {
        texto: "A era hiperdocumentada de Cristiano Ronaldo, onde cada gol, treino e estatística pode ser provado e medido em tempo real.I",
        afirmacoes: "você tem um olhar atento e objetivo para o mundo ao seu redor, preferindo focar no momento presente e no que precisa ser feito."
      }
      
    ],
  },

   {
    enunciado:
      "O que representa melhor o topo do futebol para você?",
    alternativas: [
      {
        texto: " O brilho intuitivo de Pelé, onde o improviso e a genialidade pareciam mágica em estado puro.",
        afirmacoes: "Diante de desafios, seu instinto é explorar caminhos originais e pensar fora da caixa para encontrar soluções."
      },
            {
        texto: "a engenharia humana de CR7, onde a repetição exaustiva, o atleta perfeito e o profissionalismo moldaram o sucesso.",
        afirmacoes: "Quando precisa resolver um problema, você confia na experiência e busca métodos testados e eficientes para agir."
      }
      
    ],
  },

   {
    enunciado:
      "Qual narrativa de superação você acha mais impactante",
    alternativas: [
      {
        texto: " Um garoto negro e humilde nos anos 50 que superou barreiras sociais para se tornar o rei ",
        afirmacoes: "Suas referências se alimentam do abstrato e do extraordinário, o que amplia sua capacidade de visualizar diferentes cenários."
      },
            {
        texto: "Um jovem com problemas de saúde na infância que superou a concorrência na era mais competitiva da história para ser o maior artilheiro.",
        afirmacoes: "Você valoriza a autenticidade e os fatos concretos, buscando inspiração em histórias e situações tangíveis."
      }
      
    ],
  },

  {
    enunciado:
      "Ao analisar a decisão de jogos lendários, qual elemento sobressai",
    alternativas: [
      {
        texto: "A aura e a presença de Pelé, que intimidavam adversários antes mesmo de a bola rolar.",
        afirmacoes: "Ao avaliar oportunidades, você enxerga além do óbvio, focando no potencial de crescimento e nas possibilidades futuras."
      },
     {
        afirmacoes: "Na hora de analisar uma ideia, seu ponto forte é avaliar a viabilidade prática, garantindo que tudo tenha base sólida para acontecer."
      }
      
    ],
  },

    {
    enunciado:
      "Para você, qual o maior legado da discussão pelé vs Cristiano Ronaldo?",
    alternativas: [
      {
        texto: "Alimentar o imaginário do futebol: a poesia do passado contra o espetáculo do presente.",

        afirmacoes: "Para manter sua energia criativa em alta, você prefere rotinas dinâmicas que permitam adaptações e espontaneidade."
      },
            {
        texto: "Definir critérios objetivos: o que vale mais são as taças da Seleção Pelé ou o domínio",
        afirmacoes: "Para entregar seus melhores resultados, você aposta na organização, na consistência e em um planejamento bem definido"
      }
      
    ],
  },

];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;
    botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  const afirmacoes = opcaoSelecionada.afirmacoes;
  historiaFinal += afirmacoes + " ";
  atual++;
  mostraPergunta();
}

mostraPergunta();