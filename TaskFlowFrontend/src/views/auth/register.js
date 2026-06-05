import { navigateTo } from "../../router/router";
import { createUser, getUsers } from "../../services/users.service";

export const renderRegister = () => {
  return `
  <main class="grid min-h-screen lg:grid-cols-[0.95fr_1.05fr]">

    <section class="hidden border-r border-blue-100 bg-blue-600 p-10 text-white lg:flex lg:flex-col lg:justify-between">
      <a class="text-xl font-black tracking-tight" href="/">TaskFlowSPA</a>
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Nuevo usuario</p>
        <h1 class="mt-4 text-5xl font-black tracking-tight">Crea tu cuenta y empieza a organizar tu flujo.</h1>
        <p class="mt-5 max-w-md text-lg leading-8 text-blue-50">Gestiona tus tareas de manera profesional con roles definidos y persistencia de datos.</p>
      </div>
      <p class="text-sm text-blue-100 italic">Módulo de Autenticación SPA</p>
    </section>

  
    <section class="flex items-center justify-center px-6 py-10">
      <div class="w-full max-w-xl rounded-[2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-100/70">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Registro</p>
            <h2 class="mt-2 text-3xl font-black text-slate-900">Crear cuenta</h2>
          </div>
          <a class="rounded-full border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition" href="/login">Ya tengo cuenta</a>
        </div>

        <!-- Mensaje de estado dinámico -->
        <div id="status-message" class="hidden mt-6 p-4 rounded-2xl border text-sm font-medium"></div>

        <form id="register-form" class="mt-8 grid gap-5">
          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="register-name">Nombre</label>
              <input id="register-name" type="text" placeholder="Ana" required
                class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none transition" />
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="register-lastname">Apellido</label>
              <input id="register-lastname" type="text" placeholder="Torres" required
                class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none transition" />
            </div>
          </div>

          <div>
            <label class="mb-2 block text-sm font-medium text-slate-700" for="register-email">Correo</label>
            <input id="register-email" type="email" placeholder="usuario@taskflow.com" required
              class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none transition" />
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="register-password">Contraseña</label>
              <input id="register-password" type="password" placeholder="Crea una contraseña" required minlength="6"
                class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none transition" />
            </div>
            <div>
              <label class="mb-2 block text-sm font-medium text-slate-700" for="register-role">Rol inicial</label>
              <select id="register-role" class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none">
                <option value="USER">Usuario (Estándar)</option>
                <option value="ADMIN">Administrador</option>
              </select>
            </div>
          </div>

          <button type="submit" class="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-500 shadow-lg shadow-blue-200 transition">
            Finalizar Registro
          </button>
        </form>
      </div>
    </section>
  </main>
  `;
};

export const setupRegister = () => {
  const form = document.getElementById("register-form");
  const msgBox = document.getElementById("status-message");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const newUser = {
      name: document.getElementById("register-name").value.trim(),
      lastname: document.getElementById("register-lastname").value.trim(),
      email: document
        .getElementById("register-email")
        .value.trim()
        .toLowerCase(),
      password: document.getElementById("register-password").value.trim(),
      role: document.getElementById("register-role").value,
    };

    try {
      const existingUsers = await getUsers();
      if (existingUsers.some((u) => u.email === newUser.email)) {
        showStatus("Este correo ya está registrado.", "error");
        return;
      }

      const result = await createUser(newUser);

      if (result) {
        showStatus("¡Cuenta creada con éxito! Redirigiendo...", "success");
        form.reset();

        setTimeout(() => navigateTo("/login"), 2000);
      }
    } catch (error) {
      showStatus(`Error en el registro: ${error.message}`, "error");
    }
  });

  const showStatus = (text, type) => {
    msgBox.textContent = text;
    msgBox.className = `mt-6 p-4 rounded-2xl border text-sm font-medium ${
      type === "success"
        ? "bg-emerald-50 border-emerald-100 text-emerald-800"
        : "bg-red-50 border-red-100 text-red-800"
    }`;
    msgBox.classList.remove("hidden");
  };
};
