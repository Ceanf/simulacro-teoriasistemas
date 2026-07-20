//============================================
// SIMULADOR EXAMEN FINAL
// TEORÍA DE SISTEMAS
//============================================


//==============================
// PREGUNTAS
//==============================

const preguntas = [

"Se refiere al paradigma que busca comprender los sistemas complejos descomponiéndolos en sus partes constituyentes.",

"Es una teoría que busca comprender una entidad de manera holística considerando las relaciones entre sus componentes.",

"Conjunto de elementos interrelacionados que trabajan juntos para lograr un objetivo común.",

"Describe la tendencia natural de los sistemas hacia el desorden y desgaste sin aporte externo de energía.",

"Es el principio de los sistemas que permite mantener un equilibrio interno frente a cambios externos.",

"Proceso mediante el cual una organización define su dirección futura y las acciones necesarias para alcanzarla.",

"Dentro del análisis FODA ¿cuáles son los factores internos?",

"Teoría administrativa basada en planificación, organización, dirección y control.",

"Es una situación que se desvía de lo esperado generando incertidumbre y necesidad de solución.",

"Problemas bien definidos que poseen soluciones técnicas y objetivas.",

"Metodología utilizada para resolver problemas estructurados mediante etapas claramente definidas.",

"Primera etapa de la metodología Hall y Jenkins.",

"Metodología utilizada para resolver problemas donde intervienen factores humanos y múltiples perspectivas.",

"Autor de la Metodología de Sistemas Suaves.",

"Es un enfoque estructurado para abordar problemas suaves considerando la perspectiva de los actores involucrados.",

"Herramienta visual utilizada para analizar un problema desde seis perspectivas.",

"En la Cruz de Malta representa quién se beneficia del sistema.",

"En la Cruz de Malta representa quién ejecuta las actividades del sistema.",

"En la Cruz de Malta representa el cambio que realiza el sistema.",

"En la Cruz de Malta representa las creencias y valores que justifican el sistema.",

"En la Cruz de Malta representa quién tiene autoridad para modificar o eliminar el sistema.",

"En la Cruz de Malta representa los factores externos que limitan el funcionamiento del sistema.",

"Son estructuras genéricas de retroalimentación que aparecen repetidamente en diferentes sistemas.",

"Arquetipo donde una solución rápida genera consecuencias negativas a largo plazo.",

"Arquetipo donde varias personas utilizan excesivamente un recurso compartido hasta agotarlo.",

"Representación gráfica de un sistema dinámico mediante niveles, flujos y variables auxiliares.",

"Elemento del Diagrama de Forrester que representa las acumulaciones.",

"Elemento del Diagrama de Forrester que representa las tasas de entrada o salida.",

"Son sistemas cuya evolución se describe mediante ecuaciones diferenciales de primer orden.",

"Tipo de retroalimentación que amplifica los cambios produciendo crecimiento continuo."

];



//=================================
// RESPUESTAS CORRECTAS
//=================================

const respuestasCorrectas = [

["metodo reduccionista","reduccionismo"],

["teoria general de sistemas","tgs"],

["sistema"],

["entropia"],

["homeostasis"],

["planeamiento estrategico"],

["fortalezas y debilidades","fortalezas debilidades"],

["teoria clasica","henry fayol","fayol"],

["problema"],

["problemas duros","problema duro"],

["hall y jenkins"],

["definicion del problema"],

["metodologia de sistemas suaves","ssm"],

["peter checkland","checkland"],

["metodologia de wilson","wilson"],

["cruz de malta"],

["cliente"],

["actor"],

["transformacion"],

["weltanschauung","vision del mundo"],

["propietario","owner"],

["restricciones"],

["arquetipos dinamicos","arquetipos"],

["desplazamiento de la carga"],

["tragedia del comun"],

["diagrama de forrester"],

["niveles","stocks"],

["flujos","rates"],

["sistemas dinamicos de primer orden"],

["retroalimentacion positiva"]

];



//=================================
// VARIABLES
//=================================

let indice = 0;

let respuestasUsuario = new Array(30).fill("");

let tiempo = 1800;

//============================================
// MOSTRAR PREGUNTA
//============================================

function mostrarPregunta() {

    // Mostrar texto de la pregunta
    document.getElementById("textoPregunta").innerText =
        preguntas[indice];

    // Mostrar respuesta guardada
    document.getElementById("respuesta").value =
        respuestasUsuario[indice];

    // Actualizar contador
    document.getElementById("contador").innerHTML =
        `Pregunta ${indice + 1} de ${preguntas.length}`;

    // Barra de progreso
    let progreso = ((indice + 1) / preguntas.length) * 100;

    document.getElementById("barra").style.width =
        progreso + "%";

    document.getElementById("barra").innerHTML =
        Math.round(progreso) + "%";

    // Deshabilitar botones
    document.getElementById("anterior").disabled =
        indice === 0;

    document.getElementById("siguiente").disabled =
        indice === preguntas.length - 1;

}



//============================================
// GUARDAR RESPUESTA
//============================================

function guardarRespuesta(){

    respuestasUsuario[indice] =
        document.getElementById("respuesta").value;

}



//============================================
// SIGUIENTE
//============================================

function siguientePregunta(){

    guardarRespuesta();

    if(indice < preguntas.length-1){

        indice++;

        mostrarPregunta();

    }

}



//============================================
// ANTERIOR
//============================================

function anteriorPregunta(){

    guardarRespuesta();

    if(indice>0){

        indice--;

        mostrarPregunta();

    }

}



//============================================
// ENTER = SIGUIENTE
//============================================

document.addEventListener("DOMContentLoaded",()=>{

    mostrarPregunta();

    document
    .getElementById("respuesta")
    .addEventListener("keydown",function(e){

        if(e.key==="Enter" && !e.shiftKey){

            e.preventDefault();

            siguientePregunta();

        }

    });

});

//============================================
// CRONÓMETRO
//============================================

function iniciarCronometro() {

    const intervalo = setInterval(() => {

        tiempo--;

        let minutos = Math.floor(tiempo / 60);
        let segundos = tiempo % 60;

        minutos = minutos < 10 ? "0" + minutos : minutos;
        segundos = segundos < 10 ? "0" + segundos : segundos;

        document.getElementById("tiempo").innerHTML =
            minutos + ":" + segundos;

        if (tiempo <= 0) {

            clearInterval(intervalo);

            alert("⏰ El tiempo terminó.");

            finalizarExamen();

        }

    }, 1000);

}



//============================================
// QUITAR TILDES
//============================================

function limpiarTexto(texto){

    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .trim();

}



//============================================
// VALIDAR RESPUESTA
//============================================

function esCorrecta(respuestaUsuario,respuestas){

    respuestaUsuario = limpiarTexto(respuestaUsuario);

    for(let correcta of respuestas){

        if(respuestaUsuario===limpiarTexto(correcta)){

            return true;

        }

    }

    return false;

}



//============================================
// FINALIZAR EXAMEN
//============================================

function finalizarExamen(){

    guardarRespuesta();

    let aciertos = 0;

    let detalle = "";

    for(let i=0;i<preguntas.length;i++){

        const correcta = esCorrecta(

            respuestasUsuario[i],

            respuestasCorrectas[i]

        );

        if(correcta){

            aciertos++;

        }else{

            detalle += `

            <div class="alert alert-danger mt-3">

            <h5>Pregunta ${i+1}</h5>

            <p><b>Pregunta:</b><br>${preguntas[i]}</p>

            <p>

            <b>Tu respuesta:</b><br>

            ${respuestasUsuario[i] || "<i>Sin responder</i>"}

            </p>

            <p>

            <b>Respuesta correcta:</b>

            ${respuestasCorrectas[i][0]}

            </p>

            </div>

            `;

        }

    }

    const nota=((aciertos/30)*20).toFixed(1);

    const porcentaje=((aciertos/30)*100).toFixed(0);

    let color="danger";
    let mensaje="Necesitas estudiar más.";

    if(nota>=18){

        color="success";
        mensaje="🏆 ¡Excelente! Estás listo para el examen.";

    }
    else if(nota>=15){

        color="primary";
        mensaje="👏 Muy buen trabajo.";

    }
    else if(nota>=11){

        color="warning";
        mensaje="⚠️ Aprobaste, pero aún debes repasar.";

    }

    document.getElementById("resultado").innerHTML=`

    <div class="alert alert-${color} mt-5">

        <h2>${mensaje}</h2>

        <hr>

        <h4>Aciertos: ${aciertos} / 30</h4>

        <h4>Porcentaje: ${porcentaje}%</h4>

        <h2>Nota Final: ${nota}</h2>

    </div>

    ${detalle}

    <div class="text-center mt-5">

        <button
        class="btn btn-success btn-lg"
        onclick="location.reload()">

        🔄 Volver a Intentar

        </button>

    </div>

    `;

    window.scrollTo({

        top:document.body.scrollHeight,

        behavior:"smooth"

    });

}



//============================================
// INICIAR
//============================================

document.addEventListener("DOMContentLoaded",()=>{

    mostrarPregunta();

    iniciarCronometro();

});