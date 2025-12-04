const dataInicialStr = prompt(
    "Digite a data INICIAL no formato AAAA-MM-DD(ex 2025-11-29):"
);

const dataFimStr = prompt(
    "Digite a data FINAL no formato AAAA-MM-DD(ex: 2025-11-29):"
);

const dataInicio = new Date(dataInicialStr);
const dataFim = new Date(dataFimStr);

if (dataInicio === null || dataFim === null) {
    alert("ERRO! Operação cancelada.");
}

if (dataInicio > dataFim) {
    alert("ERRO! Data INICIAL maior que a FINAL.");
} else {
    const millisecondsPorDia = 1000 * 60 * 60 * 24;
    const diferencaEmMilissegundos = dataFim.getTime() - dataInicio.getTime();
    const diferencaEmDias = Math.ceil(diferencaEmMilissegundos / millisecondsPorDia);

    alert(`A diferença entre as datas é de ${diferencaEmDias} dias.`);
}