import { useState } from 'react';

function TaskInput({ onAddTask }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // מונע הוספת משימה ריקה
    onAddTask(text);          // שולח את המשימה למעלה ל-App.jsx
    setText('');              // מאפס את השדה לאחר ההוספה
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="מה המשימה הבאה שלך?"
        style={{ padding: '10px', width: '250px' }}
      />
      <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
        הוסף
      </button>
    </form>
  );
}

export default TaskInput;