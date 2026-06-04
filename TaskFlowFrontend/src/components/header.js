import { renderRouter } from "../router/router";
import { logout } from "../services/auth.service";

export const renderHeader = ({
  showAuth = false,
  showAdmin = false,
  showLogout = false,
} = {}) => {
  return `
    <header class="border-b border-blue-100 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        
        <a
          class="text-xl font-black text-blue-900"
          href="/"
        >
          TaskFlowSPA 
        </a>

        <nav class="hidden gap-3 md:flex">

          ${
            showAuth
              ? `
                <a
                  class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  href="/login"
                >
                  Login
                </a>

                <a
                  class="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                  href="/register"
                >
                  Registrarse
                </a>
              `
              : `
                <a
                  class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  href="/dashboard"
                >
                  Dashboard
                </a>

                <a
                  class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  href="/tasks"
                >
                  Tareas
                </a>

                <a
                  class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  href="/profile"
                >
                  Perfil
                </a>

                ${
                  showAdmin
                    ? `
                      <a
                        class="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                        href="/admin"
                      >
                        Admin
                      </a>
                    `
                    : ""
                }

                ${
                  showLogout
                    ? `
                      <a  
                        id="logout-btn"
                        class= " rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white"
                        href="/"
                      >
                        Logout
                      </a>
                    `
                    : ""
                }
              `
          }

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

    window.history.pushState(null, null, "/login");
    renderRouter();
  });
};
