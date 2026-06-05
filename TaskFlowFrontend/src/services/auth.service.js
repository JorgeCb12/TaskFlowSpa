import { getUsers } from "./users.service";

export const login = async (email, password) => {
  try {
    const users = await getUsers();

    // Buscar el usuario por email
    const user = users.find((u) => u.email === email);

    // Validaciones básicas
    if (!user) throw new Error("Usuario no encontrado");
    if (user.password !== password) throw new Error("Contraseña incorrecta");

    // Usamos 'destructuring' para extraer el password y quedarnos con el resto de los datos (...userRest)
    const { password: _, ...userSafeData } = user;

    // PERSISTENCIA
    localStorage.setItem("user", JSON.stringify(userSafeData));

    return userSafeData;
  } catch (error) {
    throw error;
  }
};

export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem("user");
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error("Error al obtener el usuario de localStorage", error);
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem("user");
};
