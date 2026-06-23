function gerarSenha() {

    const tamanho = document.getElementById("tamanho").value;

    let caracteres = "";

    if(document.getElementById("maiusculas").checked){
        caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if(document.getElementById("minusculas").checked){
        caracteres += "abcdefghijklmnopqrstuvwxyz";
    }

    if(document.getElementById("numeros").checked){
        caracteres += "0123456789";
    }

    if(document.getElementById("simbolos").checked){
        caracteres += "!@#$%&*()_-+=<>?";
    }

    if(caracteres === ""){
        alert("Selecione pelo menos uma opção.");
        return;
    }

    let senha = "";

    for(let i = 0; i < tamanho; i++){
        senha += caracteres.charAt(
            Math.floor(Math.random() * caracteres.length)
        );
    }

    document.getElementById("senha").value = senha;

    verificarForca(senha);

    adicionarHistorico(senha);
}

function copiarSenha() {

    const senha = document.getElementById("senha");

    senha.select();

    navigator.clipboard.writeText(senha.value);

    alert("Senha copiada!");
}

function verificarForca(senha){

    let pontos = 0;

    if(senha.length >= 8) pontos++;
    if(/[A-Z]/.test(senha)) pontos++;
    if(/[a-z]/.test(senha)) pontos++;
    if(/[0-9]/.test(senha)) pontos++;
    if(/[!@#$%&*()_\-+=<>?]/.test(senha)) pontos++;

    const forca = document.getElementById("forca");

    if(pontos <= 2){
        forca.innerHTML = "🔴 Força: Fraca";
        forca.style.color = "#ef4444";
    }
    else if(pontos <= 4){
        forca.innerHTML = "🟡 Força: Média";
        forca.style.color = "#facc15";
    }
    else{
        forca.innerHTML = "🟢 Força: Forte";
        forca.style.color = "#22c55e";
    }
}

function adicionarHistorico(senha){

    const lista = document.getElementById("historico");

    const item = document.createElement("li");

    item.textContent = senha;

    lista.prepend(item);

    if(lista.children.length > 5){
        lista.removeChild(lista.lastChild);
    }
}