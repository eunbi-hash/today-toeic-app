import { useLocation, useNavigate } from "react-router-dom";

function DayResultPage() {
  const { state } = useLocation();
  const nav = useNavigate();

  if (!state) return <div style={{ padding: "20px" }}>데이터 없음</div>;

  const { date, mood, moodIcon, score, total, wrongList } = state;

  return (
    <div style={{ padding: "20px", color: "#000" }}>
      <h2>{date} 결과</h2>

      <p>감정: {mood}</p>
      {moodIcon && <img src={moodIcon} style={{ width: "60px" }} />}

      <p style={{ marginTop: "20px", fontWeight: "bold" }}>
        점수: {score} / {total}
      </p>

      <h3 style={{ marginTop: "20px" }}>틀린 문제</h3>

      {wrongList.length === 0 && <p>틀린 문제 없음 🎉</p>}

      {wrongList.map((item, idx) => (
        <div
          key={idx}
          style={{
            marginBottom: "15px",
            padding: "12px",
            backgroundColor: "#f5f5f5",
            borderRadius: "8px",
          }}
        >
          <p>❌ {item.sentence}</p>
          <p>정답: {item.options[item.answer]}</p>
          <p>내 답: {item.options[item.userAnswer]}</p>
        </div>
      ))}

      <button
        onClick={() => nav("/calendar")}
        style={{
          marginTop: "25px",
          width: "100%",
          padding: "12px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#4a90e2",
          color: "white",
          borderRadius: "8px",
        }}
      >
        달력으로 돌아가기
      </button>
    </div>
  );
}

export default DayResultPage;
