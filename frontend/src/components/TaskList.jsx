
function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <div>
      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map(task => (
          <div className="task-item" key={task.id}>
            <span>{task.title} — {task.status}</span>
            <button onClick={() => onEdit(task)}>Edit</button>
            <button onClick={() => onDelete(task.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
