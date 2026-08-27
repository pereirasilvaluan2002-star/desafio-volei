let pontos = 0;
let placarTimeA = 0;
let placarTimeB = 0;
let bolaEmJogo = true;
let bolaLevantada = false;

function atualizarPlacar() {
    document.getElementById("placar-time-a").textContent = placarTimeA;
    document.getElementById("placar-time-b").textContent = placarTimeB;
    document.getElementById("placar").textContent = `${placarTimeA} × ${placarTimeB}`;
}

function nomeTime(id, nomePadrao) {
    return document.getElementById(id).value.trim() || nomePadrao;
}

function narrar(mensagem, detalhe) {
    document.getElementById("resultado").innerHTML = mensagem;
    document.getElementById("detalhe-resultado").textContent = detalhe;
}

function animarBola(movimento) {
    const bola = document.getElementById("bola");
    bola.className = "bola";
    void bola.offsetWidth;
    bola.classList.add(`bola-${movimento}`);
}

function aconteceuErro(chance = 0.2) {
    return Math.random() < chance;
}

function registrarErroDoJogador(mensagem, detalhe) {
    placarTimeB++;
    atualizarPlacar();
    narrar(`❌ ${mensagem}`, `${detalhe} Ponto para ${nomeTime("nome-time-b", "o time adversário")} · Placar: ${placarTimeA} × ${placarTimeB}.`);
    verificarFimDoSet();
}

function verificarFimDoSet() {
    if (placarTimeB >= 5) {
        bolaEmJogo = false;
        document.getElementById("status-partida").textContent = "Set encerrado";
        narrar(`🤖 <b>${nomeTime("nome-time-b", "Time adversário")}</b> venceu o set!`, `A CPU aproveitou os erros da partida. Placar final: ${placarTimeA} × ${placarTimeB}.`);
    }
}

function registrarErroDaCpu(mensagem, detalhe) {
    placarTimeA++;
    atualizarPlacar();
    registrarPonto();
    if (bolaEmJogo) {
        narrar(`✅ ${mensagem}`, `${detalhe} Ponto para ${nomeTime("nome-time-a", "sua equipe")} · Placar: ${placarTimeA} × ${placarTimeB}.`);
    }
}

function mostrarJogadaCpu(titulo, detalhe, posicao) {
    document.getElementById("cpu-jogada").textContent = titulo;
    document.getElementById("cpu-detalhe").textContent = detalhe;
    document.querySelectorAll(".posicao").forEach((elemento) => elemento.classList.remove("cpu-destaque"));
    const elemento = document.querySelector(`.cpu-${posicao}`);
    if (elemento) {
        elemento.classList.add("cpu-destaque");
    }
}

function fazerRodizio(mensagem) {
    const posicoes = ["pos1", "pos2", "pos3", "pos4", "pos5", "pos6"];
    const nomes = Object.fromEntries(posicoes.map((posicao) => [posicao, document.getElementById(posicao).value]));
    const movimento = { pos1: "pos2", pos6: "pos1", pos5: "pos6", pos4: "pos5", pos3: "pos4", pos2: "pos3" };

    Object.entries(movimento).forEach(([destino, origem]) => {
        document.getElementById(destino).value = nomes[origem];
    });

    bolaLevantada = false;
    if (mensagem) {
        narrar(mensagem, `Rotação no sentido horário: ${nomes.pos2} assume o saque na posição 1, enquanto os demais jogadores avançam uma posição.`);
    }
}

function sacar() {
    if (!bolaEmJogo) return;
    bolaLevantada = false;
    animarBola("saque-jogador");
    const sacador = document.getElementById("pos1").value || "Jogador da posição 1";
    if (aconteceuErro()) {
        registrarErroDoJogador(`${sacador} errou o saque!`, "A bola saiu pela linha de fundo e o saque não entrou em jogo.");
        return;
    }
    narrar(`🏐 <b>${sacador}</b> executou o saque!`, "Posição 1: a bola atravessa a rede e a equipe adversária precisa receber. Prepare a defesa para iniciar a construção da jogada.");
}

function defender() {
    if (!bolaEmJogo) return;
    const defensor = document.getElementById("pos5").value || "Defensor da posição 5";
    animarBola("defesa-jogador");
    if (aconteceuErro()) {
        registrarErroDoJogador(`${defensor} não conseguiu defender!`, "A manchete saiu descontrolada e a bola caiu antes de chegar ao levantador.");
        return;
    }
    narrar(`👏 <b>${defensor}</b> usou a manchete!`, "Técnica de defesa: os antebraços amorteceram a bola e direcionaram a recepção para o centro da quadra.");
}

function levantar() {
    if (!bolaEmJogo) return;
    bolaLevantada = true;
    animarBola("levantamento");
    const levantador = document.getElementById("pos3").value || "Jogador da posição 3";
    if (aconteceuErro()) {
        bolaLevantada = false;
        registrarErroDoJogador(`${levantador} errou o levantamento!`, "A bola ficou curta e não encontrou o atacante para a finalização.");
        return;
    }
    narrar(`🎯 <b>${levantador}</b> levantou a bola com precisão!`, "Posição 3: a bola foi colocada na altura ideal para o atacante. Escolha Ataque para finalizar a combinação e buscar o ponto.");
}

function atacar() {
    if (!bolaEmJogo) return;
    if (!bolaLevantada) {
        narrar("⚠️ <b>Ataque não permitido!</b>", "A sequência está incompleta: primeiro faça a recepção e depois use Levantamento para liberar a finalização.");
        return;
    }

    bolaLevantada = false;
    animarBola("ataque-jogador");
    const atacante = document.getElementById("pos4").value || "Atacante da posição 4";
    if (aconteceuErro()) {
        registrarErroDoJogador(`${atacante} errou a cortada!`, "O ataque bateu na rede ou saiu pela linha lateral.");
        return;
    }
    pontos++;
    placarTimeA++;
    atualizarPlacar();
    registrarPonto();
}

function bloquear() {
    if (!bolaEmJogo) return;
    const bloqueador = document.getElementById("pos2").value || "Bloqueador da posição 2";
    animarBola("bloqueio");
    if (aconteceuErro()) {
        registrarErroDoJogador(`${bloqueador} chegou atrasado ao bloqueio!`, "A equipe não fechou o espaço na rede e a bola passou livre.");
        return;
    }
    narrar(`🛡️ <b>${bloqueador}</b> subiu para o bloqueio!`, "Posição 2: as mãos fecharam o ângulo de ataque junto à rede e reduziram o espaço para a finalização adversária.");
}

function jogadaCpu() {
    if (!bolaEmJogo) return;

    const jogadas = [
        ["🏐 CPU: saque por baixo", "Técnica de saque: a CPU colocou a bola em jogo com segurança. Organize sua recepção usando a manchete.", "pos1"],
        ["🛡️ CPU: bloqueio simples", "Técnica de defesa: a CPU fechou a rede com um bloqueio simples. Use saque, defesa e levantamento para construir uma nova chance.", "pos2"],
        ["⚡ CPU: cortada", "Técnica de ataque: o adversário bateu forte pela lateral e encontrou espaço para marcar o ponto.", "pos4"],
        ["👏 CPU: manchete", "Técnica de defesa: a CPU usou os antebraços para defender sua tentativa. A bola voltou para o rally; faça um novo levantamento.", "pos5"]
    ];
    const [mensagem, detalhe, posicao] = jogadas[Math.floor(Math.random() * jogadas.length)];
    const marcouPonto = mensagem.startsWith("⚡");

    mostrarJogadaCpu(mensagem, detalhe, posicao);
    animarBola(posicao === "pos4" ? "ataque-cpu" : posicao === "pos5" ? "defesa-cpu" : "cpu-reacao");

    if (aconteceuErro()) {
        registrarErroDaCpu("A CPU cometeu um erro!", "A jogada adversária falhou e a bola caiu fora da quadra.");
        return;
    }

    if (!marcouPonto) {
        narrar(mensagem, detalhe);
        return;
    }

    placarTimeB++;
    atualizarPlacar();
    if (placarTimeB >= 5) {
        bolaEmJogo = false;
        document.getElementById("status-partida").textContent = "Set encerrado";
        narrar(`🤖 <b>${nomeTime("nome-time-b", "Time adversário")}</b> venceu o set!`, `Placar final: ${placarTimeA} × ${placarTimeB}. Recarregue a página para tentar novamente.`);
        return;
    }

    narrar(mensagem, `${detalhe} Placar atualizado: ${placarTimeA} × ${placarTimeB}.`);
}

function registrarPonto() {
    fazerRodizio();
    if (placarTimeA >= 5) {
        bolaEmJogo = false;
        document.getElementById("status-partida").textContent = "Set encerrado";
        const atacante = document.getElementById("pos4").value || "Atacante da posição 4";
        narrar(`🏆 <b>${nomeTime("nome-time-a", "Minha equipe")}</b> venceu o set!`, `${atacante} fechou a partida com um ataque decisivo. Vitória por ${placarTimeA} × ${placarTimeB}. Recarregue a página para uma nova partida.`);
        return;
    }

    const atacante = document.getElementById("pos4").value || "Atacante da posição 4";
    const sacador = document.getElementById("pos1").value;
    narrar(`🔥 <b>${atacante}</b> marcou com uma cortada!`, `Técnica de ataque: a batida forte caiu no chão e garantiu o ponto. Placar: ${placarTimeA} × ${placarTimeB}. Após o rodízio, o próximo saque será de ${sacador}.`);
}

atualizarPlacar();