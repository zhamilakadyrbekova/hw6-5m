const BASE_URL = "http://localhost:3000/todos";

async function request(path = "", method = "GET", body) {
    const res = await fetch(BASE_URL + path, {
        method,
        headers: body && {"Content-Type": "application/json"},
        body: body && JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
    return res.json();
}

export const fetchTodos = () => request();
export const fetchTodo = (id) => request(`/${id}`);
export const createTodo = (todo) => request("", "POST", todo);
export const updateTodo = ({id, ...todo}) => request(`/${id}`, "PUT", todo);
export const patchTodo = ({id, ...fields}) => request(`/${id}`, "PATCH", fields);
export const deleteTodo = (id) => request(`/${id}`, "DELETE");
