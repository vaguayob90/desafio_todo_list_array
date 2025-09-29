// DOMContentLoaded: es el evento que se dispara al cargar la pagina
document.addEventListener('DOMContentLoaded', () => {
  // Array inicial de tareas
  let tareas = [
    { id: 1, descripcion: "Comprar víveres para la semana", completado: false },
    { id: 2, descripcion: "Terminar informe de proyecto X", completado: true },
    { id: 3, descripcion: "Llamar al cliente X para seguimiento", completado: true },
    { id: 4, descripcion: "Terminar informe de proyecto Y", completado: false },
    { id: 5, descripcion: "Llamar al cliente Y para seguimiento", completado: false }
  ];

  let nextId = tareas.length > 0 ? Math.max(...tareas.map(t => t.id)) + 1 : 1;

  // Referencias a elementos del DOM
  const nuevaTareaInput = document.getElementById('nuevaTareaInput');
  const agregarTareaBtn = document.getElementById('agregarTareaBtn');
  const listaTareas = document.getElementById('listaTareas');
  const totalTareasSpan = document.getElementById('totalTareas');
  const tareasRealizadasSpan = document.getElementById('tareasRealizadas');

  // Función para renderizar las tareas en la lista
  function renderizarTareas() {
    listaTareas.innerHTML = ''; // Limpiar lista actual

    tareas.forEach(tarea => {
      const listItem = document.createElement('li');
      listItem.classList.add('list-group-item');
      if (tarea.completado) {
        listItem.classList.add('tarea-completada');
      }

      listItem.innerHTML = `
        <div class="d-flex align-items-center flex-grow-1">
          <span class="badge bg-secondary me-3">${tarea.id}</span>
          <span class="detalle-tarea flex-grow-1">${tarea.descripcion}</span>
        </div>
        <div>
          <button class="btn btn-sm ${tarea.completado ? 'btn-warning' : 'btn-success'}" data-id="${tarea.id}" data-action="toggle">
            ${tarea.completado ? 'Desmarcar' : 'Completar'}
          </button>
          <button class="btn btn-danger btn-sm" data-id="${tarea.id}" data-action="eliminar">
            Eliminar
          </button>
        </div>
      `;
      listaTareas.appendChild(listItem);
    });

    actualizarContadores();
  }

  // Función para actualizar los contadores de tareas
  function actualizarContadores() {
    totalTareasSpan.textContent = tareas.length;
    const realizadas = tareas.filter(tarea => tarea.completado).length;
    tareasRealizadasSpan.textContent = realizadas;
  }

  // Evento para agregar una nueva tarea
  agregarTareaBtn.addEventListener('click', () => {
    const descripcion = nuevaTareaInput.value.trim();
    if (descripcion) {
      tareas.push({ id: nextId, descripcion: descripcion, completado: false });
      nextId++;
      nuevaTareaInput.value = ''; // Limpiar input
      renderizarTareas();
    } else {
      alert('Por favor, ingresa una descripción para la tarea.');
    }
  });

  // Evento para eliminar o cambiar estado de la tarea (delegación de eventos)
  listaTareas.addEventListener('click', (e) => {
    const target = e.target;
    const taskId = parseInt(target.dataset.id);
    const action = target.dataset.action;

    if (action === 'eliminar') {
      tareas = tareas.filter(tarea => tarea.id !== taskId);
      renderizarTareas();
    } else if (action === 'toggle') {
      const tareaIndex = tareas.findIndex(tarea => tarea.id === taskId);
      if (tareaIndex !== -1) {
        tareas[tareaIndex].completado = !tareas[tareaIndex].completado;
        renderizarTareas();
      }
    }
  });

  // Renderizar tareas iniciales al cargar la página
  renderizarTareas();
});