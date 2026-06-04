import { getUsers } from "./users.service";

export const login = async (email, password) => {
  const users = await getUsers();

  const user = users.find((user) => user.email === email);

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  if (user.password !== password) {
    throw new Error("Contraseña incorrecta");
  }

  localStorage.setItem("user", JSON.stringify(user));

  return user;
};

export const getCurrentUser = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  console.log("Usuario actual:", user);
  return user;
};

export const logout = () => {
  localStorage.removeItem("user");
};
