// השורה הזו מחברת בין הרשימה לבין הפריט הבודד שיצרנו בשלב הקודם
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <ul className="task-list" style={{ listStyle: 'none', padding: 0 }}>
      {/* אם אין משימות, נציג הודעה  */}
      {tasks.length === 0 ? (
        <p style={{ color: 'gray' }}>אין משימות להצגה כרגע...</p>
      ) : (
        // אנחנו עוברים על המערך ומרנדרים לכל משימה את הקומפוננטה TaskItem
        tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            onToggle={onToggle} 
            onDelete={onDelete} 
            onEdit={onEdit} 
          />
        ))
      )}
    </ul>
  );
}

export default TaskList;

