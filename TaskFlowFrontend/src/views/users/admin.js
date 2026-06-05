import { renderHeader } from "../../components/header";
import { getCurrentUser } from "../../services/auth.service";
import { getUsers, updateUser } from "../../services/users.service";

export const renderAdmin = () => {
  return `
    ${renderHeader()} <!-- El Header inteligente ya sabe si eres admin -->

    <main class="mx-auto max-w-7xl px-6 py-10">
      <section class="rounded-[2rem] bg-blue-600 px-8 py-10 text-white shadow-xl shadow-blue-200">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Panel de Control</p>
        <h1 class="mt-3 text-4xl font-black tracking-tight tracking-tight">Consola Administrativa</h1>
        <p class="mt-4 max-w-2xl text-blue-50 opacity-90 leading-relaxed">
          Bienvenido al centro de mando. Aquí puedes gestionar los roles y permisos globales de la aplicación.
        </p>
      </section>

      <section class="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <!-- COLUMNA IZQUIERDA: NAVEGACIÓN DE GESTIÓN -->
        <article class="rounded-3xl border border-blue-100 bg-white p-8 shadow-lg shadow-blue-50 h-fit">
          <h2 class="text-xl font-black text-slate-900 tracking-tight">Gestión Operativa</h2>
          <div class="mt-6 grid gap-3">
            <!-- Enlaces SPA: Notar que apuntamos a rutas, no a archivos .html -->
            <button class="text-left rounded-2xl bg-blue-600 px-5 py-4 text-sm font-bold text-white shadow-md shadow-blue-200">
              Listar Usuarios
            </button>
            <a class="rounded-2xl bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-600 hover:bg-blue-50 transition" href="/tasks">
              Monitorizar Tareas Globales
            </a>
            <a class="rounded-2xl bg-slate-50 px-5 py-4 text-sm font-semibold text-slate-600 hover:bg-blue-50 transition" href="/dashboard">
              Volver al Inicio
            </a>
          </div>
        </article>

        <article class="rounded-3xl border border-blue-100 bg-white p-8 shadow-lg shadow-blue-50">
          <div class="flex items-center justify-between border-b border-slate-50 pb-6">
            <h2 class="text-2xl font-black text-slate-900">Base de Usuarios</h2>
            <span class="rounded-full bg-emerald-100 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-700">En Línea</span>
          </div>
          
        
          <div id="users-container" class="mt-6 space-y-4">
             <!-- Los usuarios aparecerán aquí dinámicamente -->
             <p class="text-center py-10 text-slate-400 italic">Sincronizando con base de datos...</p>
          </div>
        </article>
      </section>
    </main>
  `;
};

export const setupAdmin = async () => {
  const container = document.getElementById("users-container");
  const adminMe = getCurrentUser();

  const loadUsersList = async () => {
    try {
      const users = await getUsers();
      container.innerHTML = "";

      users.forEach((user) => {
        container.innerHTML += `
          <div class="group rounded-2xl bg-blue-50 p-5 hover:bg-blue-100 transition-colors border border-transparent hover:border-blue-200">
            <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p class="font-black text-slate-900 text-lg">${user.name} ${user.lastname}</p>
                <p class="text-sm text-slate-500 font-medium">${user.email}</p>
              </div>
              
              <div class="flex items-center gap-3">
                <!-- Distintivo Visual por Rol -->
                <span class="rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest 
                  ${user.role === "ADMIN" ? "bg-amber-100 text-amber-700 shadow-sm border border-amber-200" : "bg-white text-slate-600"}">
                  ${user.role}
                </span>

                <!-- Lógica de Bloqueo: El admin no debe auto-editarse su rango aquí -->
                ${
                  user.id !== adminMe.id
                    ? `
                   <button 
                      data-id="${user.id}" 
                      data-current-role="${user.role}" 
                      class="btn-edit-role rounded-xl border border-blue-200 bg-white px-5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition shadow-sm">
                      Cambiar Rol
                   </button>
                `
                    : '<span class="text-[10px] italic text-slate-400 font-bold px-2 uppercase">Autenticado</span>'
                }
              </div>
            </div>
          </div>
        `;
      });

      attachEvents();
    } catch (error) {
      console.error("Fallo al listar usuarios:", error);
      container.innerHTML = `<p class="text-red-500 text-center font-bold">Error al sincronizar con el servicio.</p>`;
    }
  };

  const attachEvents = () => {
    const buttons = document.querySelectorAll(".btn-edit-role");

    buttons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const userId = btn.dataset.id;
        const currentRole = btn.dataset.currentRole;

        const targetRole = currentRole === "USER" ? "ADMIN" : "USER";

        if (
          confirm(
            `⚠️ ALERTA ADMIN: ¿Confirmas el cambio de rol a [${targetRole}] para este usuario?`,
          )
        ) {
          try {
            await updateUser(userId, { role: targetRole });

            await loadUsersList();
          } catch (error) {
            alert("No se pudo actualizar el permiso.");
          }
        }
      });
    });
  };

  await loadUsersList();
};
