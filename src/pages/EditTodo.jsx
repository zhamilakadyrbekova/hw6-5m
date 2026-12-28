import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {Link, useNavigate, useParams} from "react-router";
import {fetchTodo, updateTodo} from "../api/todos.js";
import TodoForm from "../components/TodoForm.jsx";

export default function EditTodo() {
    const {id} = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const {data, isPending, isError, error} = useQuery({
        queryKey: ["todos", id],
        queryFn: () => fetchTodo(id),
        gcTime: 0,
    });

    const update = useMutation({
        mutationFn: updateTodo,
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["todos"]});
            navigate("/");
        },
    });

    if (isPending) return <p>Loading...</p>;
    if (isError && !data) return <p className="error">{error.message} <Link to="/">Назад</Link></p>;

    return (
        <>
            <h1>Редактирование</h1>
            <TodoForm
                initial={data}
                buttonText="Сохранить"
                isPending={update.isPending}
                error={update.error}
                onSubmit={(todo) => update.mutate({id, ...todo})}
            />
            <Link to="/">Назад к списку</Link>
        </>
    );
}
