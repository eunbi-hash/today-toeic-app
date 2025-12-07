import { useNavigate } from "react-router-dom";
import MoodList from "../components/MoodList";

function MoodSelectPage() {
  const nav = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      {/* ⭐ 달력 보기 버튼 */}
      <button
        onClick={() => nav("/calendar")}
        style={{
          padding: "10px 15px",
          fontSize: "16px",
          borderRadius: "8px",
          backgroundColor: "#4a90e2",
          color: "white",
          border: "none",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        📅 달력 보기
      </button>

      <h2>지금 기분이 어떠신가요?</h2>
      <p>선택하면 오늘의 명언이 나옵니다.</p>

      <MoodList />
    </div>
  );
}

export default MoodSelectPage;
