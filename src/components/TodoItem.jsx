import {useMutation, useQueryClient} from "@tanstack/react-query";
import {Link} from "react-router";
import {patchTodo, deleteTodo} from "../api/todos.js";

export default function TodoItem({todo}) {
    const queryClient = useQueryClient();
    const refresh = () => queryClient.invalidateQueries({queryKey: ["todos"]});

    const setCompleted = (completed) =>
        queryClient.setQueryData(["todos"], (old) =>
            old?.map((t) => (t.id === todo.id ? {...t, completed} : t)));

    const toggle = useMutation({
        mutationFn: patchTodo,
        onMutate: async ({completed}) => {
            await queryClient.cancelQueries({queryKey: ["todos"]});
            setCompleted(completed);
        },
        onError: (error, {completed}) => setCompleted(!completed),
        onSettled: refresh,
    });

    const remove = useMutation({mutationFn: deleteTodo, onSuccess: refresh});

    const error = toggle.error || remove.error;

    return (
        <li>
            <input
                type="checkbox"
                aria-label={`Выполнено: ${todo.title}`}
                checked={todo.completed}
                disabled={toggle.isPending}
                onChange={(e) => toggle.mutate({id: todo.id, completed: e.target.checked})}
            />
            <div className={todo.completed ? "text done" : "text"}>
                <strong>{todo.title}</strong>
                <p>{todo.description}</p>
                {toggle.isPending && <small>Сохраняем...</small>}
                {error && <p className="error">{error.message}</p>}
            </div>
            <Link to={`/todos/${todo.id}`}>Изменить</Link>
            <button onClick={() => remove.mutate(todo.id)} disabled={remove.isPending}>
                {remove.isPending ? "Удаляем..." : "Удалить"}
            </button>
        </li>
    );
}
