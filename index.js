// criamos vsriaveis para armazenar o valor que digitarmos no formulario
let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputpassaword1")
let login = document.querySelector("#login")

//banco de dados fake
let emailBanco = "fulanodetal@gmail.com"
let senhaBanco = "otavio1234"
login.addEventListener("click",(e)=>{
    e.preventDefdault();
                              
if(email.value === emailBanco && senha.value === senhaBanco)
{
    alert("acesso permitido")

}else{
    console.log(email.value,senha.value)
    alert("acesso negado")
}


})



