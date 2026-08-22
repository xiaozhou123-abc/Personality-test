import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import QuizPage from "@/pages/QuizPage/QuizPage";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<QuizPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
