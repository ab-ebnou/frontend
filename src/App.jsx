import { Routes, Route, Navigate } from "react-router";
import { Trans } from "@lingui/react/macro";
import ArchivedTaskList from "./components/ArchivedTaskList";
import TodoList from "./components/TodoList/TodoList";
import PageNotFound from "./components/ErrorPages/PageNotFound";
import Home from "./components/Home/Home";
import Header from "./components/Header";
import { PATHS } from "./path";
import "./App.css";

function App() {
  return (
    <div className="app-layout">
      <Header />
      <main id="main-content" className="app-main" tabIndex={-1}>
        <Routes>
          <Route path={PATHS.HOME.href} element={<Home />} />
          <Route path={PATHS.TODOS.href} element={<TodoList />} />
          <Route path={PATHS.ARCHIVES.href} element={<ArchivedTaskList />} />
          <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <p>
          <Trans>Application TodoList — ENSICAEN 2A</Trans>
        </p>
      </footer>
    </div>
  );
}

export default App;