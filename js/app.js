function go(p){
window.location.href = p;
}

function login(){
let u = document.getElementById('user').value;
let p = document.getElementById('pass').value;

if(u === "" || p === ""){
document.getElementById('error').innerText = "Campos obligatorios";
}else{
go('menu.html');
}
}