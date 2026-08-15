import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://task-manager-y3pw.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // GET all tasks
  const getTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // POST new task
  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await axios.post(API_URL, {
        title: title,
      });

      setTasks([...tasks, response.data]);
      setTitle("");
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  // Load tasks
  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="app">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <main className="container">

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
                <div className="task-card" key={task._id}>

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