import PropTypes from 'prop-types';
import TasksFilter from "./TasksFilter";

export default function Footer({ tasks, filter, setFilter, clearCompleted }) {
  const activeCount = tasks.filter((t) => !t.completed).length;

  return (
    <footer className="footer">
      <span className="todo-count">{activeCount} items left</span>
      <TasksFilter filter={filter} setFilter={setFilter} />
      <button className="clear-completed" onClick={clearCompleted}>
        Clear completed
      </button>
    </footer>
  );
}


Footer.propTypes = {
  total: PropTypes.number,
  completed: PropTypes.number,
  onClearCompleted: PropTypes.func,
};

Footer.defaultProps = {
  total: 0,
  completed: 0,
  onClearCompleted: () => {},
};

export default Footer;
