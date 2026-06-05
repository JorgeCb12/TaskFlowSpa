import { renderHeader } from "../../components/header";
import { navigateTo } from "../../router/router";
import { getCurrentUser } from "../../services/auth.service";
import {
  createTask,
  getTaskById,
  updateTask,
} from "../../services/task.service";

export const renderTaskForm = () => {
  return `
    ${renderHeader()}
    <main class="mx-auto max-w-5xl px-6 py-10">
      <section class="rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-50">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Gestión</p>
        
   
        <h1 class="mt-3 text-4xl font-black tracking-tight text-slate-900" id="form-title">Nueva tarea</h1>
        
        <form id="taskForm" class="mt-8 grid gap-5">
          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700">Título</label>
            <input id="title" type="text" required class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3" />
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700">Descripción</label>
            <textarea id="description" rows="4" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3"></textarea>
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700">Estado</label>
              <select id="status" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3">
                <option value="Pendiente">Pendiente</option>
                <option value="En progreso">En progreso</option>
                <option value="Completada">Completada</option>
              </select>
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700">Fecha límite</label>
              <input id="date" type="date" required class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3" />
            </div>
          </div>

          <div class="flex gap-3 pt-4">
            <button type="submit" class="bg-blue-600 cursor-pointer text-white px-8 py-3 rounded-2xl font-bold">Guardar</button>
            <button type="button" id="btn-cancel" class="border cursor-pointer border-blue-200 text-blue-700 px-8 py-3 rounded-2xl">Cancelar</button>
          </div>
        </form>
      </section>
    </main>
  `;
};

export const setupTaskForm = async () => {
  const user = getCurrentUser();

  const taskForm = document.getElementById("taskForm");
  const titleInput = document.getElementById("title");
  const descriptionInput = document.getElementById("description");
  const statusSelect = document.getElementById("status");
  const dateInput = document.getElementById("date");
  const formTitle = document.getElementById("form-title");
  const taskId = localStorage.getItem("taskId");

  if (taskId) {
    try {
      formTitle.textContent = "Editar Tarea";
      const task = await getTaskById(taskId);

      titleInput.value = task.title;
      descriptionInput.value = task.description;
      statusSelect.value = task.status;
      dateInput.value = task.date;
    } catch (error) {
      console.error(error);
    }
  } else {
    formTitle.textContent = "Nueva tarea";
    taskForm.reset();
  }

  document.getElementById("btn-cancel").addEventListener("click", () => {
    localStorage.removeItem("taskId");
    navigateTo("/tasks");
  });

  taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const taskData = {
      title: titleInput.value.trim(),
      description: descriptionInput.value.trim(),
      status: statusSelect.value,
      date: dateInput.value,
      userId: user.id,
    };

    try {
      if (taskId) {
        await updateTask(taskId, taskData);
        localStorage.removeItem("taskId");
      } else {
        await createTask(taskData);
      }

      navigateTo("/tasks");
    } catch (error) {
      alert("Hubo un error en el servidor al intentar guardar");
      console.error("Error en el submit:", error.message);
    }
  });
};
