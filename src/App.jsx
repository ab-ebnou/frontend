import { Routes, Route, Navigate } from "react-router";
import TodoList from "./components/TodoList/TodoList";
import { PATHS } from "./path";
import "./App.css";

function App() {
  return (
    <main>
      <Routes>
        <Route path={PATHS.TODOS.href} element={<TodoList />} />
        <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />
      </Routes>
    </main>
  );
}

export default App;