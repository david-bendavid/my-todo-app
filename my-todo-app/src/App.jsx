import { useState, useEffect } from 'react';
// אנחנו מייבאים את הקבצים שיצרנו  '
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterActions from './components/FilterActions';
import './App.css';

function App() {
  // 1. הגדרת ה-State של המשימות
  // אנחנו מתחילים עם מערך ריק או טוענים מה-LocalStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks_project');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. הגדרת ה-State של הפילטר (הכל / פעיל / הושלם)
  const [filter, setFilter] = useState('all');

  // 3. שמירה ל-LocalStorage בכל פעם שהמשימות משתנות
  useEffect(() => {
    localStorage.setItem('tasks_project', JSON.stringify(tasks));
  }, [tasks]);

  // 4. פונקציות עזר לניהול המשימות (נעביר אותן לקומפוננטות כ-Props)
  const addTask = (text) => {
    const newTask = { id: crypto.randomUUID(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };
  const clearCompleted = () => {
    // אנחנו שומרים רק את המשימות שעדיין לא הושלמו
    setTasks(tasks.filter(t => !t.completed));
  };
  const editTask = (id, newText) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  };
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });
  return (
    <div className="app-container">
      <h1>מנהל המשימות</h1>
      
      {/*    חיבור הקומפוננטות שיצרנו' */}
      <TaskInput onAddTask={addTask} />
      
      <FilterActions 
        currentFilter={filter} 
        setFilter={setFilter} 
        activeCount={tasks.filter(t => !t.completed).length} 
        onClearCompleted={clearCompleted}
        hasCompleted={tasks.some(t => t.completed)}
      />

      <TaskList 
        tasks={filteredTasks} 
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

export default App;