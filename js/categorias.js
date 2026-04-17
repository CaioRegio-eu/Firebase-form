const ref = db.ref("Categorias");

$("#salvar").click( function (){
    let nome = $("#nome").val();
    let info = $("#info").val();

    if (nome==="" || info===""){
        alert("Preencha os campos");
        return;
    }

    ref.push({nome, info});
    limpar();
})

    function limpar(){
        $("#nome").val("");
        $("#info").val("");
        $("#nome").focus();
    }