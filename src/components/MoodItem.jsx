import { useNavigate } from "react-router-dom";

function MoodItem({ name, img }) {
  const nav = useNavigate();

  const handleClick = () => {
    nav("/motivation", {
      state: {
        mood: name,
        moodIcon: img, // ⭐ 아이콘도 같이 넘김!
      },
    });
  };

  return (
    <div
      onClick={handleClick}
      style={{
        cursor: "pointer",
        width: "100px",
        textAlign: "center",
      }}
    >
      <img
        src={img}
        style={{ width: "80px", height: "80px", objectFit: "contain" }}
      />
      <p>{name}</p>
    </div>
  );
}

export default MoodItem;
