function verificar() {
    var data = new Date()
    var ano = data.getFullYear()//O FullYear pega com 4 digitos 2 0 2 5
    var fano = document.getElementById('txtano')//pega o ano do furmulário Ano de Nascimento
    var res = document.getElementById('res')
    if(fano.value.length == 0 || Number(fano.value) > ano){
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    }else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        res.innerHTML = `Idade calculada: ${idade}`
        var gênero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if (fsex[0].checked){
            gênero = 'Homem'
            if (idade >= 0 && idade < 10){
                //Criança
                img.setAttribute('src', 'bebehomem.jpg')
            }else if (idade < 21){
                //Jovem
                img.setAttribute('src', 'jovemhomem.jpg')
            }else if (idade < 50){
                //Adulto
                img.setAttribute('src', 'homemadulto.jpg')
            }else {
                //Idoso
                img.setAttribute('src', 'homemidoso.jpg')
            }
        }else if (fsex[1].checked){
            gênero = 'Mulher'
             if (idade >= 0 && idade < 10){
                //Criança
                img.setAttribute('src', 'bebemulher.jpg')
            }else if (idade < 21){
                //Jovem
                img.setAttribute('src', 'jovemmulher.jpg')
            }else if (idade < 50){
                //Adulto
                img.setAttribute('src', 'mulheradulta.jpg')
            }else {
                //Idoso
                img.setAttribute('src', 'mulheridosa.jpg')
            }
        }
        res.style.textAlign = 'center'//centraliza o texto em js
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos.`
        res.appendChild(img)
    }
}