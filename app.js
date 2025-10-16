// =================================================================
// EJERCICIO 1: NÚMERO MÁGICO
// =================================================================

// Usamos una función anónima autoejecutable para aislar el scope
(function() {
    // Declaramos las variables del juego 1
    let numeroMagico = 0;
    const formularioJuego = document.getElementById('seccionJuego');
    const inputNumero = document.getElementById('inputNumero');
    const btnComenzar = document.getElementById('btnComenzar');
    const btnEnviar = document.getElementById('btnEnviar');

    // Agregamos los "escuchadores de eventos"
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
            // Reiniciamos el juego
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
})(); // Los paréntesis finales hacen que la función se ejecute sola


// =================================================================
// EJERCICIO 2: GENERACIONES
// =================================================================

// Aislamos el scope para el segundo ejercicio
(function() {
    // Definimos la CLASE dentro de este scope para que no sea global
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

    // Obtenemos el formulario
    const formGeneraciones = document.getElementById('formGeneraciones');

    // Agregamos el evento 'submit' al formulario
    formGeneraciones.addEventListener('submit', function(event) {
        // Prevenimos que la página se recargue al enviar el formulario
        event.preventDefault(); 
        
        // Obtenemos los valores de los inputs
        const nombre = document.getElementById('nombre').value;
        const edad = parseInt(document.getElementById('edad').value);
        const dni = document.getElementById('dni').value;
        const sexo = document.getElementById('sexo').value;
        const peso = parseFloat(document.getElementById('peso').value);
        const altura = parseFloat(document.getElementById('altura').value);
        const anioNacimiento = parseInt(document.getElementById('anioNacimiento').value);
        
        // Creamos una nueva instancia (un nuevo objeto) de la clase Persona
        const nuevaPersona = new Persona(nombre, edad, dni, sexo, peso, altura, anioNacimiento);
        
        // Usamos los métodos del objeto creado
        nuevaPersona.mostrarDatos();
        nuevaPersona.mostrarGeneracion();
        nuevaPersona.esMayorDeEdad();

        // Limpiamos el formulario
        formGeneraciones.reset();
    });
})();

// =================================================================
// EJERCICIO 3: LISTA DE TAREAS
// =================================================================

(function() {
    // 1. Seleccionamos los elementos del DOM que vamos a usar
    const inputTarea = document.getElementById('inputTarea');
    const btnAgregarTarea = document.getElementById('btnAgregarTarea');
    const listaTareas = document.getElementById('listaTareas');

    // 2. Agregamos el evento al botón "Agregar"
    btnAgregarTarea.addEventListener('click', agregarTarea);

    // Función para agregar una nueva tarea
    function agregarTarea() {
        const textoTarea = inputTarea.value.trim(); // Obtenemos el texto y quitamos espacios en blanco

        // Verificamos que el input no esté vacío
        if (textoTarea === '') {
            alert('Por favor, escribe una tarea.');
            return; // Detenemos la función si no hay texto
        }

        // 3. Creamos los nuevos elementos HTML desde JavaScript
        const nuevaTarea = document.createElement('li');
        nuevaTarea.className = 'list-group-item d-flex justify-content-between align-items-center bg-dark text-white';
        nuevaTarea.textContent = textoTarea; // Le ponemos el texto del input

        const botonEliminar = document.createElement('button');
        botonEliminar.className = 'btn btn-danger btn-sm';
        botonEliminar.textContent = 'Eliminar';

        // 4. Agregamos el evento al botón de eliminar
        botonEliminar.addEventListener('click', function() {
            // this.parentElement se refiere al 'li' que contiene al botón
            this.parentElement.remove(); 
        });

        // 5. Unimos todo y lo mostramos en la página
        nuevaTarea.appendChild(botonEliminar); // Metemos el botón dentro del 'li'
        listaTareas.appendChild(nuevaTarea);   // Metemos el 'li' completo dentro del 'ul'

        // 6. Limpiamos el input para la siguiente tarea
        inputTarea.value = '';
    }
})();

// =================================================================
// EJERCICIO 4: RELOJ
// =================================================================

(function() {
    // Función para actualizar el reloj
    function actualizarReloj() {
        // 1. Creamos un objeto Date para obtener la fecha y hora actual
        const ahora = new Date();

        // 2. Formateamos la fecha
        const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        const fechaFormateada = `${dias[ahora.getDay()]}, ${ahora.getDate()} de ${meses[ahora.getMonth()]} de ${ahora.getFullYear()}`;

        // 3. Formateamos la hora
        let horas = ahora.getHours();
        let minutos = ahora.getMinutes();
        let segundos = ahora.getSeconds();
        const ampm = horas >= 12 ? 'PM' : 'AM';

        // Convertir a formato de 12 horas
        horas = horas % 12;
        horas = horas ? horas : 12; // La hora '0' debe ser '12'

        // Añadir un cero a la izquierda si es necesario (para que no se vea 9:5:3 sino 09:05:03)
        minutos = minutos < 10 ? '0' + minutos : minutos;
        segundos = segundos < 10 ? '0' + segundos : segundos;
        
        const horaFormateada = `${horas}:${minutos}:${segundos} ${ampm}`;

        // 4. Actualizamos el HTML
        document.getElementById('fecha').textContent = fechaFormateada;
        document.getElementById('hora').textContent = horaFormateada;
    }

    // 5. Llamamos a la función cada segundo
    setInterval(actualizarReloj, 1000);

    // Llamamos a la función una vez al cargar la página para que no haya un segundo de retraso
    actualizarReloj(); 
})();