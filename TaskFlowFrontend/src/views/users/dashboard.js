import { renderHeader } from "../../components/header";
import { navigateTo } from "../../router/router";
import { getCurrentUser } from "../../services/auth.service";
import { getTasks } from "../../services/task.service";

export const renderDashboard = () => {
  const currentUser = getCurrentUser();

  return `    
  ${renderHeader()} 
  <main class="mx-auto max-w-6xl px-6 py-10">
    <section class="rounded-[2rem] bg-blue-600 px-8 py-10 text-white shadow-xl shadow-blue-200">
      <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Portal Personal</p>
      <h1 class="mt-3 text-4xl font-black tracking-tight tracking-tight">
        Hola de nuevo, ${currentUser?.name || "Usuario"}.
      </h1>
      <p class="mt-4 max-w-2xl text-blue-50 opacity-90 leading-relaxed">
        Aquí tienes el resumen de tu flujo de trabajo para hoy. Sigue cumpliendo tus objetivos.
      </p>
    </section>

    <!-- MÉTRICAS INYECTADAS POR SETUP -->
    <section id="quick-access" class="mt-8 grid gap-4 md:grid-cols-3"></section>

    <section class="mt-8">
      <article class="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg shadow-blue-50">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-bold text-slate-900">Panel de Control</h2>
          <a class="text-sm font-bold text-blue-700 hover:text-blue-500 transition" href="/tasks">Ver Listado Completo →</a>
        </div>
        
        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          
          <button id="dashboard-new-task" class="text-left cursor-pointer group rounded-3xl bg-blue-50 p-6 transition hover:bg-blue-600">
            <p class="text-sm font-bold text-blue-600 group-hover:text-blue-200">Operaciones</p>
            <h3 class="mt-1 text-lg font-black text-slate-900 group-hover:text-white">Nueva Tarea</h3>
          </button>

          <a class="group rounded-3xl bg-slate-50 p-6 transition hover:bg-slate-800" href="/profile">
            <p class="text-sm font-bold text-slate-500 group-hover:text-slate-400">Preferencias</p>
            <h3 class="mt-1 text-lg font-black text-slate-900 group-hover:text-white">Ajustes del Perfil</h3>
          </a>
        </div>
      </article>
    </section>
  </main>
  `;
};

export const setupDashboard = async () => {
  const quickAccessContainer = document.getElementById("quick-access");
  const newTaskBtn = document.getElementById("dashboard-new-task");

  const user = getCurrentUser();

  const todayDate = new Date().toISOString().split("T")[0];

  if (newTaskBtn) {
    newTaskBtn.addEventListener("click", () => {
      localStorage.removeItem("taskId");
      navigateTo("/tasks/new");
    });
  }

  try {
    const tasks = await getTasks(user.id);

    const activeTasks = tasks.filter((t) => t.status !== "Completada").length;
    const completedCount = tasks.filter(
      (t) => t.status === "Completada",
    ).length;
    const pendingToday = tasks.filter(
      (t) => t.status !== "Completada" && t.date === todayDate,
    ).length;

    quickAccessContainer.innerHTML = `
      <article class="rounded-3xl border border-blue-50 bg-white p-8 shadow-md border-t-4 border-t-blue-500">
        <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">Activas Ahora</p>
        <p class="mt-4 text-5xl font-black text-slate-900">${activeTasks}</p>
      </article>
      <article class="rounded-3xl border border-blue-50 bg-white p-8 shadow-md border-t-4 border-t-emerald-500">
        <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">Éxitos Totales</p>
        <p class="mt-4 text-5xl font-black text-emerald-600">${completedCount}</p>
      </article>
      <article class="rounded-3xl border border-blue-50 bg-white p-8 shadow-md border-t-4 border-t-amber-500">
        <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">Límite para Hoy</p>
        <p class="mt-4 text-5xl font-black text-slate-900">${pendingToday}</p>
      </article>
    `;
  } catch (error) {
    console.error("Error Dashboard:", error);
    quickAccessContainer.innerHTML = `<p class="text-red-500">Error de sincronización API.</p>`;
  }
};
