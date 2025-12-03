function calcularImc(){
    //entrada de dados
    let valorPeso = parseFloat(document.getElementById("peso").value);
    let valorAltura = parseFloat(document.getElementById("altura").value);
    //processamento
    //IMC
    let imc = valorPeso/(valorAltura*valorAltura);
    // Classificação
    let classif = "";

        if (imc < 18.5) {
            classif = "Abaixo do peso";
        } 
        else if (imc < 24.9) {
            classif = "Peso normal";
        } 
        else if (imc < 29.9) {
            classif = "Sobrepeso";
        } 
    //Saída
    document.getElementById("resultadoIMC").textContent = "Seu IMC é: " + imc;
    document.getElementById("classificacao").textContent = "Classificação: " + classif;
}