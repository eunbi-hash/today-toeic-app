import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CalendarPage() {
  const nav = useNavigate();
  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth()); // 0~11

  // 🔥 localStorage를 매 렌더마다 최신으로 읽기
  const calendarData = JSON.parse(localStorage.getItem("calendarData")) || {};

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const goPrevMonth = () => {
    if (month === 0) {
      setYear(year - 1);
      setMonth(11);
    } else {
      setMonth(month - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 11) {
      setYear(year + 1);
      setMonth(0);
    } else {
      setMonth(month + 1);
    }
  };

  const renderCells = () => {
    const cells = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className="day empty"></div>);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d
      ).padStart(2, "0")}`;

      const dayData = calendarData[key];

      cells.push(
        <div
          key={key}
          className="day filled"
          onClick={() => dayData && nav("/day-result", { state: dayData })}
          style={{
            backgroundColor: dayData ? "#fef3bd" : "#f5f5f5",
            cursor: dayData ? "pointer" : "default",
            borderRadius: "8px",
            textAlign: "center",
            padding: "10px",
            color: "#000", // 날짜 글자 보이게
          }}
        >
          <div style={{ fontWeight: "bold" }}>{d}</div>

          {dayData && (
            <div style={{ marginTop: "6px" }}>
              <img
                src={dayData.moodIcon}
                style={{ width: "35px", height: "35px" }}
              />
            </div>
          )}
        </div>
      );
    }

    return cells;
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>학습 달력</h2>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <button onClick={goPrevMonth}>이전</button>
        <h3>
          {year}년 {month + 1}월
        </h3>
        <button onClick={goNextMonth}>다음</button>
      </div>

      <div
        className="calendar"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "10px",
          marginTop: "20px",
        }}
      >
        {renderCells()}
      </div>

      <button
        onClick={() => nav("/")}
        style={{
          marginTop: "25px",
          width: "100%",
          padding: "12px",
          fontSize: "18px",
          border: "none",
          backgroundColor: "#777",
          color: "white",
          borderRadius: "8px",
        }}
      >
        홈으로 돌아가기
      </button>
    </div>
  );
}

export default CalendarPage;
