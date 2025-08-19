import { useState } from "react";
import TopPage from "./components/TopPage";

function App() {
  const [started, setStarted] = useState(false);
  const [age, setAge] = useState(null);
  const [genre, setGenre] = useState(null);

  const handleStart = (selectedAge, selectedGenre) => {
    setAge(selectedAge);
    setGenre(selectedGenre);
    setStarted(true);
  };

  return (
    <div>
      {!started ? (
        <TopPage onStart={handleStart} />
      ) : (
        <div style={{textAlign: "center", marginTop: "80px"}}>
          <h2>選択内容</h2>
          <p>年齢: <b>{age}歳</b></p>
          <p>ジャンル: <b>{genre}</b></p>
          <p>ここからクイズ画面の実装を進めましょう！</p>
        </div>
      )}
    </div>
  );
}

export default App;
