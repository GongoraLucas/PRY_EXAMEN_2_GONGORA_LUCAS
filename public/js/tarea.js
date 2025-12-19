var tareas = [
  {
    titulo: "Estudiar JS",
    estado: true,
  },
  {
    titulo: "Hacer deber",
    estado: false,
  },
  {
    titulo: "Leer",
    estado: true,

  },
  {
    titulo: "Leer2",
    estado: true,

  },
  {
    titulo: "Leer3",
    estado: false,

  },
];

var completadas = 0;
var pendientes = 0;

var tabla  = document.querySelector("table tbody")
var btn_cargar  = document.getElementById("btn_cargar");

function mostrarTareas() {
  tareas.forEach((tarea) => {
    var row = document.createElement("tr");
    var colTitulo = document.createElement("td");
    var colEstado = document.createElement("td");
    colTitulo.textContent = tarea.titulo;
    colEstado.textContent = tarea.estado ? "Completado" : "Pendiente";

    row.appendChild(colTitulo);
    row.appendChild(colEstado);

    tabla.appendChild(row);

    
  });
}

function contarCompletadas() {

    completadas = tareas.filter(tarea => tarea.estado  == true).length;
    
    txt_resultado_completado = document.getElementById("txt_resultado_completado");
    txt_resultado_completado.textContent  =completadas;
}

function contarPendientes() {
    pendientes = tareas.filter(tarea => tarea.estado  == false).length;

    txt_resultado_prendiente = document.getElementById("txt_resultado_pendiente");
    txt_resultado_prendiente.textContent = pendientes;
}


mostrarTareas();


btn_cargar.addEventListener("click",function(event){
    contarCompletadas();
    contarPendientes();
})
