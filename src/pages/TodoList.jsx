import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {fetchTodos, createTodo} from "../api/todos.js";
import TodoForm from "../components/TodoForm.jsx";
import TodoItem from "../components/TodoItem.jsx";

export default function TodoList() {
    const queryClient = useQueryClient();
    const {data, isPending, isError, error} = useQuery({queryKey: ["todos"], queryFn: fetchTodos});

    const create = useMutation({
        mutationFn: createTodo,
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["todos"]}),
    });

    if (isPending) return <p>Loading...</p>;
    if (isError && !data) return <p className="error">{error.message}</p>;

    return (
        <>
            <h1>Задачи</h1>
            <TodoForm
                buttonText="Добавить"
                isPending={create.isPending}
                error={create.error}
                onSubmit={(todo, reset) => create.mutate(todo, {onSuccess: reset})}
            />
            {data.length === 0 && <p>Задач пока нет. Добавьте первую.</p>}
            <ul>
                {data.map((todo) => <TodoItem key={todo.id} todo={todo}/>)}
            </ul>
        </>
    );
}
