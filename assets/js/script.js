/*==================================================
        PAULA KATIENE ADVOCACIA
        SCRIPT.JS
==================================================*/


document.addEventListener("DOMContentLoaded",()=>{


/*==================================================
                MENU MOBILE
==================================================*/


const menuBtn =
document.getElementById("menuBtn");


const navbar =
document.getElementById("navbar");



if(menuBtn && navbar){


menuBtn.addEventListener("click",()=>{


navbar.classList.toggle("active");

menuBtn.classList.toggle("active");


});



navbar.querySelectorAll("a").forEach(link=>{


link.addEventListener("click",()=>{


navbar.classList.remove("active");

menuBtn.classList.remove("active");


});


});


}





/*==================================================
                HEADER SCROLL
==================================================*/


const header =
document.querySelector("header");



if(header){


window.addEventListener("scroll",()=>{


if(window.scrollY > 80){


header.style.background =
"rgba(15,23,42,.98)";


header.style.boxShadow =
"0 10px 30px rgba(0,0,0,.15)";


}else{


header.style.background =
"rgba(15,23,42,.96)";


header.style.boxShadow =
"none";


}


});


}





/*==================================================
            VOLTAR AO TOPO
==================================================*/


const backToTop =
document.getElementById("backToTop");



if(backToTop){


window.addEventListener("scroll",()=>{


if(window.scrollY > 500){


backToTop.classList.add("show");


}else{


backToTop.classList.remove("show");


}


});



backToTop.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}





/*==================================================
            ANIMAÇÕES
==================================================*/


const elements =
document.querySelectorAll(

".area-card, .about-image, .about-text, .contact-card"

);



const observer =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";


}


});


},{


threshold:.15


});



elements.forEach(element=>{


element.style.opacity="0";

element.style.transform="translateY(40px)";

element.style.transition=".7s ease";


observer.observe(element);


});





/*==================================================
        FORMULÁRIO → WHATSAPP
==================================================*/


const form =
document.getElementById("contactForm");



if(form){


form.addEventListener("submit",(e)=>{


e.preventDefault();




const nome =
document.getElementById("name").value;


const telefone =
document.getElementById("phone").value;


const email =
document.getElementById("email").value;


const area =
document.getElementById("area").value;


const mensagem =
document.getElementById("message").value;

const lgpd =
document.getElementById("lgpd");


if(!lgpd.checked){

alert(
"É necessário autorizar o tratamento dos dados conforme a LGPD."
);

return;

}

const arquivoInput =
document.getElementById("file");



let arquivo =
"Nenhum documento anexado";



if(arquivoInput.files.length > 0){


arquivo =
arquivoInput.files[0].name;


}


/*==================================================
        SALVAR NO ADMIN
==================================================*/


let mensagens =
JSON.parse(localStorage.getItem("mensagens")) || [];



mensagens.push({

id: Date.now(),

nome: nome,

telefone: telefone,

email: email,

area: area,

mensagem: mensagem,

arquivo: arquivo,

data:
new Date().toLocaleString("pt-BR"),

status:
"Novo"

});



localStorage.setItem(

"mensagens",

JSON.stringify(mensagens)

);


const texto = `

🔹 NOVO ATENDIMENTO JURÍDICO

━━━━━━━━━━━━━━

👤 Cliente:

${nome}


📱 WhatsApp:

${telefone}


📧 Email:

${email}


⚖️ Área Jurídica:

${area}


📝 Relato:

${mensagem}


📎 Documento:

${arquivo}


━━━━━━━━━━━━━━

O cliente enviará os documentos pelo WhatsApp.


Paula Soares Carvalho
Escritório Digital de Advocacia

`;




const numeroAdvogada =
"5584988642204";



const link =

"https://wa.me/" +

numeroAdvogada +

"?text=" +

encodeURIComponent(texto);





setTimeout(()=>{

window.open(
link,
"_blank"
);

},300);


form.reset();



});


}



});