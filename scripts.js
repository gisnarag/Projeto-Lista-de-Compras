
const ul = document.querySelector("ul"); // capturei a ul
const input = document.querySelector("#name");
const button = document.querySelector ("#btn");

const liAnteiores = document.querySelectorAll(".delete-icon"); //a classe dos botões anteriores
console.log(liAnteiores)
liAnteiores.forEach((button) => { //forEach garante que cada botão do arraytenha seu próprio listener
  button.addEventListener("click", (event) => {
    event.currentTarget.parentElement.remove(); //event.currentTarget → sempre o botão que recebeu o evento, não importa se você clicou na imagem dentro dele. parentElement → sobe para a li. -> .remove() → remove a li da ul.
  });
});

button.addEventListener("click", (event) => {
  event.preventDefault();
  if (input.value !== "") {  //operador de comparação: estritamente diferente
    const li = document.createElement("Li"); //ao clicar no botão cria a li
    li.classList.add("food-option"); 

    const checkbox = document.createElement ("input"); //cria  input
    checkbox.type = "checkbox"; //defini o eu input do tipo checkbox

    const label = document.createElement ("label"); //cria o label
    label.textContent = input.value;

    const newButton = document.createElement("button");
    newButton.type = "button";
    newButton.classList.add("delete-icon");

    const img = document.createElement("img");
    img.src = "./assets/icon-delete.png"; //caminho da imagem, se não colocar, a imagem não vai aparecer 
    img.alt = "Icon delete";  //texto alternativo

    newButton.append(img); 

    newButton.addEventListener("click", (event) => {
    event.currentTarget.parentElement.remove(); // remove a li pai do botão
    });
    
    li.append(checkbox, label, newButton); //prestar atenção na ordem ao apendar pois define a posição de como a nova li com o label e checkbox vai aparecer na minha ul.
    ul.append(li);

    input.value = ""; // limpa o valor do input como vazio coloca o valor do input como vazio logo após eu adicionar o item na ul

  } else {
    alert ("Nada por aqui… Digite um item.");
  }
})

/*
1- Eu quero capturar o minha ul
2- Quando eu escrever no input, e clicar no botão do meu input, quero adicionar uma nova li na minha ul 

3- Eu preciso colocar o texto dentro de um label junto com um checkbox 

estrutura de como quero executar a função: 

ao clicar no botão:
  impede envio do form
  se input não estiver vazio:
    cria li
    cria input checkbox
    cria label
    label.textContent = input.value
    li.append(checkbox, label)
    ul.append(li)
    limpa input
  senão:
    mostra alerta
/*

quero colocar isso dentro de uma li que tenha um checkbox + label
<li>
  <input type="checkbox">
  <label>Arroz</label>
</li>

Criar a <li> → é a caixinha que vai conter tudo.
Criar o <input type="checkbox"> → é o quadradinho para marcar.
Criar o <label> → onde vai o texto.
Colocar o input.value no label → isso faz o texto do usuário aparecer ali.
Anexar tudo na ordem → colocar o input e o label dentro da li, e depois a li dentro da ul.

criar li, depois input, depois label.
no label.textContent = input.value.
juntar na ordem: li.append(input, label).
por fim, ul.append(li).
*/








/*

capturar o o input
Criar um função que valida se o input esta vazio ou se tem valor.
Se tiver valor, vou criar uma li, com um input checkbox, label com valor do input e imagem, com as devidas classe
*/

/*

1- Quando eu digitar no input e clicar no botão eu vou chamar uma função de condição

2- Clicar no botão ou enter (evento: onclick)
3- adicionei uma nova li 
4 - dentro da li o valor que eu coloquei no input
5- quando eu adcionar o nome pao eu quero que apareça um alert com o valor que eu digitei que foi adicionado com o nome
*/

/*
Capturar a remoção na lixeira 

1- criar um botão dinâmico e colocar a imagem da lixeira dentro
2- O evento de quando eu clicar na lixeira, remover a li da lista 
*/
