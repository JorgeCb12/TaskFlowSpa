const URL_USERS = "http://localhost:3000/users";

export const createUser = async (newUser) => {
  const userData = {
    ...newUser,
    role: newUser.role || "USER", // Rol por defecto
  };

  try {
    const response = await fetch(URL_USERS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Fallo en el registro. Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error en createUser (service):", error);
    throw error;
  }
};

export const getUsers = async () => {
  try {
    const response = await fetch(URL_USERS);

    if (!response.ok) {
      throw new Error("No se pudieron cargar los usuarios de la API.");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en getUsers (service):", error);
    throw error;
  }
};

export const updateUser = async (id, updatedFields) => {
  const response = await fetch(`${URL_USERS}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedFields),
  });
  if (!response.ok) throw new Error("No se pudo actualizar el usuario.");
  return await response.json();
};
