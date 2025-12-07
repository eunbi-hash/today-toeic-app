import { useState } from "react";
import data from "../data/toeic.json";
import { useNavigate, useLocation } from "react-router-dom";

function QuizPage() {
  const nav = useNavigate();
  const { state } = useLocation();

  // 감정 정보 받기
  const mood = state?.mood || "";
  const moodIcon = state?.moodIcon || "";

  // 문제 랜덤으로 5개
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const [questions] = useState(() => shuffle(data).slice(0, 5));

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);

  const q = questions[index];

  const checkAnswer = () => {
    if (selected === null) {
      alert("보기를 선택해주세요!");
      return;
    }

    const updated = [...userAnswers, selected];
    setUserAnswers(updated);

    // 다음 문제로 이동
    if (index < questions.length - 1) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      // 마지막 문제 → 결과 페이지로 이동
      const score = questions.filter((q, i) => updated[i] === q.answer).length;

      const wrongList = questions
        .map((q, i) => ({
          question: q.question,
          sentence: q.sentence,
          options: q.options,
          answer: q.answer,
          userAnswer: updated[i],
        }))
        .filter((item) => item.userAnswer !== item.answer);

      nav("/result", {
        state: {
          score,
          total: questions.length,
          wrongList,
          mood,
          moodIcon,
        },
      });
    }
  };

  return (
    <div style={{ padding: "20px", color: "#000" }}>
      <h2>
        TOEIC 문제 {index + 1} / {questions.length}
      </h2>

      <p style={{ marginTop: "20px", fontSize: "20px" }}>{q.question}</p>

      <p
        style={{
          marginTop: "10px",
          padding: "15px",
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
          fontSize: "20px",
        }}
      >
        {q.sentence}
      </p>

      <div style={{ marginTop: "20px" }}>
        {q.options.map((opt, i) => (
          <div
            key={i}
            onClick={() => setSelected(i)}
            style={{
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: selected === i ? "2px solid #4a90e2" : "1px solid #ccc",
              cursor: "pointer",
            }}
          >
            {opt}
          </div>
        ))}
      </div>

      <button
        onClick={checkAnswer}
        style={{
          marginTop: "20px",
          padding: "12px 20px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#4a90e2",
          color: "#fff",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {index === questions.length - 1 ? "결과 보기" : "다음 문제"}
      </button>
    </div>
  );
}

export default QuizPage;
