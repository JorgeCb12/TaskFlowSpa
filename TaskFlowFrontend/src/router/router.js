import { notFoundView, routes } from "./routes.js";
import { getCurrentUser } from "../services/auth.service.js";
import { setupHeader } from "../components/header.js";

export const renderRouter = () => {
  const app = document.getElementById("app");
  const currentPath = window.location.pathname;
  const route = routes[currentPath];
  const currentUser = getCurrentUser();

  // 1. Manejo de error 404 (Vista no encontrada)
  if (!route || !route.render) {
    app.innerHTML = notFoundView();
    return;
  }

  // 2. MIDDLEWARE DE PROTECCIÓN (Rutas privadas)
  if (route.isPrivate && !currentUser) {
    navigateTo("/login");
    return;
  }

  // 3. MIDDLEWARE DE ROLES (RBAC)
  if (route.requiredRole && currentUser?.role !== route.requiredRole) {
    navigateTo("/dashboard");
    return;
  }

  // 4. EVITAR LOGIN/REGISTER SI YA ESTÁ LOGUEADO
  if (
    currentUser &&
    (currentPath === "/login" || currentPath === "/register")
  ) {
    navigateTo("/dashboard");
    return;
  }

  // 5. RENDERIZADO FINAL
  app.innerHTML = route.render();

  setupHeader();

  if (route.setup) {
    route.setup();
  }
};

//FUNCIÓN AUXILIAR DE NAVEGACIÓN (Clean Navigation)
export const navigateTo = (path) => {
  if (window.location.pathname !== path) {
    window.history.pushState(null, null, path);
    renderRouter();
  }
};

export const initRouter = () => {
  // DELEGACIÓN DE EVENTOS GLOBAL PARA ENLACES <a>
  document.body.addEventListener("click", (event) => {
    const target = event.target.closest("a");

    if (
      target &&
      target.getAttribute("href")?.startsWith("/") &&
      !target.target
    ) {
      event.preventDefault();
      const href = target.getAttribute("href");
      navigateTo(href);
    }
  });

  window.addEventListener("popstate", renderRouter);

  renderRouter();
};
