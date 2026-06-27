const form = document.querySelector("form")

form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Leitura do que é digitado no input de quantidade
    const qtd = document.getElementById("quantidade").value
    const qtd_format = Number(qtd)
    const min = Number(document.getElementById("minimo").value)
    const max = Number(document.getElementById("maximo").value)
    const naoRepetir = document.getElementById("naoRepetir").checked

    if(!Number.isInteger(qtd_format)){
        alert("Numero invalido")

        return;
    }

    if(qtd_format < 1){
        alert("Quantidade deve ser no mínimo 1")
        return;
    }

    if(max <= min){
        alert ("O número máximo deve ser mairo que o número mínimo")
        return;
    }

    if (naoRepetir && qtd_format > (max - min + 1)) {
        alert("Não há números suficientes no intervalo");
        return;
    }

    const numeros = [];
    if(naoRepetir){
        while(numeros.length < qtd_format){
            const sorteado = Math.floor(Math.random() * (max - min +1)) + min
            if(!numeros.includes(sorteado)){
                numeros.push(sorteado);
            }
        }
    }else{
        for(let i = 0; i < qtd_format; i++){
             const sorteado = Math.floor(Math.random() * (max - min +1)) + min
            numeros.push(sorteado);
    }}


  // EXIBIR
    const result = document.getElementById("resultado");
    result.innerHTML = "";   // limpa o anterior

    numeros.forEach((numero) => {
        const exibe = document.createElement("span");
        exibe.classList.add("num");
        exibe.textContent = numero;
        result.appendChild(exibe);
    });

    document.getElementById("areaResultado").style.display = "block";   // revela

    form.reset()// Reseta o form após aparee
});
    