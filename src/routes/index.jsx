import { Navigate, Route, Routes } from "react-router-dom";
import App from "../pages/home/App";
import { NewNotas } from "../pages/NewNotas";
import { EditNotas } from "../pages/EditNotas";
import { HomeLayout } from "../layouts/HomeLayout";

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Navigate to="/notas" replace />} />
        <Route path="notas" element={<App />} />
        <Route path="nova-nota" element={<NewNotas />} />
        <Route path="editar-nota/:id" element={<EditNotas />} />
      </Route>
      <Route path="*" element={<Navigate to="/notas" replace />} />
    </Routes>
  );
}
