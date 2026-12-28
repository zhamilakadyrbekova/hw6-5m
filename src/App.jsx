import {Routes, Route} from "react-router";
import TodoList from "./pages/TodoList.jsx";
import EditTodo from "./pages/EditTodo.jsx";

export default function App() {
    return (
        <main>
            <Routes>
                <Route path="/" element={<TodoList/>}/>
                <Route path="/todos/:id" element={<EditTodo/>}/>
            </Routes>
        </main>
    );
}
