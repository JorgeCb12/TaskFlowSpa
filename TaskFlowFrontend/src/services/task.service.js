const URL_TASKS = "http://localhost:3000/tasks";

export const getTasks = async (userId = null) => {
  try {
    const url = userId ? `${URL_TASKS}?userId=${userId}` : URL_TASKS;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Fallo al recuperar tareas.");

    return await response.json();
  } catch (error) {
    console.error("Error en getTasks:", error);
    throw error;
  }
};

export const createTask = async (newTask) => {
  try {
    const response = await fetch(URL_TASKS, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });

    if (!response.ok) throw new Error("No se pudo guardar la tarea.");

    return await response.json();
  } catch (error) {
    console.error("Error en createTask:", error);
    throw error;
  }
};

export const updateTask = async (id, updatedFields) => {
  try {
    const response = await fetch(`${URL_TASKS}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields),
    });

    if (!response.ok) throw new Error("Fallo al actualizar tarea");

    return await response.json();
  } catch (error) {
    console.error("Error en updateTask:", error);
    throw error;
  }
};

export const deleteTask = async (id) => {
  try {
    const response = await fetch(`${URL_TASKS}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("No se pudo borrar la tarea.");

    return true;
  } catch (error) {
    console.error("Error en deleteTask:", error);
    throw error;
  }
};

export const getTaskById = async (id) => {
  const response = await fetch(`${URL_TASKS}/${id}`);
  if (!response.ok) throw new Error(`No se encontró la tarea #${id}`);
  return await response.json();
};
