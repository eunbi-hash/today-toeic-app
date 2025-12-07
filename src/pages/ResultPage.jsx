import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ResultPage() {
  const { state } = useLocation();
  const nav = useNavigate();

  const score = state?.score || 0;
  const total = state?.total || 0;
  const wrongList = state?.wrongList || [];
  const mood = state?.mood || "";
  const moodIcon = state?.moodIcon || "";

  // 🔥 날짜 key 생성 (버그 완전 제거)
  const today = new Date();
  const dateKey =
    `${today.getFullYear()}-` +
    `${String(today.getMonth() + 1).padStart(2, "0")}-` +
    `${String(today.getDate()).padStart(2, "0")}`;

  // 🔥 localStorage 자동 저장
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("calendarData")) || {};

    // 이미 저장되어 있으면 덮어쓰지 않음
    if (!saved[dateKey]) {
      saved[dateKey] = {
        date: dateKey,
        mood,
        moodIcon,
        score,
        total,
        wrongList,
      };

      localStorage.setItem("calendarData", JSON.stringify(saved));
    }
  }, []); // 페이지 로딩될 때 1번만 저장

  return (
    <div style={{ padding: "20px", color: "#000" }}>
      <h2>오늘의 결과</h2>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
          fontSize: "18px",
          lineHeight: "1.6",
        }}
      >
        <p>감정: {mood}</p>

        {moodIcon && (
          <img src={moodIcon} style={{ width: "60px", marginTop: "10px" }} />
        )}

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          점수: {score} / {total}
        </p>
      </div>

      {/* 오답노트로 이동 */}
      <button
        onClick={() => nav("/wrong", { state: { wrongList } })}
        style={{
          marginTop: "25px",
          padding: "12px 20px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#ff7675",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        오답노트 보기
      </button>

      {/* 달력으로 이동 */}
      <button
        onClick={() => nav("/calendar")}
        style={{
          marginTop: "15px",
          padding: "12px 20px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#4a90e2",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        달력에서 결과 보기
      </button>

      {/* 홈 */}
      <button
        onClick={() => nav("/")}
        style={{
          marginTop: "15px",
          padding: "12px 20px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#777",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
          width: "100%",
        }}
      >
        홈으로 돌아가기
      </button>
    </div>
  );
}

export default ResultPage;
