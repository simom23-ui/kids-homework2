import { useState } from "react";

const AGE_OPTIONS = [6, 8, 10, 12];
const GENRE_OPTIONS = [
  { key: "english", label: "英語" },
  { key: "math", label: "数学" },
  { key: "japanese", label: "国語" },
  { key: "society", label: "社会" },
  { key: "science", label: "理科" },
];

export default function TopPage({ onStart }) {
  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState(null);

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", textAlign: "center", padding: "24px" }}>
      <h1>学習クイズアプリ</h1>

      <div>
        <h2>年齢を選択してください</h2>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {AGE_OPTIONS.map((age) => (
            <button
              key={age}
              style={{
                padding: "16px 24px",
                fontSize: "20px",
                background: selectedAge === age ? "#4caf50" : "#eee",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                minWidth: "90px"
              }}
              onClick={() => setSelectedAge(age)}
            >
              {age}歳
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 32 }}>
        <h2>ジャンルを選択してください</h2>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {GENRE_OPTIONS.map((g) => (
            <button
              key={g.key}
              style={{
                padding: "16px 24px",
                fontSize: "20px",
                background: selectedGenre === g.key ? "#2196f3" : "#eee",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                minWidth: "90px"
              }}
              onClick={() => setSelectedGenre(g.key)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <button
        style={{
          marginTop: 40,
          padding: "16px 48px",
          fontSize: "24px",
          background: "#ff9800",
          color: "#fff",
          borderRadius: "12px",
          border: "none",
          cursor: selectedAge && selectedGenre ? "pointer" : "not-allowed",
          opacity: selectedAge && selectedGenre ? 1 : 0.5,
        }}
        disabled={!selectedAge || !selectedGenre}
        onClick={() => onStart(selectedAge, selectedGenre)}
      >
        スタート
      </button>
    </div>
  );
}
