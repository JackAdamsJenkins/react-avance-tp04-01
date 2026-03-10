import { useState, useTransition } from 'react';

// Une liste artificiellement lourde à générer
const dummyData = Array.from({ length: 10000 }, (_, i) => `Item #${i}`);

export default function SlowApp() {
  const [text, setText] = useState("");
  const [filtered, setFiltered] = useState(dummyData);

  // Hook de concurrence
  const [isPending, startTransition] = useTransition()

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value); // Mise à jour Input
    
    // Non-urgent : le filtrage se fait en tâche de fond
    startTransition(() => {
      const newFiltered = dummyData.filter(item => item.toLowerCase().includes(value));
      setFiltered(newFiltered);
    })
  };

  return (
    <div>
      <input value={text} onChange={handleChange} placeholder="Tapez vite..." />
      {isPending && <small style={{color: 'grey'}}>Mise à jour de la liste...</small>}
      <ul style={{opacity: isPending ? 0.5 : 1}}>
        {filtered.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}