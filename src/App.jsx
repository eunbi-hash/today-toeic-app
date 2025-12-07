import { Routes, Route } from "react-router-dom";
import MoodSelectPage from "./pages/MoodSelectPage.jsx";
import MotivationPage from "./pages/MotivationPage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import ResultPage from "./pages/ResultPage.jsx";
import WrongPage from "./pages/WrongPage.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import DayResultPage from "./pages/DayResultPage.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MoodSelectPage />} />
      <Route path="/motivation" element={<MotivationPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/result" element={<ResultPage />} />
      <Route path="/wrong" element={<WrongPage />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/day-result" element={<DayResultPage />} />
    </Routes>
  );
}

export default App;
