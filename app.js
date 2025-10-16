// =================================================================
// EJERCICIO 1: NÚMERO MÁGICO
// =================================================================

(function() {

    let numeroMagico = 0;
    const formularioJuego = document.getElementById('seccionJuego');
    const inputNumero = document.getElementById('inputNumero');
    const btnComenzar = document.getElementById('btnComenzar');
    const btnEnviar = document.getElementById('btnEnviar');

    btnComenzar.addEventListener('click', comenzarJuego);
    btnEnviar.addEventListener('click', verificarNumero);

    function comenzarJuego(){
        numeroMagico = Math.floor(Math.random() * 100) + 1;
        btnComenzar.className = 'd-none';
        formularioJuego.className = 'd-block mt-3';
        console.log('Número mágico (para pruebas): ' + numeroMagico);
    }

    function verificarNumero(){
        const numeroUsuario = parseInt(inputNumero.value);
        if(numeroUsuario === numeroMagico){
            alert('🎉 ¡Felicitaciones! ¡Adivinaste el número mágico! 🎉');

            formularioJuego.className = 'd-none';
            btnComenzar.className = 'btn btn-primary w-100';
            inputNumero.value = '';
        } else if (numeroUsuario > numeroMagico) {
            alert('El número que ingresaste es MAYOR al número mágico.');
        } else if (numeroUsuario < numeroMagico) {
            alert('El número que ingresaste es MENOR al número mágico.');
        } else {
            alert('Por favor, ingresa un número válido.');
        }
    }
})();


// =================================================================
// EJERCICIO 2: GENERACIONES
// =================================================================

(function() {
    class Persona {
        constructor(nombre, edad, dni, sexo, peso, altura, anioNacimiento) {
            this.nombre = nombre;
            this.edad = edad;
            this.dni = dni;
            this.sexo = sexo;
            this.peso = peso;
            this.altura = altura;
            this.anioNacimiento = anioNacimiento;
        }

        mostrarGeneracion() {
            let generacion = '', rasgo = '';
            if (this.anioNacimiento >= 1994 && this.anioNacimiento <= 2010) {
                generacion = 'Generación Z'; rasgo = 'Irreverencia';
            } else if (this.anioNacimiento >= 1981 && this.anioNacimiento <= 1993) {
                generacion = 'Generación Y (Millennials)'; rasgo = 'Frustración';
            } else if (this.anioNacimiento >= 1969 && this.anioNacimiento <= 1980) {
                generacion = 'Generación X'; rasgo = 'Obsesión por el éxito';
            } else if (this.anioNacimiento >= 1949 && this.anioNacimiento <= 1968) {
                generacion = 'Baby Boom'; rasgo = 'Ambicíon';
            } else if (this.anioNacimiento >= 1930 && this.anioNacimiento <= 1948) {
                generacion = 'Silent Generation'; rasgo = 'Austeridad';
            } else {
                alert('No se pudo determinar la generación.'); return;
            }
            alert(`${this.nombre} pertenece a la ${generacion}. Su rasgo es: ${rasgo}.`);
        }

        esMayorDeEdad() {
            alert(this.edad >= 18 ? `${this.nombre} es mayor de edad.` : `${this.nombre} es menor de edad.`);
        }

        mostrarDatos() {
            alert(`--- Info de ${this.nombre} ---\nNombre: ${this.nombre}\nEdad: ${this.edad}\nDNI: ${this.dni}\nSexo: ${this.sexo}\nPeso: ${this.peso}kg\nAltura: ${this.altura}m\nAño: ${this.anioNacimiento}`);
        }
    }

    const formGeneraciones = document.getElementById('formGeneraciones');

    formGeneraciones.addEventListener('submit', function(event) {

        event.preventDefault(); 
        
        const nombre = document.getElementById('nombre').value;
        const edad = parseInt(document.getElementById('edad').value);
        const dni = document.getElementById('dni').value;
        const sexo = document.getElementById('sexo').value;
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
        const anioNacimiento = parseInt(document.getElementById('anioNacimiento').value);
        
        const nuevaPersona = new Persona(nombre, edad, dni, sexo, peso, altura, anioNacimiento);
        
        nuevaPersona.mostrarDatos();
        nuevaPersona.mostrarGeneracion();
        nuevaPersona.esMayorDeEdad();

        formGeneraciones.reset();
    });
})();

// =================================================================
// EJERCICIO 3: LISTA DE TAREAS
// =================================================================

(function() {

    const inputTarea = document.getElementById('inputTarea');
    const btnAgregarTarea = document.getElementById('btnAgregarTarea');
    const listaTareas = document.getElementById('listaTareas');

    btnAgregarTarea.addEventListener('click', agregarTarea);

    function agregarTarea() {
        const textoTarea = inputTarea.value.trim();

        if (textoTarea === '') {
            alert('Por favor, escribe una tarea.');
            return; 
        }

        const nuevaTarea = document.createElement('li');
        nuevaTarea.className = 'list-group-item d-flex justify-content-between align-items-center bg-dark text-white';
        nuevaTarea.textContent = textoTarea; 

        const botonEliminar = document.createElement('button');
        botonEliminar.className = 'btn btn-danger btn-sm';
        botonEliminar.textContent = 'Eliminar';

        botonEliminar.addEventListener('click', function() {

            this.parentElement.remove(); 
        });

        nuevaTarea.appendChild(botonEliminar);
        listaTareas.appendChild(nuevaTarea);   

        inputTarea.value = '';
    }
})();

// =================================================================
// EJERCICIO 4: RELOJ
// =================================================================

(function() {

    function actualizarReloj() {

        const ahora = new Date();


        const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        const fechaFormateada = `${dias[ahora.getDay()]}, ${ahora.getDate()} de ${meses[ahora.getMonth()]} de ${ahora.getFullYear()}`;


        let horas = ahora.getHours();
        let minutos = ahora.getMinutes();
        let segundos = ahora.getSeconds();
        const ampm = horas >= 12 ? 'PM' : 'AM';


        horas = horas % 12;
        horas = horas ? horas : 12; 

        minutos = minutos < 10 ? '0' + minutos : minutos;
        segundos = segundos < 10 ? '0' + segundos : segundos;
        
        const horaFormateada = `${horas}:${minutos}:${segundos} ${ampm}`;

        document.getElementById('fecha').textContent = fechaFormateada;
        document.getElementById('hora').textContent = horaFormateada;
    }

    setInterval(actualizarReloj, 1000);

    actualizarReloj(); 
})();

// =================================================================
// EJERCICIO 5: CRONÓMETRO
// =================================================================

(function() {

    const display = document.getElementById('cronometro');
    const btnIniciar = document.getElementById('btnIniciar');
    const btnPausar = document.getElementById('btnPausar');
    const btnReset = document.getElementById('btnReset');

    
    let intervalo;            
    let tiempoInicial = 0;
    let tiempoTranscurrido = 0;
    let corriendo = false;     

    function iniciar() {
        if (!corriendo) {
            corriendo = true;
            tiempoInicial = Date.now() - tiempoTranscurrido;
            intervalo = setInterval(actualizarTiempo, 10); 
        }
    }

    function pausar() {
        if (corriendo) {
            corriendo = false;
            clearInterval(intervalo);
        }
    }

    function reset() {
        corriendo = false;
        clearInterval(intervalo);
        tiempoTranscurrido = 0;
        tiempoInicial = 0;
        display.textContent = '00:00:00'; 
    }

    function actualizarTiempo() {

        tiempoTranscurrido = Date.now() - tiempoInicial;

        let milisegundos = Math.floor((tiempoTranscurrido % 1000) / 10);
        let segundos = Math.floor((tiempoTranscurrido / 1000) % 60);
        let minutos = Math.floor((tiempoTranscurrido / (1000 * 60)) % 60);

        minutos = minutos < 10 ? '0' + minutos : minutos;
        segundos = segundos < 10 ? '0' + segundos : segundos;
        milisegundos = milisegundos < 10 ? '0' + milisegundos : milisegundos;

        display.textContent = `${minutos}:${segundos}:${milisegundos}`;
    }

    btnIniciar.addEventListener('click', iniciar);
    btnPausar.addEventListener('click', pausar);
    btnReset.addEventListener('click', reset);
})();

// =================================================================
// EJERCICIO 6: TEMPORIZADOR
// =================================================================

(function() {

    const display = document.getElementById('temporizador');
    const inputTiempo = document.getElementById('inputTiempo');
    const btnIniciar = document.getElementById('btnIniciarTemp');
    const btnPausar = document.getElementById('btnPausarTemp');
    const btnReset = document.getElementById('btnResetTemp');

    let intervalo;
    let tiempoRestante = 0;
    let corriendo = false;


    function iniciar() {
        if (corriendo) return;

        if (tiempoRestante === 0) {
            const minutos = parseInt(inputTiempo.value);
            if (isNaN(minutos) || minutos <= 0) {
                alert('Por favor, ingresa un número de minutos válido.');
                return;
            }
            tiempoRestante = minutos * 60; 
        }

        corriendo = true;
        intervalo = setInterval(actualizarTemporizador, 1000); 
    }

    function pausar() {
        if (!corriendo) return; 
        corriendo = false;
        clearInterval(intervalo);
    }

    function reset() {
        clearInterval(intervalo);
        corriendo = false;
        tiempoRestante = 0;
        display.textContent = '00:00';
        inputTiempo.value = ''; 
    }

    function actualizarTemporizador() {
        if (tiempoRestante <= 0) {
            reset();
            alert('¡Tiempo terminado! 🎉');
            return;
        }

        tiempoRestante--;


        const minutos = Math.floor(tiempoRestante / 60);
        const segundos = tiempoRestante % 60;


        const minutosFormateados = minutos < 10 ? '0' + minutos : minutos;
        const segundosFormateados = segundos < 10 ? '0' + segundos : segundos;
        
        display.textContent = `${minutosFormateados}:${segundosFormateados}`;
    }

    btnIniciar.addEventListener('click', iniciar);
    btnPausar.addEventListener('click', pausar);
    btnReset.addEventListener('click', reset);

})();