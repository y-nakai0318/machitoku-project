import { useState } from "react";
import "./App.css";

const mockData = [
  { id: 1, area: "兵庫", city: "神戸市", info: "子育て支援金 月1万円" },
  { id: 2, area: "兵庫", city: "宝塚市", info: "保育料助成 50%" },
  { id: 3, area: "大阪", city: "大阪市", info: "高校授業料免除" },
];

export default function App() {
  const [selectedArea, setSelectedArea] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    const filtered = mockData.filter((item) => item.area === selectedArea);
    setResults(filtered);
  };

  return (
    <div className="container">
      {/* 検索フォーム */}
      <div className="search-box">
        <select
          value={selectedArea}
          onChange={(e) => setSelectedArea(e.target.value)}
        >
          <option value="">エリアを選択</option>
          <option value="兵庫">兵庫</option>
          <option value="大阪">大阪</option>
        </select>
        <button onClick={handleSearch}>検索</button>
      </div>

      {/* 結果表示 */}
      <div className="results">
        {results.map((item) => (
          <div key={item.id} className="card">
            <h2>{item.city}</h2>
            <p>{item.info}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
