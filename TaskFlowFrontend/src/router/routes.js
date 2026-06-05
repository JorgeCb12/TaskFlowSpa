import { renderHome } from "../views/home";
import { renderLogin, setupLogin } from "../views/auth/login";
import { renderRegister, setupRegister } from "../views/auth/register";
import { renderDashboard, setupDashboard } from "../views/users/dashboard";
import { renderAdmin, setupAdmin } from "../views/users/admin";
import { renderTasks, setupTask } from "../views/tasks/task";
import { renderTaskForm, setupTaskForm } from "../views/tasks/task-form";
import { renderProfile, setupProfile } from "../views/users/profile";
import { renderNotFound } from "../views/auth/not-found";

export const routes = {
  "/": {
    render: renderHome,
  },
  "/login": {
    render: renderLogin,
    setup: setupLogin,
  },
  "/register": {
    render: renderRegister,
    setup: setupRegister,
  },
  "/dashboard": {
    render: renderDashboard,
    setup: setupDashboard,
    isPrivate: true,
  },
  "/tasks": {
    render: renderTasks,
    setup: setupTask,
    isPrivate: true,
  },
  "/tasks/new": {
    render: renderTaskForm,
    setup: setupTaskForm,
    isPrivate: true,
  },
  "/profile": {
    render: renderProfile,
    setup: setupProfile,
    isPrivate: true,
  },

  "/admin": {
    render: renderAdmin,
    setup: setupAdmin,
    isPrivate: true,
    requiredRole: "ADMIN",
  },
};

export const notFoundView = renderNotFound;
