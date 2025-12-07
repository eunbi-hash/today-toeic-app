import { useLocation, useNavigate } from "react-router-dom";

function MotivationPage() {
  const { state } = useLocation();
  const nav = useNavigate();

  const mood = state?.mood || "감정 선택 안됨";
  const moodIcon = state?.moodIcon || "";

  // 감정별 명언
  const quotes = {
    만족: "오늘의 성취를 인정하고 다음 목표를 향해 나아가세요!",
    평안: "차분함은 집중력의 시작입니다. 오늘도 안정적으로 시작해봐요.",
    보통: "보통의 하루에도 성장은 있어요. 가볍게 하나 풀어볼까요?",
    걱정: "걱정은 행동으로 줄어듭니다. 작은 문제 하나가 자신감을 줍니다.",
    불안: "시작이 반입니다. 한 문제만 풀어도 충분히 좋아질 거예요.",
  };

  const quote = quotes[mood];

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#ffffff" }}>{mood}한 당신에게</h2>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
          fontSize: "20px",
          lineHeight: "1.6",
          color: "#000000",
        }}
      >
        {quote}
      </div>

      <button
        onClick={() => nav("/quiz", { state: { mood, moodIcon } })}
        style={{
          marginTop: "40px",
          padding: "12px 20px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#4a90e2",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        공부 시작하기
      </button>
    </div>
  );
}

export default MotivationPage;
