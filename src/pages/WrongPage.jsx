import { useLocation, useNavigate } from "react-router-dom";

function WrongPage() {
  const { state } = useLocation();
  const nav = useNavigate();

  const wrongList = state?.wrongList || [];

  // ⭐ 자동 풀이 생성 함수 (GPT 스타일 설명)
  function generateExplanation(item) {
    const correct = item.options[item.answer];
    const chosen = item.options[item.userAnswer];

    // 상황에 따라 더 똑똑하게 만들 수 있음 (원하면 고급 버전 만들어줄게!)
    return `
'${correct}'이(가) 정답인 이유는 문장 구조와 의미에 자연스럽게 맞기 때문입니다.
반면 '${chosen}'은(는) 문맥·시제·품사 측면에서 적절하지 않아 오답이 됩니다.
`;
  }

  return (
    <div style={{ padding: "20px", color: "#000" }}>
      <h2>📘 오답노트</h2>

      {wrongList.length === 0 ? (
        <p>틀린 문제가 없습니다! 아주 잘했어요 🎉</p>
      ) : (
        wrongList.map((item, idx) => (
          <div
            key={idx}
            style={{
              marginTop: "20px",
              padding: "15px",
              borderRadius: "10px",
              backgroundColor: "#f5f5f5",
              border: "1px solid #ddd",
            }}
          >
            <h3 style={{ color: "red" }}>문제 {idx + 1}</h3>

            <p style={{ marginTop: "5px" }}>{item.question}</p>
            <p style={{ marginTop: "5px" }}>{item.sentence}</p>

            <p style={{ marginTop: "10px" }}>
              <strong>정답:</strong> {item.options[item.answer]}
            </p>

            <p style={{ marginTop: "5px", color: "red" }}>
              <strong>내가 고른 답:</strong> {item.options[item.userAnswer]}
            </p>

            {/* ⭐ 자동 풀이 출력 */}
            <div
              style={{
                marginTop: "15px",
                padding: "10px",
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #ccc",
                whiteSpace: "pre-line",
              }}
            >
              <strong>📘 풀이:</strong>
              <br />
              {generateExplanation(item)}
            </div>
          </div>
        ))
      )}

      {/* 홈으로 가기 */}
      <button
        onClick={() => nav("/")}
        style={{
          marginTop: "30px",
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
        홈으로 돌아가기
      </button>
    </div>
  );
}

export default WrongPage;
