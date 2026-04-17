const ref = db.ref("fornecedores");

$("#salvar").click( function (){
    let nome = $("#nome").val();
    let email = $("#email").val();
    let cnpj = $("#cnpj").val();
    let estado = $("input[name='estado']:checked").val();

    if (nome==="" || email==="" || cnpj===""|| !estado){
        alert("Preencha todos os campos");
    }

    ref.push({nome, email, cnpj, estado})
    limpar();
})

    function limpar(){
        $("#nome").val("");
        $("#email").val("");
        $("#cnpj").val("");
        $("#nome").focus();
        $("input[name='estado']").prop("checked",false);
    }