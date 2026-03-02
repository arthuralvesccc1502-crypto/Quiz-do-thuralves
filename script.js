const perguntas = [
    { pergunta: "Qual saga eu prefiro?", desc: "Escolha minha saga favorita", op1: "Harry Potter", img1: "img/harry_potter.jpg", op2: "UCM", img2: "img/saga_ucm.jpg", resposta: 2 },
    { pergunta: "Qual é a minha cor preferida?", desc: "Escolha minha cor favorita", op1: "Vermelho", img1: "img/vermelho.jpg", op2: "Azul", img2: "img/Azul.jpg", resposta: 1 },
    { pergunta: "Que tipo de comida eu prefiro?", desc: "Escolha meu sabor favorito", op1: "Salgado", img1: "img/Salgado.jpg", op2: "Doce", img2: "img/Doce.jpg", resposta: 1 },
    { pergunta: "Quantos filhos eu quero ter?", desc: "Escolha quantos filhos eu quero", op1: "2", img1: "img/2.jpg", op2: "3", img2: "img/3.jpg", resposta: 1 },
    { pergunta: "Qual cantor eu prefiro?", desc: "Escolha um cantor", op1: "Caetano Veloso", img1: "img/caetano.jpg", op2: "Arlindo Cruz", img2: "img/arlindo.jpg", resposta: 1 },
    { pergunta: "Meu jogador favorito do Flamengo é:", desc: "Escolha meu jogador favorito", op1: "Arrascaeta", img1: "img/arrascaeta.jpg", op2: "Gabigol", img2: "img/gabigol.jpg", resposta: 2 },
    { pergunta: "Meu jogador favorito de basquete é:", desc: "Escolha meu jogador favorito", op1: "Giannis", img1: "img/giannis.jpg", op2: "Curry", img2: "img/curry.jpg", resposta: 1 },
    { pergunta: "Qual jogo eu prefiro jogar?", desc: "Escolha meu jogo favorito", op1: "FIFA", img1: "img/fifa.jpg", op2: "GTA 5", img2: "img/gta.jpg", resposta: 1 },
    { pergunta: "Qual pizza eu prefiro?", desc: "Escolha minha pizza favorita", op1: "Frango com Catupiry", img1: "img/frango_com_catupiry.jpg", op2: "Brocolis com bacon", img2: "img/Brocolis_com_bacon.jpg", resposta: 1 },
    { pergunta: "Qual sobremesa/pizza doce eu prefiro?", desc: "Escolha minha sobremesa favorita", op1: "Banana Nevada", img1: "img/Banana_nevada.jpg", op2: "Nutella com Morango", img2: "img/nutella.jpg", resposta: 1 },
    { pergunta: "Meu super-herói favorito é:", desc: "Escolha meu super-herói favorito", op1: "Homem-Aranha", img1: "img/aranha.jpg", op2: "Iron Man", img2: "img/iron_man.jpg", resposta: 1 },
    { pergunta: "Eu gosto mais de:", desc: "Escolha minha bebida preferida", op1: "Suco", img1: "img/Suco.jpg", op2: "Coca Cola", img2: "img/coca_cola.jpg", resposta: 2 },
    { pergunta: "Qual minha banda favorita?", desc: "Escolha minha banda favorita", op1: "Exaltasamba", img1: "img/exaltasamba.jpg", op2: "Sorriso Maroto", img2: "img/sorriso_maroto.jpg", resposta: 1 },
    { pergunta: "Qual meu cantor favorito?", desc: "Escolha meu cantor favorito", op1: "Yunk Vino", img1: "img/yunk_vino.jpg", op2: "Sza", img2: "img/Sza.jpg", resposta: 1 }
];

let indice = 0;
let pontos = 0;
let resultados = [];

function embaralharOpcoes(p) {
    const indices = [0,1].sort(() => Math.random() - 0.5);
    const opcoes = [
        { texto: p.op1, img: p.img1, original: 1 },
        { texto: p.op2, img: p.img2, original: 2 }
    ];
    const opcao1 = opcoes[indices[0]];
    const opcao2 = opcoes[indices[1]];
    const novaResposta = opcao1.original === p.resposta ? 1 : 2;
    return { opcao1, opcao2, novaResposta };
}

function atualizarPergunta() {
    if(indice >= perguntas.length){
        document.querySelector(".arena").style.display = "none";
        let nome = prompt("Digite seu nome:");
        resultados.push({ nome: nome, acertos: pontos, total: perguntas.length });

        let tabela = "<h2>Resultados:</h2><table><tr><th>Nome</th><th>Acertos</th></tr>";
        resultados.forEach(r => {
            tabela += `<tr><td>${r.nome}</td><td>${r.acertos}/${r.total}</td></tr>`;
        });
        tabela += "</table>";
        document.getElementById("resultado").innerHTML = tabela;
        return;
    }

    let p = perguntas[indice];
    const embaralhado = embaralharOpcoes(p);
    p.opcao1Atual = embaralhado.opcao1;
    p.opcao2Atual = embaralhado.opcao2;
    p.novaResposta = embaralhado.novaResposta;

    document.getElementById("pergunta-num").innerText = `Pergunta ${indice+1}: ${p.pergunta}`;
    document.getElementById("pergunta-desc").innerText = p.desc;
    document.getElementById("opcao1-text").innerText = p.opcao1Atual.texto;
    document.getElementById("opcao2-text").innerText = p.opcao2Atual.texto;
    document.getElementById("opcao1-img").src = p.opcao1Atual.img;
    document.getElementById("opcao2-img").src = p.opcao2Atual.img;
}

function escolher(lado){
    let cardSelecionado = lado === 1 ? document.querySelector(".card.azul") : document.querySelector(".card.vermelho");

    if(lado === perguntas[indice].novaResposta){
        pontos++;
        cardSelecionado.classList.add("acertou");
    } else {
        cardSelecionado.classList.add("errou");
    }

    setTimeout(() => {
        cardSelecionado.classList.remove("acertou");
        cardSelecionado.classList.remove("errou");
        indice++;
        atualizarPergunta();
    }, 600);
}

atualizarPergunta();