const visor = document.getElementById("visor")
const botoes = document.querySelectorAll(".botoes")
const operadores = document.querySelectorAll(".operador")
const excluir = document.querySelector("#excluir")
const resultado = document.getElementById("resultado")
let valorAtual = ""
let valorAnterior = ""
let operador = ""

function calcular() {
    if(valorAtual === "" || valorAnterior === "") {
        console.log("[erro]")
        alert("[erro]")
        return
    } else {
        let res = ""
        switch (operador) {
            case "+":
                res = Number(valorAnterior) + Number(valorAtual)
                break
            case "-":
                res = Number(valorAnterior) - Number(valorAtual)
                break
            case "*":
                res = Number(valorAnterior) * Number(valorAtual)
                break
            case "%":
                res = Number(valorAnterior) % Number(valorAtual)
                break
            case "/":
                res = Number(valorAnterior) / Number(valorAtual)
                break
         }
         console.log(res)
         visor.value = res
         valorAnterior = ""
         valorAtual = res
         operador = ""
    }
}

function limparVisor() {
    visor.value = ""
    valorAtual = ""
    valorAnterior = ""
    operador = ""
}

operadores.forEach((opr) => {
    opr.addEventListener("click", () => {
        console.log(opr.textContent)
        if (valorAtual === "") {
            alert("[erro] informe algum valor")
            return   
        }
        if (operador !== "") {
            alert("você já informou um operador")
            return
        }

        visor.value += opr.textContent
        operador = opr.textContent

        valorAnterior = Number(valorAtual)
        valorAtual = ""
    })
})
botoes.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log(btn.textContent)
        visor.value += btn.textContent
        valorAtual += btn.textContent
    })
})