//nossa array é alunos
let alunos = [];
//Cadastro 
document.getElementById("btnCadastrarAluno").addEventListener("click", cadastrarAluno);

//Filtros
//document.getElementById("btnFiltrarClassificacao").addEventListener("click", filtrarClassificacao);

document.getElementById("btnFiltrarNota").addEventListener("click", filtrarNota)

function cadastrarAluno() {
    let nome = document.getElementById("nome").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let media = ((nota1 + nota2) / 2);
    let situacao = "";
    
    //const id= "";


    if(nota1  > 10){
        alert("Notas menores que 10");
    } else if(nota2 > 10){
         alert("Notas menores que 10");
        return;
    }

    //Validação
    if (nome === "" || nota1 === "" || nota2 === "") {
        alert("Preencha todos os campos!!!");
        return;
    }

    if (media >= 7) {
        situacao = "Aprovado"
    } else {
        situacao = "Reprovado"
    }

    //membro de uma estrutura que se chama aluno
    //chave:valor
    let aluno = {
        nome: nome,
        nota1: nota1,
        nota2: nota2,
        media: media,
        situacao: situacao,
    };
    
    //push adiciona dados na minha array,nesse caso, os alunos cadastrados
    
    alunos.push(aluno);
    limparCampos();
    exibirAlunos(alunos);
    
}
// f é uma variável que vai fazer a leitura da estrutura do let aluno
function exibirAlunos(lista) {
    let texto = lista.map(f =>
        `${f.nome} -Notas:(${f.nota1}, ${f.nota2}) - Média:${f.media} - ${f.situacao}`
    ).join("<br>");
    document.getElementById("listaAlunos").innerHTML = texto;
}

function exibirAlunos10(lista ) {
    exibirAlunos.length = 5;
    let texto = lista.map(f =>
        `${f.nome} -Notas:(${f.nota1}, ${f.nota2}) - Média:${f.media} - ${f.situacao}`
    ).join("<br>");
    document.getElementById("ListaAlunos10").innerHTML = texto;
    

}

function filtrarNota() {
    let resultado = alunos.filter(f => f.media == 10); 
    exibirAlunos10(resultado);
    
    
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("nota1").value = "";
    document.getElementById("nota2").value = "";
}

