import { renderHeader } from "../../components/header";
import { getTasks } from "../../services/task.service";

export const renderTasks = () => {
  return `
    ${renderHeader()}
<main class="mx-auto max-w-6xl px-6 py-10">
  <section
    class="flex flex-col gap-4 rounded-[2rem] bg-blue-600 px-8 py-10 text-white md:flex-row md:items-end md:justify-between"
  >
    <div>
      <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">
        CRUD de tareas
      </p>
      <h1 class="mt-3 text-4xl font-black tracking-tight">Mis tareas</h1>
      <p class="mt-4 max-w-2xl text-blue-50">
        Vista principal para listar, editar y eliminar las tareas del usuario
        autenticado.
      </p>
    </div>
    <a
      class="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50"
      href="/tasks/new"
    >
      Crear tarea
    </a>
  </section>

  <section class="mt-8 grid gap-4">
    <article
      class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50"
    >
      <div
        class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"
      >
        <div>
          <p
          id="taskStatus"
            class="text-xs font-bold uppercase tracking-[0.25em] text-blue-600"
          >
          
          </p>
          <h2 id="taskTitle" class="mt-2 text-2xl font-bold text-slate-900">
            
          </h2>
          <p id="taskDescription" class="mt-3 max-w-2xl text-slate-600">
           
          </p>
        </div>
        <div class="flex gap-3">
          <a
            class="rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            href="/tasks/edit/1"
            >Editar</a
          >
          <a
            class="rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            href="/tasks/1"
            >Eliminar</a
          >
        </div>
      </div>
    </article>
  </section>
</main>

    `;
};

export const setupTask = () => {
  const taskStatus = document.getElementById("taskStatus");
  const taskTitle = document.getElementById("taskTitle");
  const taskDescription = document.getElementById("taskDescription");

  const tasks = getTasks();
  const task = tasks[0]; // Solo para demo, luego se implementará la lógica para obtener la tarea específica

  taskStatus && (taskStatus.textContent = task.status);
  taskTitle && (taskTitle.textContent = task.title);
  taskDescription && (taskDescription.textContent = task.description);
};
