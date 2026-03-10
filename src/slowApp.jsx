import { useState } from 'react';

// Une liste artificiellement lourde à générer
const dummyData = Array.from({ length: 100000 }, (_, i) => `Item #${i}`);

export default function SlowApp() {
  const [text, setText] = useState("");
  const [filtered, setFiltered] = useState(dummyData);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value); // Mise à jour Input
    
    // 🐢 Cette opération bloque le thread principal !
    // L'utilisateur sentira une latence en tapant
    const newFiltered = dummyData.filter(item => item.includes(value));
    setFiltered(newFiltered);
  };

  return (
    <div>
      <input value={text} onChange={handleChange} placeholder="Tapez vite..." />
      <ul>
        {filtered.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}