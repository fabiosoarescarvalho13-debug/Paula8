/*==================================================
        PAULA SOARES CARVALHO
        ADMIN SYSTEM SCRIPT
        VERSION P7
==================================================*/


document.addEventListener("DOMContentLoaded",()=>{


/*==================================================
        AUTENTICAÇÃO
==================================================*/


if(
!localStorage.getItem("adminLogged")
&&
!location.pathname.includes("login")
){

window.location.href="login.html";

}

/*==================================================
        LOGIN ADMIN
==================================================*/


const loginForm =
document.getElementById("loginForm");


if(loginForm){


loginForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();



const usuario =
document.getElementById("username").value;



const senha =
document.getElementById("password").value;



const error =
document.getElementById("error");




/*
    LOGIN PADRÃO
    depois pode trocar por banco real
*/


const usuarioCorreto =
"paula";


const senhaCorreta =
"pk0808";





if(
usuario === usuarioCorreto
&&
senha === senhaCorreta
){


localStorage.setItem(
"adminLogged",
"true"
);



window.location.href =
"dashboard.html";



}else{


error.innerHTML =
"Usuário ou senha incorretos.";


error.style.color =
"#dc2626";


}



});


}

/*==================================================
        MENU MOBILE
==================================================*/


const menu =
document.getElementById("adminMenu");


const sidebar =
document.querySelector(".sidebar");



if(menu && sidebar){


menu.onclick=()=>{

sidebar.classList.toggle("active");

};


}





/*==================================================
        LOGOUT
==================================================*/


const logout =
document.getElementById("logout");


if(logout){


logout.onclick = () => {

    localStorage.removeItem("adminLogged");

    if (location.pathname.includes("/pages/")) {
        location.href = "../login.html";
    } else {
        location.href = "login.html";
    }

};


}






/*==================================================
        BANCO LOCAL
==================================================*/


function getData(nome){


return JSON.parse(
localStorage.getItem(nome)
) || [];


}



function saveData(nome,dados){


localStorage.setItem(

nome,

JSON.stringify(dados)

);


}







/*==================================================
        DASHBOARD
==================================================*/


function atualizarDashboard(){


const clientes =
getData("clientes");


const mensagens =
getData("mensagens");


const agenda =
getData("agenda");


const documentos =
getData("documentos");



const ids={


clientes:
"totalClientes",


mensagens:
"totalMensagens",


consultas:
"totalConsultas",


processos:
"totalProcessos"


};




if(document.getElementById(ids.clientes)){

document.getElementById(ids.clientes).innerHTML =
clientes.length;

}




if(document.getElementById(ids.mensagens)){

document.getElementById(ids.mensagens).innerHTML =
mensagens.length;

}




if(document.getElementById(ids.consultas)){

document.getElementById(ids.consultas).innerHTML =
agenda.length;

}




if(document.getElementById(ids.processos)){


const processos =
documentos.filter(
doc => doc.categoria === "Processo"
);


document.getElementById(ids.processos).innerHTML =
processos.length;


}


}


atualizarDashboard();


/*==================================================
        ÚLTIMAS SOLICITAÇÕES
==================================================*/

function ultimasMensagens(){


const box =
document.getElementById(
"ultimasMensagens"
);



if(!box)return;



const mensagens =
getData("mensagens");



box.innerHTML="";



if(!mensagens.length){


box.innerHTML=`

<div class="recent-card">

Nenhuma solicitação recebida.

</div>

`;

return;


}




mensagens
.slice(-5)
.reverse()
.forEach(msg=>{


box.innerHTML += `


<div class="recent-card">


<div>

<h3>
${msg.nome}
</h3>


<p>
${msg.area}
</p>


</div>


<span>

${msg.status || "Pendente"}

</span>


</div>


`;


});



}


ultimasMensagens();








/*==================================================
        CLIENTES
==================================================*/


window.adicionarCliente=function(){



const nome =
document.getElementById("nomeCliente");

const telefone =
document.getElementById("telefoneCliente");

const area =
document.getElementById("areaCliente");



if(!nome || !telefone || !area)
return;



let clientes =
getData("clientes");



clientes.push({


id:
Date.now(),


nome:nome.value,


telefone:telefone.value,


area:area.value,


data:
new Date().toLocaleDateString()


});



saveData(
"clientes",
clientes
);



nome.value="";
telefone.value="";
area.value="";



carregarClientes();

atualizarDashboard();


}








function carregarClientes(){


const lista =
document.getElementById(
"listaClientes"
);



if(!lista)return;



const clientes =
getData("clientes");



lista.innerHTML="";



const total =
document.getElementById(
"clientesTotal"
);



if(total)
total.innerHTML =
clientes.length;




clientes.forEach(cliente=>{


lista.innerHTML += `


<div class="client-card">


<div class="client-info">


<h3>
${cliente.nome}
</h3>


<p>
${cliente.telefone}
</p>


<p>
${cliente.area}
</p>


</div>



<div class="client-actions">


<button 
class="edit-btn"
onclick="editarCliente(${cliente.id})">

Editar

</button>



<button
class="delete-btn"
onclick="excluirCliente(${cliente.id})">

Excluir

</button>


</div>



</div>


`;


});


}




window.excluirCliente=function(id){


let clientes =
getData("clientes");


clientes =
clientes.filter(
c=>c.id !== id
);


saveData(
"clientes",
clientes
);



carregarClientes();

atualizarDashboard();


}




window.editarCliente=function(id){


let clientes =
getData("clientes");


let cliente =
clientes.find(
c=>c.id===id
);



let novoNome =
prompt(
"Nome:",
cliente.nome
);



if(novoNome){


cliente.nome =
novoNome;


saveData(
"clientes",
clientes
);


carregarClientes();


}



}




window.buscarCliente=function(){


const termo =
document
.getElementById("buscarCliente")
.value
.toLowerCase();



document
.querySelectorAll(".client-card")
.forEach(card=>{


card.style.display =

card.innerText
.toLowerCase()
.includes(termo)

?

"flex"

:

"none";


});


}



carregarClientes();








/*==================================================
        AGENDA
==================================================*/


window.adicionarConsulta=function(){


let agenda =
getData("agenda");



agenda.push({


id:
Date.now(),


cliente:

document.getElementById(
"clienteAgenda"
).value,


data:

document.getElementById(
"dataAgenda"
).value,


status:
"Pendente"


});



saveData(
"agenda",
agenda
);



carregarAgenda();

atualizarDashboard();


}




function carregarAgenda(){


const box =
document.getElementById(
"listaAgenda"
);



if(!box)return;



let agenda =
getData("agenda");



box.innerHTML="";



agenda.forEach(item=>{


box.innerHTML += `


<div class="agenda-card">


<h3>
${item.cliente}
</h3>


<p>
${item.data}
</p>


<span>
${item.status}
</span>


</div>


`;


});


}



carregarAgenda();









/*==================================================
        MENSAGENS
==================================================*/


function carregarMensagens(){


const box =
document.getElementById(
"mensagens"
);



if(!box)return;



let mensagens =
getData("mensagens");



box.innerHTML="";



if(!mensagens.length){


box.innerHTML=
`
<div class="message-card">

Nenhuma mensagem.

</div>
`;

return;

}



mensagens
.reverse()
.forEach((msg,index)=>{


box.innerHTML += `


<div class="message-card">


<h3>
${msg.nome}
</h3>


<p>
${msg.area}
</p>


<p>
${msg.telefone}
</p>



<div class="message-text">

${msg.mensagem}

</div>



<a 
class="whatsapp-btn"
target="_blank"
href="https://wa.me/55${msg.telefone.replace(/\D/g,'')}">

WhatsApp

</a>



<button
class="delete-btn"
onclick="excluirMensagem(${index})">

Excluir

</button>


</div>


`;


});


}



window.excluirMensagem=function(index){


let mensagens =
getData("mensagens");


mensagens.splice(index,1);



saveData(
"mensagens",
mensagens
);



carregarMensagens();

atualizarDashboard();


}




carregarMensagens();







/*==================================================
        CONFIGURAÇÕES
==================================================*/


function carregarPerfil(){


const nome =
document.getElementById(
"nomeAdvogada"
);



if(!nome)return;



let perfil =
JSON.parse(
localStorage.getItem("perfil")
)
|| {


nome:
"Paula Soares Carvalho",


oab:
"14.059/RN",


telefone:
"(84) 98864-2204",


email:
"paulakatiene@yahoo.com.br"


};



nome.value =
perfil.nome;



}



carregarPerfil();

/*==================================================
        CRM MENSAGENS P8
==================================================*/


function carregarCRM(){


const area =
document.getElementById("mensagens");


if(!area)return;



let mensagens =
getData("mensagens");



area.innerHTML="";



let pendentes =
mensagens.filter(
m=>!m.status || m.status==="Pendente"
).length;



const contador =
document.getElementById(
"mensagensPendentes"
);



if(contador)
contador.innerHTML =
pendentes;





mensagens.reverse().forEach((msg,index)=>{


let status =
msg.status || "Pendente";



let classe =
status==="Respondida"

?

"status-respondida"

:

status==="Análise"

?

"status-analise"

:

"status-pendente";





area.innerHTML += `


<div class="crm-message">


<div class="crm-header">


<h2>
${msg.nome}
</h2>


<span class="status ${classe}">

${status}

</span>


</div>





<div class="crm-info">


<p>
<strong>WhatsApp:</strong>
${msg.telefone}
</p>


<p>
<strong>Email:</strong>
${msg.email}
</p>


<p>
<strong>Área:</strong>
${msg.area}
</p>


</div>





<div class="crm-message-text">

${msg.mensagem}

</div>




<div class="crm-actions">



<a

class="crm-whatsapp"

target="_blank"

href="https://wa.me/55${msg.telefone.replace(/\D/g,'')}">

WhatsApp

</a>



<button

class="analysis-btn"

onclick="alterarStatus(${index},'Análise')">

Em análise

</button>




<button

class="reply-btn"

onclick="alterarStatus(${index},'Respondida')">

Respondida

</button>



<button

class="crm-delete"

onclick="excluirMensagem(${index})">

Excluir

</button>



</div>


</div>


`;


});


}



window.alterarStatus=function(index,status){


let mensagens =
getData("mensagens");



mensagens[index].status =
status;



saveData(
"mensagens",
mensagens
);



carregarCRM();


}





window.buscarMensagem=function(){


let termo =
document
.getElementById("buscarMensagem")
.value
.toLowerCase();



document
.querySelectorAll(".crm-message")
.forEach(card=>{


card.style.display =

card.innerText
.toLowerCase()
.includes(termo)

?

"block"

:

"none";


});


}




window.filtrarMensagens=function(){


let filtro =
document.getElementById(
"filtroStatus"
).value;



document
.querySelectorAll(".crm-message")
.forEach(card=>{


if(filtro==="todos"){

card.style.display="block";

return;

}



card.style.display =

card.innerText.includes(filtro)

?

"block"

:

"none";


});


}




carregarCRM();

/*==================================================
        AGENDA PROFISSIONAL P9
==================================================*/


function carregarAgenda(){


const lista =
document.getElementById(
"listaAgenda"
);



if(!lista)return;



let agenda =
getData("agenda");



lista.innerHTML="";



const contador =
document.getElementById(
"totalAgenda"
);



if(contador)
contador.innerHTML =
agenda.length;





if(!agenda.length){


lista.innerHTML=`

<div class="agenda-card">

Nenhuma consulta cadastrada.

</div>

`;


return;


}




agenda.sort(
(a,b)=>
new Date(a.data)
-
new Date(b.data)
);




agenda.forEach((item,index)=>{



lista.innerHTML += `


<div class="agenda-card">


<div class="agenda-info">


<h3>

${item.cliente}

</h3>



<p>

📅 ${item.data}

</p>



<p>

⏰ ${item.hora || "--"}

</p>



<p>

⚖️ ${item.area || "Não informado"}

</p>


</div>




<div>


<span class="agenda-status">

${item.status || "Agendada"}

</span>




<div class="agenda-actions">



<button

class="confirmar"

onclick="statusAgenda(${index},'Confirmada')">

Confirmar

</button>




<button

class="finalizar"

onclick="statusAgenda(${index},'Finalizada')">

Finalizar

</button>




<button

class="remover"

onclick="excluirConsulta(${index})">

Excluir

</button>



</div>


</div>



</div>


`;



});


}





window.adicionarConsulta=function(){



let agenda =
getData("agenda");



agenda.push({


id:
Date.now(),


cliente:

document.getElementById(
"clienteAgenda"
).value,


data:

document.getElementById(
"dataAgenda"
).value,


hora:

document.getElementById(
"horaAgenda"
).value,


area:

document.getElementById(
"areaAgenda"
).value,


status:

"Agendada"


});



saveData(
"agenda",
agenda
);



carregarAgenda();

atualizarDashboard();


}




window.statusAgenda=function(index,status){



let agenda =
getData("agenda");



agenda[index].status =
status;



saveData(
"agenda",
agenda
);



carregarAgenda();


}




window.excluirConsulta=function(index){


let agenda =
getData("agenda");


agenda.splice(index,1);



saveData(
"agenda",
agenda
);



carregarAgenda();

atualizarDashboard();


}




carregarAgenda();

/*==================================================
        DOCUMENTOS P10
==================================================*/


window.adicionarDocumento=function(){


let documentos =
getData("documentos");



let arquivo =
document.getElementById(
"arquivoDocumento"
);



documentos.push({


id:
Date.now(),


cliente:

document.getElementById(
"clienteDocumento"
).value,


categoria:

document.getElementById(
"categoriaDocumento"
).value,


nome:

document.getElementById(
"nomeDocumento"
).value,


descricao:

document.getElementById(
"descricaoDocumento"
).value,


arquivo:

arquivo.files[0]
?
arquivo.files[0].name
:
"Nenhum arquivo"



});



saveData(
"documentos",
documentos
);



carregarDocumentos();


atualizarDashboard();


}






function carregarDocumentos(){


const lista =
document.getElementById(
"listaDocumentos"
);



if(!lista)return;



let documentos =
getData("documentos");



lista.innerHTML="";



const contador =
document.getElementById(
"totalDocumentos"
);



if(contador)
contador.innerHTML =
documentos.length;




documentos.forEach((doc,index)=>{


lista.innerHTML += `


<div class="document-card">


<div class="document-info">


<div class="document-icon">

<i class="fa-solid fa-file"></i>

</div>



<div>


<h3>

${doc.nome}

</h3>



<p>

👤 ${doc.cliente}

</p>



<p>

📁 ${doc.categoria}

</p>



<p>

${doc.descricao}

</p>



</div>



</div>





<div class="document-actions">


<button class="open-doc">

Abrir

</button>



<button

class="delete-doc"

onclick="excluirDocumento(${index})">

Excluir

</button>


</div>


</div>


`;



});



}





window.excluirDocumento=function(index){


let documentos =
getData("documentos");


documentos.splice(index,1);



saveData(
"documentos",
documentos
);



carregarDocumentos();


}





window.buscarDocumento=function(){


let termo =
document
.getElementById(
"buscarDocumento"
)
.value
.toLowerCase();



document
.querySelectorAll(".document-card")
.forEach(card=>{


card.style.display =

card.innerText
.toLowerCase()
.includes(termo)

?

"flex"

:

"none";


});


}





window.filtrarDocumento=function(){


let filtro =
document.getElementById(
"filtroDocumento"
).value;



document
.querySelectorAll(".document-card")
.forEach(card=>{


if(filtro==="todos"){

card.style.display="flex";

return;

}



card.style.display =

card.innerText.includes(filtro)

?

"flex"

:

"none";


});


}



carregarDocumentos();

/*==================================================
        CONFIGURAÇÕES P11
==================================================*/


function carregarConfiguracoes(){


let config =
JSON.parse(
localStorage.getItem("config")
)
||
{};



if(document.getElementById("configNome"))

document.getElementById("configNome").value =
config.nome ||
"Paula Katiene Soares Correia Carvalho";



if(document.getElementById("configOab"))

document.getElementById("configOab").value =
config.oab ||
"OAB/RN 14.059";



if(document.getElementById("configWhatsapp"))

document.getElementById("configWhatsapp").value =
config.whatsapp ||
"5584988642204";



if(document.getElementById("configEmail"))

document.getElementById("configEmail").value =
config.email ||
"paulakatiene@yahoo.com.br";



if(document.getElementById("configDescricao"))

document.getElementById("configDescricao").value =
config.descricao ||
"Atendimento jurídico com ética, responsabilidade e excelência.";



}



window.salvarConfiguracoes=function(){


let config={


nome:
document.getElementById("configNome").value,


oab:
document.getElementById("configOab").value,


whatsapp:
document.getElementById("configWhatsapp").value,


email:
document.getElementById("configEmail").value,


descricao:
document.getElementById("configDescricao").value,


notificacoes:
document.getElementById("notificacoes").checked,


backup:
document.getElementById("backup").checked


};



localStorage.setItem(

"config",

JSON.stringify(config)

);



alert(
"Configurações salvas com sucesso!"
);



}



carregarConfiguracoes();
const arquivoDocumento =
document.getElementById("arquivoDocumento");


if(arquivoDocumento){


arquivoDocumento.addEventListener(
"change",
()=>{


const nome =
arquivoDocumento.files[0]
?
arquivoDocumento.files[0].name
:
"Nenhum arquivo selecionado";



document.getElementById(
"nomeArquivo"
).innerHTML = nome;


});

}
});