const URL_USERS = "http://localhost:3000/users";

export const createUser = async (newUser) => {
  const response = await fetch(URL_USERS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newUser),
  });

  if (!response.ok) {
    throw new Error(
      `Error al registrar un usuario. URL: ${URL_USERS}. Estado: ${response.status} ${response.statusText}`,
    );
  }
  return await response.json();
};

export const getUsers = async () => {
  const response = await fetch(URL_USERS);

  if (!response.ok) {
    throw new Error(
      `Error al obtener el usuarios. URL: ${URL_USERS}. Estado: ${response.status} ${response.statusText}`,
    );
  }
  return await response.json();
};
