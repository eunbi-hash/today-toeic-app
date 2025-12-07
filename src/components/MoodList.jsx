import MoodItem from "./MoodItem";

const moods = [
  { id: 1, name: "만족", img: "/src/assets/emotions/emotion1.png" },
  { id: 2, name: "평안", img: "/src/assets/emotions/emotion2.png" },
  { id: 3, name: "보통", img: "/src/assets/emotions/emotion3.png" },
  { id: 4, name: "걱정", img: "/src/assets/emotions/emotion4.png" },
  { id: 5, name: "불안", img: "/src/assets/emotions/emotion5.png" },
];

function MoodList() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "20px",
      }}
    >
      {moods.map((m) => (
        <MoodItem key={m.id} {...m} />
      ))}
    </div>
  );
}

export default MoodList;
