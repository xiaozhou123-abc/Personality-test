import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import QuizPage from "@/pages/QuizPage/QuizPage";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import { MutualAdminPage, MutualHomePage, MutualRoomPage } from "@/pages/MutualPage/MutualPages";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<QuizPage />} />
        <Route path="mutual" element={<MutualHomePage />} />
        <Route path="mutual/:roomId" element={<MutualRoomPage />} />
        <Route path="admin" element={<MutualAdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
