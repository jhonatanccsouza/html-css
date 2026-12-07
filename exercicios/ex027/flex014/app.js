function formatCPF(){

}
let url = 'https://script.google.com/macros/s/AKfycby-OUl8B_ykNeIrqtO0BmgSQtzEWlo6IdYgw8q71j7348PQCJSffP7eId0GgnuQj9U/exec';

let iframe = document.getElementById('frame-sheets')

async function validarCPF(){
    let cpf = {
        "cpf" : document.getElementById("cpf").value
    }

    try{
        let resp = await fetch(url, {
            method: 'POST',
             mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(cpf)


        });
        
        if(resp.msg == "CPF VALIDO"){

            
        } else {
            
        }
    } catch (erro) {
        console.error("Erro ao enviar:", erro);
    }



    



}