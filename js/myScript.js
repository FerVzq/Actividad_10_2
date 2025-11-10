document.getElementById('datosImc').addEventListener("submit", registrarDatos);

class CalculadoraIMC{
    constructor (peso, altura){
        this.peso = peso;
        this.altura = altura;
    }

    calcular(){
        return this.peso / (this.altura * this.altura);
    }
}

function registrarDatos(e){
    e.preventDefault();

    const altura = parseFloat(document.getElementById('altura').value);
    const peso = parseFloat(document.getElementById('peso').value);

    localStorage.setItem('altura', JSON.stringify(altura));
    localStorage.setItem('peso', JSON.stringify(peso));
    
    const calculadora = new CalculadoraIMC(peso, altura);
    const resultado = calculadora.calcular();

    alert("Se ha calculado tu IMC");

    mostrarResultado(resultado);
}

function mostrarResultado(resultado){
    document.getElementById("calculo").innerHTML = "Tu imc es: " + resultado.toFixed(2);

    if(resultado < 18.5){
        categoria.innerText = "Tu categoria es: Bajo peso";
        document.getElementById("myImg").src="images/bajoPeso.png";
    }else if(resultado >= 18.5 && resultado <= 24.9){
        categoria.innerText = "Tu categoria es: Peso saludable";
        document.getElementById("myImg").src="images/pesoSaludable.png";
    }else if(resultado >= 25 && resultado <= 29.9){
        categoria.innerText = "Tu categoria es: Sobrepeso";
        document.getElementById("myImg").src="images/sobrepeso.png";
    }else if(resultado >= 30){
        categoria.innerText = "Tu categoria es: Obesidad";
        document.getElementById("myImg").src="images/obesidad.png";
    } 
}