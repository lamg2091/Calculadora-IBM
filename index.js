const btnEntrada = document.getElementById('btn');
const imbSalida = document.getElementById('salida')
const pesoCondicion = document.getElementById('condicionPeso')


function calcularIBM(){
   const Peso = document.getElementById('peso').value;
   const Alto = document.getElementById('alto').value / 100;

   const valor = Peso / (Alto * Alto)

   salida.value = valor

   if(valor < 18.5){
     pesoCondicion.innerText = 'Cuidado esta bajo de peso'
   }else if(valor >= 18.5 && valor <= 24.9){
      pesoCondicion.innerText = 'Peso normal'
   }else if(valor >= 25 && valor <= 29.5 ){
     pesoCondicion.innerText = 'Cuidado tienes sobre peso'
   }else if(valor >= 30){
     pesoCondicion.innerText = 'Tienes obesidad'
   } 

   
}

btnEntrada.addEventListener('click', calcularIBM)