import {useState} from "react";

const EMPTY = {title: "", description: "", completed: false};

export default function TodoForm({initial = EMPTY, onSubmit, isPending, error, buttonText}) {
    const [title, setTitle] = useState(initial.title);
    const [description, setDescription] = useState(initial.description);

    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim()) return;
        const reset = () => {
            setTitle("");
            setDescription("");
        };
        onSubmit({title: title.trim(), description, completed: initial.completed}, reset);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="Название" value={title} onChange={(e) => setTitle(e.target.value)} required/>
            <textarea placeholder="Описание" value={description} onChange={(e) => setDescription(e.target.value)}/>
            <button disabled={isPending}>{isPending ? "Сохраняем..." : buttonText}</button>
            {error && <p className="error">{error.message}</p>}
        </form>
    );
}
