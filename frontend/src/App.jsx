import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const getTasks = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/tasks");
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/tasks",
        {
          title: title,
        }
      );

      setTasks([...tasks, response.data]);
      setTitle("");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);

      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="app">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <main className="container">

        {/* Header */}
        <header className="header">
          <div>
            <p className="eyebrow">MY PRODUCTIVITY</p>

            <h1>
              Task
              <span> Manager</span>
            </h1>

            <p className="description">
              Organize your work. Focus on what matters.
            </p>
          </div>

          <div className="task-counter">
            <strong>{tasks.length}</strong>
            <span>tasks</span>
          </div>
        </header>

        {/* Add Task */}
        <form className="add-task" onSubmit={addTask}>
          <div className="input-wrapper">
            <span className="input-icon">+</span>

            <input
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <button className="add-button" type="submit">
            Add Task
          </button>
        </form>

        {/* Tasks */}
        <section className="tasks-container">

          <div className="section-title">
            <div>
              <p className="section-label">YOUR WORK</p>
              <h2>Tasks</h2>
            </div>

            <span className="total">
              {tasks.length} total
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-circle">✓</div>

              <h3>Nothing here yet</h3>

              <p>
                Add a task above and start getting things done.
              </p>
            </div>
          ) : (
            <div className="task-list">

              {tasks.map((task, index) => (
                <div
                  className="task-card"
                  key={task._id}
                >
                  <div className="task-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="task-content">
                    <h3>{task.title}</h3>

                    <span className="status">
                      <span className="status-dot"></span>
                      Pending
                    </span>
                  </div>

                  <button
                    className="delete-button"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              ))}

            </div>
          )}
        </section>

        <footer>
          <span>Task Manager</span>
          <span className="footer-dot">•</span>
          <span>MERN Stack</span>
        </footer>

      </main>
    </div>
  );
}

export default App;