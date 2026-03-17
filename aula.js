const prompt = require("prompt-sync")();

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// let precoEtanol = prompt('Digite o valor do Litro do Etanol: ')
// let precoGasolina = prompt('Digite o valor do Litro do Gasolina: ')
// let tipoCombustivel = prompt('Digite o Combustível presente em seu carro (digite apenas "Etanol" ou "Gasolina"): ')

// let distanciaEtanol = prompt('Digite a distância que seu carro percorre com 1 Litro de Etanol: ')
// let distanciaGasolina = prompt('Digite a distância que seu carro percorre com 1 Litro de Gasolina: ')
// let distancia = prompt('Digite em Km a distância da viagem: ')

// let percursoGasolina = precoGasolina * (distancia / distanciaGasolina)
// let percursoEtanol = precoEtanol * (distancia / distanciaEtanol)

// if(isNaN(precoEtanol)){
//     console.log('Vai brincar com outro')
// } else if(isNaN(precoGasolina)){
//     console.log('Vai brincar com outro')
// } else if(isNaN(distanciaEtanol)){
//     console.log('Vai brincar com outro')
// } else if(isNaN(distanciaGasolina)){
//     console.log('Vai brincar com outro')
// } else if(isNaN(distancia)){
//     console.log('Vai brincar com outro')
// } else
// {
//     console.log(`\nO valor total do percurso com Gasolina seria = R$${percursoGasolina}`)
//     console.log(`O valor total do percurso com Etanol seria = R$${percursoEtanol}\n`)
//     if (tipoCombustivel === "Gasolina"){
//         console.log('Seria recomendado continuar com Gasolina\n')
//     } else {
//         console.log('Seria recomendado continuar com Etanol\n')
//     }
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    1) Faça um algorítimo que dado as 3 notas tiradas por um aluno em um semestre da faculdade calcule e imprima a sua média e a sua classificação conforme a tabela abaixo.

    Média = (nota 1 + nota 2 + nota 3) / 3;

    Classificação:
    - Média menor que 5, reprovação;
    - Média entre 5 e 7, recuperação;
    - Média acima de 7, passou de semestre;
*/

// let nota1 = Number(prompt('Digite sua primeira nota: '))
// let nota2 = Number(prompt('Digite sua segunda nota: '))
// let nota3 = Number(prompt('Digite sua terceira nota: '))

// if(isNaN(nota1)){
//     console.log('`. _ .´')
// } else if(isNaN(nota2)){
//     console.log('`. _ .´')
// } else if(isNaN(nota3)){
//     console.log('`. _ .´')
// } else
// {
//     let media = (nota1 + nota2 + nota3) / 3

//     if(media < 5){
//         console.log(`Reprovado com a nota ${media}`)
//     } else if(media < 7){
//         console.log(`Recuperação com a nota ${media}`)
//     } else {
//         console.log(`Passou com a nota ${media}`)
//     }
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    2) O IMC – Indice de Massa Corporal é um critério da Organização Mundial de Saúde para dar uma indicação sobre a condição de peso de uma pessoa adulta.

    Formula do IMC:
    IMC = peso / (altura * altura)

    Elabore um algoritmo que dado o peso e a altura de um adulto mostre sua condição de acordo com a tabela abaixo.

    IMC em adultos Condição:
    - Abaixo de 18.5 Abaixo do peso;
    - Entre 18.5 e 25 Peso normal;
    - Entre 25 e 30 Acima do peso;
    - Entre 30 e 40 Obeso;
    - Acima de 40 Obsesidade Grave;
*/

// let peso = prompt('Digite seu peso')
// let altura = prompt('Digite sua altura')

// const IMC = peso / (altura * altura)

// if(IMC < 18.5){
//     console.log(`Seu IMC é ${IMC}. Você está abaixo do peso`)
// } else if(IMC < 25){
//     console.log(`Seu IMC é ${IMC}. Você está normal`)
// } else if(IMC < 30){
//     console.log(`Seu IMC é ${IMC}. Você está acima do peso`)
// } else if(IMC < 40){
//     console.log(`Seu IMC é ${IMC}. Você está obeso`)
// } else {
//     console.log(`Seu IMC é ${IMC}. Você está com obesidade grave`)
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    3) Elabore um algoritmo que calcule o que deve ser pago por um produto, considerando o preço normal de etiqueta e a escolha da condição de pagamento.
    Utilize os códigos da tabela a seguir para ler qual a condição de pagamento escolhida e efetuar o cálculo adequado.

    Código Condição de pagamento:
    - À vista Débito, recebe 10% de desconto;
    - À vista no Dinheiro ou PIX, recebe 15% de desconto;
    - Em duas vezes, preço normal de etiqueta sem juros;
    - Acima de duas vezes, preço normal de etiqueta mais juros de 10%;
*/

let valorprduto = Number(prompt('Digite o valor do produto sem o "R$": '));

let resposta = prompt(
  'Crédito (Digite "c"), Débito (Digite "d") ou PIX (Digite "p"): '
);

if (resposta == "c" || resposta == "d") {
  let parcela = prompt('Deseja parcelar (Digite "s" para sim ou "n" para não)? ');
  if (parcela == "n") {
    console.log(`O valor terá 10% de desconto, sendo esse valor = ${valorprduto * 0.9}`);
  } else if (parcela == "s") {
    let parcelar = Number(prompt("Digite quantas vezes deseja parcelar: "));
    if (parcelar === 2) {
      console.log(`O valor de cada parcela será = 2 X ${valorprduto / 2}`);
    } else if (parcela > 2) {
      console.log(`O valor irá receber um aumento de 10% pela quantidade de parcelas exeder 2, o total será = ${parcelar} X ${(valorprduto * 0.9) / parcelar}`);
    } else {
      console.log("`. _ .´");
    }
  } else {
    console.log("`. _ .´");
  }
} else if (resposta == "p") {
  console.log(`O valor terá 15% de desconto, sendo esse valor = ${valorprduto * 0.85}`);
} else {
  console.log("`. _ .´");
}
