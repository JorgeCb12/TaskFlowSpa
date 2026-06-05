import { navigateTo } from "../router/router";
import { getCurrentUser, logout } from "../services/auth.service";

export const renderHeader = () => {
  const user = getCurrentUser();

  const authLinks = `
    <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/login">Login</a>
    <a class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700" href="/register">Registrarse</a>
  `;

  const userLinks = `
    <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/dashboard">Dashboard</a>
    <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/tasks">Tareas</a>
    <a class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700" href="/profile">Perfil</a>
    
    ${
      user?.role === "ADMIN"
        ? `<a class="rounded-full px-4 py-2 text-sm font-semibold text-amber-600 hover:bg-amber-50" href="/admin">Panel Admin</a>`
        : ""
    }

    <button id="logout-btn" class="ml-2 cursor-pointer rounded-full bg-red-100 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-200 transition">
      Cerrar Sesión
    </button>
  `;

  return `
    <header class="border-b border-blue-100 bg-white/90 backdrop-blur sticky top-0 z-50">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        <a class="text-xl font-black text-blue-900 tracking-tight" href="/">
          TaskFlow<span class="text-blue-500">SPA</span> 
        </a>

        <nav class="flex items-center gap-2">
          ${user ? userLinks : authLinks}
        </nav>

      </div>
    </header>
  `;
};

export const setupHeader = () => {
  const logoutBtn = document.getElementById("logout-btn");

  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", (event) => {
    event.preventDefault();

    logout();

    navigateTo("/login");
  });
};
