import { useLocation, useNavigate } from "react-router-dom";

function HistoryDetailPage() {
  const { state } = useLocation();
  const nav = useNavigate();

  const { dateKey, data } = state;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{dateKey} 기록</h2>

      <p>감정: {data.mood}</p>
      <img src={data.moodIcon} style={{ width: "70px", marginTop: "10px" }} />

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
        }}
      >
        <p>
          점수: {data.score} / {data.total}
        </p>
      </div>

      <h3 style={{ marginTop: "20px" }}>틀린 문제</h3>

      {data.wrongList.length === 0 ? (
        <p>🎉 틀린 문제가 없어요!</p>
      ) : (
        data.wrongList.map((q, i) => (
          <div
            key={i}
            style={{
              marginTop: "15px",
              padding: "15px",
              backgroundColor: "#fff",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          >
            <p>
              <b>문제 {i + 1}</b>
            </p>
            <p>{q.sentence}</p>
            <p style={{ color: "red" }}>내 답: {q.options[q.userAnswer]}</p>
            <p style={{ color: "green" }}>정답: {q.options[q.answer]}</p>
          </div>
        ))
      )}

      <button
        onClick={() => nav("/calendar")}
        style={{
          marginTop: "30px",
          padding: "12px 20px",
          backgroundColor: "#4a90e2",
          color: "#fff",
          borderRadius: "8px",
          border: "none",
        }}
      >
        달력으로 돌아가기
      </button>
    </div>
  );
}

export default HistoryDetailPage;
