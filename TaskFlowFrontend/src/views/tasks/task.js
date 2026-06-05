import { renderHeader } from "../../components/header";
import { navigateTo } from "../../router/router";
import { getCurrentUser } from "../../services/auth.service";
import { deleteTask, getTasks } from "../../services/task.service";
import { getUsers } from "../../services/users.service";

export const renderTasks = () => {
  const user = getCurrentUser();
  const isAdmin = user?.role === "ADMIN";

  return `
    ${renderHeader()}
    <main class="mx-auto max-w-6xl px-6 py-10">
      <section class="flex flex-col gap-4 rounded-[2rem] ${isAdmin ? "bg-slate-800" : "bg-blue-600"} px-8 py-10 text-white md:flex-row md:items-center md:justify-between shadow-xl">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.3em] ${isAdmin ? "text-amber-400" : "text-blue-100"}">
            ${isAdmin ? "Panel de Supervisión Global" : "Mi Espacio Personal"}
          </p>
          <h1 class="mt-2 text-4xl font-black tracking-tight">
            ${isAdmin ? "Monitor General de Tareas" : "Mis Actividades"}
          </h1>
        </div>
        
    
        <button id="btn-add-task" class="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-white px-8 py-3 text-sm font-bold ${isAdmin ? "text-slate-900" : "text-blue-700"} hover:bg-opacity-90 transition transform hover:scale-105">
          Nueva Tarea
        </button>
      </section>

      <section id="tasksContainer" class=" cursor-pointer mt-8 grid gap-4"></section>
    </main>
  `;
};

export const setupTask = async () => {
  const user = getCurrentUser();
  const container = document.getElementById("tasksContainer");
  const isAdmin = user?.role === "ADMIN";

  document.getElementById("btn-add-task").addEventListener("click", () => {
    localStorage.removeItem("taskId");
    navigateTo("/tasks/new");
  });

  try {
    let tasks = [];
    let usersMap = {};

    if (isAdmin) {
      const [allTasks, allUsers] = await Promise.all([getTasks(), getUsers()]);
      tasks = allTasks;
      allUsers.forEach((u) => {
        usersMap[u.id] = `${u.name} ${u.lastname}`;
      });
    } else {
      tasks = await getTasks(user.id);
    }

    if (tasks.length === 0) {
      container.innerHTML = `<p class="text-center py-20 text-slate-400 italic">No se encontraron registros.</p>`;
      return;
    }

    container.innerHTML = "";
    tasks.forEach((task) => {
      const ownerName = isAdmin
        ? usersMap[task.userId] || "Usuario Desconocido"
        : "Mía";
      container.innerHTML += `
        <article class="rounded-3xl border border-blue-50 bg-white p-6 shadow-md transition hover:border-blue-300">
          <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <div class="flex flex-wrap gap-2 mb-3">
                  <span class="px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${task.status === "Completada" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}">${task.status}</span>
                  ${isAdmin ? `<span class="px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-blue-50 text-blue-600 border border-blue-100">Dueño: ${ownerName}</span>` : ""}
              </div>
              <h2 class="text-2xl font-bold text-slate-900 tracking-tight">${task.title}</h2>
              <p class="mt-2 text-slate-600 text-sm">${task.description || "Sin descripción."}</p>
            </div>

            <div class="flex gap-2">
              <button data-id="${task.id}" class="btn-edit cursor-pointer rounded-xl border border-blue-100 px-4 py-2 text-xs font-bold text-blue-600 hover:bg-blue-600 hover:text-white transition">Editar</button>
              <button data-id="${task.id}" class="btn-delete cursor-pointer rounded-xl border border-red-50 px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white transition">Borrar</button>
            </div>
          </div>
        </article>`;
    });

    setupDeleteActions();
    setupEditActions();
  } catch (error) {
    container.innerHTML = `<p class="text-red-500">Error al sincronizar datos.</p>`;
  }
};

const setupDeleteActions = () => {
  const buttons = document.querySelectorAll(".btn-delete");

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!confirm("¿Deseas eliminar permanentemente esta tarea?")) return;

      const id = btn.dataset.id;
      try {
        await deleteTask(id);
        await setupTask();
      } catch (error) {
        console.error("Error al borrar:", error.message);
      }
    });
  });
};

const setupEditActions = () => {
  const buttons = document.querySelectorAll(".btn-edit");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;

      localStorage.setItem("taskId", id);

      navigateTo("/tasks/new");
    });
  });
};
