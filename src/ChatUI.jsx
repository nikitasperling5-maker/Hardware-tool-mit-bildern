import React, { useState } from 'react';

const categories = ['Gaming', 'Office', 'KI-Training', 'Streaming', 'Content Creation'];
const budgets = ['Unter 800 €', '800 – 1500 €', 'Über 1500 €'];
const brands = ['AMD', 'Intel', 'NVIDIA'];

export default function ChatUI() {
  const [chat, setChat] = useState([]);
  const [question, setQuestion] = useState('');
  const [selection, setSelection] = useState({ usage: '', budget: '', brand: '' });

  const handleSend = async () => {
    const payload = {
      question,
      ...selection
    };

    const res = await fetch('/api/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setChat((prev) => [...prev, { role: 'user', text: question }, { role: 'ai', text: data.result }]);
    setQuestion('');
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setSelection((s) => ({ ...s, usage: cat }))}
            className={`px-3 py-1 rounded ${selection.usage === cat ? 'bg-blue-600 text-white' : 'bg-white border'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="flex gap-2 flex-wrap">
        {budgets.map((b) => (
          <button key={b} onClick={() => setSelection((s) => ({ ...s, budget: b }))}
            className={`px-3 py-1 rounded ${selection.budget === b ? 'bg-green-600 text-white' : 'bg-white border'}`}>
            {b}
          </button>
        ))}
      </div>

      <div className="flex gap-2 flex-wrap">
        {brands.map((b) => (
          <button key={b} onClick={() => setSelection((s) => ({ ...s, brand: b }))}
            className={`px-3 py-1 rounded ${selection.brand === b ? 'bg-purple-600 text-white' : 'bg-white border'}`}>
            {b}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <input value={question} onChange={(e) => setQuestion(e.target.value)}
          className="flex-1 border rounded p-2" placeholder="Weitere Wünsche oder Fragen?" />
        <button onClick={handleSend} className="bg-black text-white px-4 rounded">Senden</button>
      </div>

      <div className="bg-white p-4 rounded shadow mt-4 max-h-[400px] overflow-y-auto space-y-2">
        {chat.map((entry, i) => (
          <div key={i} className={entry.role === 'user' ? 'text-right' : 'text-left'}>
            <span className={entry.role === 'user' ? 'bg-blue-100 px-2 py-1 rounded' : 'bg-gray-200 px-2 py-1 rounded'}>{entry.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
