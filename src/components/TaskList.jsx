import PropTypes from 'prop-types';
import Task from "./Task";

export default function TaskList({ tasks, toggleTask, editTask, deleteTask }) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          editTask={editTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}


TaskList.propTypes = {
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      text: PropTypes.string,
      completed: PropTypes.bool,
    })
  ),
  onToggle: PropTypes.func,
  onDelete: PropTypes.func,
  onEdit: PropTypes.func,
};

TaskList.defaultProps = {
  tasks: [],
  onToggle: () => {},
  onDelete: () => {},
  onEdit: () => {},
};
