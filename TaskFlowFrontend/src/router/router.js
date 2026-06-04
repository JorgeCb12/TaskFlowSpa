import { notFoundView, routes } from "./routes.js";
import { getCurrentUser } from "../services/auth.service.js";
import { setupHeader } from "../components/header.js";

export const renderRouter = () => {
  const app = document.getElementById("app");

  const currentPath = window.location.pathname;

  const route = routes[currentPath];

  const currentUser = getCurrentUser();

  if (!route || !route.render) {
    app.innerHTML = notFoundView();
    return;
  }

  if (route.isPrivate && !currentUser) {
    window.history.pushState(null, null, "/login");
    renderRouter();
    return;
  }

  if (route.requiredRole && currentUser.role !== route.requiredRole) {
    window.history.pushState(null, null, "/dashboard");
    renderRouter();
    return;
  }

  if (
    currentUser &&
    (currentPath === "/login" || currentPath === "/register")
  ) {
    window.history.pushState(null, null, "/dashboard");
    renderRouter();
    return;
  }

  app.innerHTML = route.render();

  setupHeader();

  if (route.setup) {
    route.setup();
  }
};

export const initRouter = () => {
  document.body.addEventListener("click", (event) => {
    const target = event.target.closest("a");
    if (target) {
      event.preventDefault();
      const href = target.getAttribute("href");
      window.history.pushState(null, null, href);
      renderRouter();
    }
  });

  window.addEventListener("popstate", renderRouter);

  renderRouter();
};
