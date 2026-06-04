const URL_TASKS = "http://localhost:3000/tasks";

export const getTasks = async () => {
  const response = await fetch(URL_TASKS);
  if (!response.ok) {
    throw new Error(
      `Error al obtener las tareas: ${URL_TASKS} - ${response.status} - ${response.statusText}`,
    );
  }
  return await response.json();
};

export const createTask = async (newTask) => {
  const response = await fetch(URL_TASKS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTask),
  });

  if (!response.ok) {
    throw new Error(
      `Error al crear la tarea: ${URL_TASKS} - ${response.status} - ${response.statusText}`,
    );
  }
  return await response.json();
};
