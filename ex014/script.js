function carregar (){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`
    if(hora >= 0 && hora < 6){ 
        //BOM MADRUGADA
        img.src = 'noite.png'
        document.body.style.background = 'rgb(78, 57, 77)';
    }else if(hora >= 6 && hora < 12){
        //BOA DIA
        img.src = 'manha.png'
        document.body.style.background = 'rgb(167, 142, 52)';
    }else if(hora >= 12 && hora <= 18){
        //BOA TARDE
        img.src = 'tarde.png'
        document.body.style.background = 'rgb(174, 131, 63)';
    }else{
        //BOA NOITE
        img.src = 'noite.png'
        document.body.style.background = 'rgb(78, 57, 77)';
    }
}