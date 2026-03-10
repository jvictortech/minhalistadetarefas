let contator = 0
let input = document.getElementById('inputTarefa');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaLista')

function addTarefa(){
   let valorInput = input.value;

   if((valorInput !== "") && (valorInput !== null) && (valorInput !== undefined)){

    ++contator;

    let novoItem = `<div id="${contator}"class="item">
            <div onclick="marcarTarefa(${contator})" class="item-icone">
                <i id="icone_${contator}"class="material-symbols-outlined">circle</i>
            </div>
            <div onclick="marcarTarefa(${contator})"class="item-nome">
                ${valorInput} 
            </div>
            <div class="item-botao">
                <button onclick="deletar(${contator})"class="delete"><i class="material-symbols-outlined">delete</i> Deletar </button>
            </div>
        </div>`;
        //adiona o item no main
        main.innerHTML += novoItem;

        //zera o input
        input.value = "";
        input.focus();
   }
}

function deletar(id) {
    var tarefa = document.getElementById(id);
    tarefa.remove();
}

function marcarTarefa(id){
    var item = document.getElementById(id);
    var icone = document.getElementById('icone_' + id);

    if(item.classList.contains("clicado")){
        item.classList.remove('clicado');
        icone.textContent = "circle";
    }else{
        item.classList.add('clicado');
        icone.textContent = "check_circle";
    }

    var lista = item.parentNode;
    lista.appendChild(item); 
}

input.addEventListener("keyup", function(event){
    if(event.keyCode === 13){
        event.preventDefault();
        btnAdd.click();
    }
})