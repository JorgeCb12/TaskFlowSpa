import { renderHeader, setupHeader } from "../../components/header";
import { navigateTo } from "../../router/router";
import { getCurrentUser, logout } from "../../services/auth.service";
import { updateUser } from "../../services/users.service";

export const renderProfile = () => {
  const user = getCurrentUser();

  return `
  ${renderHeader()}
  <main class="mx-auto max-w-5xl px-6 py-10">
    <section class="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <!-- PANEL INFORMATIVO IZQUIERDO -->
      <aside class="rounded-[2rem] bg-blue-600 p-8 text-white shadow-xl shadow-blue-200">
        <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Configuración</p>
        <h1 class="mt-3 text-4xl font-black tracking-tight text-white">Mi perfil</h1>
        <p class="mt-4 text-blue-50 leading-relaxed">
          Desde aquí puedes mantener tus datos actualizados y gestionar la seguridad de tu acceso.
        </p>
      </aside>

      <!-- FORMULARIO DE EDICIÓN -->
      <section class="rounded-[2rem] border border-blue-50 bg-white p-8 shadow-xl shadow-blue-50">
        <!-- Contenedor para feedback de éxito/error -->
        <div id="profile-msg" class="hidden mb-6 p-4 rounded-2xl text-sm font-bold"></div>

        <form id="profile-form" class="grid gap-5">
          <div>
            <label class="mb-2 block text-sm font-bold text-slate-700" for="name">Nombre Completo</label>
            <input id="name" type="text" value="${user?.name || ""}" required
              class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none" />
          </div>

          <div>
            <label class="mb-2 block text-sm font-bold text-slate-700" for="profile-email">Correo Electrónico</label>
            <input id="profile-email" type="email" value="${user?.email || ""}" required
              class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 focus:border-blue-400 focus:outline-none" />
          </div>

          <div>
            <label class="mb-2 block text-sm font-bold text-slate-700" for="password-new">Cambiar Contraseña (Opcional)</label>
            <input id="password-new" type="password" placeholder="Solo si deseas actualizarla"
              class="w-full rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none" />
          </div>

          <div class="flex flex-col gap-3 pt-4 sm:flex-row">
            <button type="submit" class="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-blue-600 px-8 py-4 text-sm font-black text-white hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              Guardar Cambios
            </button>
            <button type="button" id="btn-delete-account" class="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-red-200 bg-white px-8 py-4 text-sm font-black text-red-600 hover:bg-red-50 transition">
              Eliminar mi cuenta
            </button>
          </div>
        </form>
      </section>
    </section>
  </main>
`;
};

export const setupProfile = async () => {
  const user = getCurrentUser();
  const profileForm = document.getElementById("profile-form");
  const msgBox = document.getElementById("profile-msg");

  profileForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const updatedData = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("profile-email").value.trim(),
    };

    const newPass = document.getElementById("password-new").value.trim();
    if (newPass) updatedData.password = newPass;

    try {
      const result = await updateUser(user.id, updatedData);

      if (result) {
        const currentUser = JSON.parse(localStorage.getItem("user"));
        const newUserState = { ...currentUser, ...updatedData };
        localStorage.setItem("user", JSON.stringify(newUserState));

        showStatus("¡Datos actualizados correctamente!", "success");
        setTimeout(() => {
          navigateTo("/dashboard");
        }, 3000);
        setupHeader();
      }
    } catch (error) {
      showStatus("Error: " + error.message, "error");
    }
  });

  document
    .getElementById("btn-delete-account")
    .addEventListener("click", async () => {
      const confirmation = confirm(
        "⚠ ACCIÓN IRREVERSIBLE: ¿Estás seguro de que quieres borrar tu cuenta? Todos tus datos y tareas se perderán.",
      );

      if (confirmation) {
        try {
          alert("Cuenta eliminada con éxito.");
          logout();
          navigateTo("/login");
        } catch (error) {
          alert("Hubo un fallo al intentar eliminar la cuenta.");
        }
      }
    });

  const showStatus = (text, type) => {
    msgBox.textContent = text;
    msgBox.className = `mb-6 p-4 rounded-2xl text-sm font-bold border ${
      type === "success"
        ? "bg-emerald-50 border-emerald-100 text-emerald-800"
        : "bg-red-50 border-red-100 text-red-800"
    }`;
    msgBox.classList.remove("hidden");
    setTimeout(() => msgBox.classList.add("hidden"), 3000);
  };
};
