import { useState } from 'react';

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim() !== '') {
      onEdit(task.id, editText);
    } else {
      setEditText(task.text);
    }
    setIsEditing(false);
  };

  return (
    <li className="task-item">
      <input 
        type="checkbox" 
        checked={task.completed} 
        onChange={() => onToggle(task.id)} 
      />
      
      {isEditing ? (
        <input 
          key="input-edit"
          type="text"
          value={editText} 
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          autoFocus
          className="edit-input"
        />
      ) : (
        <span 
          className={task.completed ? 'completed-text' : ''}
          onDoubleClick={() => setIsEditing(true)}
        >
          {task.text}
        </span>
      )}

      <div style={{ marginRight: 'auto', display: 'flex', gap: '5px' }}>
        {isEditing ? (
          <button 
            key="save-button" // מפתח ייחודי לכפתור שמירה
            type="button"
            onMouseDown={(e) => {
              e.preventDefault();
              handleSave();
            }}
            style={{ backgroundColor: '#e6fffa', borderColor: '#38b2ac' }}
          >
            💾 שמור
          </button>
        ) : (
          <button 
            key="edit-button" // מפתח ייחודי לכפתור עריכה
            type="button"
            onClick={() => setIsEditing(true)}
          >
            ✏️ ערוך
          </button>
        )}
        
        <button 
          key="delete-button"
          type="button"
          onClick={() => onDelete(task.id)} 
          style={{ color: 'red' }}
        >
          🗑️ מחק
        </button>
      </div>
    </li>
  );
}

export default TaskItem;