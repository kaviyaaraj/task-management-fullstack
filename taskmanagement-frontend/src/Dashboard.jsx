
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("Loading tasks...");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [dueDate, setDueDate] = useState("");

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const token = localStorage.getItem("token");

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTasks(response.data);
      setMessage("");
    } catch (error) {
      console.error(error);
      setMessage("Unable to load tasks.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // SIDEBAR NAVIGATION
  const navigateTo = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  // CLEAR FORM
  const clearForm = () => {
    setTitle("");
    setDescription("");
    setStatus("PENDING");
    setDueDate("");
    setEditingTaskId(null);
  };

  // ADD TASK
  const handleAddTask = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:8080/api/tasks",
        {
          title,
          description,
          status,
          dueDate: dueDate || null
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      clearForm();
      await fetchTasks();
      setMessage("Task added successfully!");
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message || "Unable to add task."
      );
    }
  };

  // SELECT TASK FOR EDITING
  const handleEditClick = (task) => {
    setEditingTaskId(task.id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setStatus(task.status || "PENDING");
    setDueDate(task.dueDate || "");
    setMessage("");

    navigateTo("add-task-section");
  };

  // UPDATE TASK
  const handleUpdateTask = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:8080/api/tasks/${editingTaskId}`,
        {
          title,
          description,
          status,
          dueDate: dueDate || null
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      clearForm();
      await fetchTasks();
      setMessage("Task updated successfully!");
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message || "Unable to update task."
      );
    }
  };

  // DELETE TASK
  const handleDeleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (editingTaskId === id) {
        clearForm();
      }

      await fetchTasks();
      setMessage("Task deleted successfully!");
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message || "Unable to delete task."
      );
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  // DASHBOARD COUNTS
  const pendingTasks = tasks.filter(
    task => task.status === "PENDING"
  ).length;

  const inProgressTasks = tasks.filter(
    task => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "COMPLETED"
  ).length;

  // SEARCH AND FILTER
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = (task.title || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "ALL" || task.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">T</div>
          <h2>TaskFlow</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <button
            className="sidebar-link active"
            onClick={() => navigateTo("dashboard-overview")}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigateTo("my-tasks-section")}
          >
            <span>☑</span> My Tasks
          </button>

          <button
            className="sidebar-link"
            onClick={() => {
              clearForm();
              setMessage("");
              navigateTo("add-task-section");
            }}
          >
            <span>＋</span> Add New Task
          </button>
        </nav>

        <div className="sidebar-bottom">
          <button className="sidebar-logout" onClick={handleLogout}>
            <span>↪</span> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="main-topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your work and stay organized.</p>
          </div>

          <button className="topbar-logout" onClick={handleLogout}>
            Logout
          </button>
        </header>

        {/* OVERVIEW */}
        <section id="dashboard-overview" className="dashboard-section">
          <div className="section-heading">
            <h2>Overview</h2>
            <p>Here is your task summary.</p>
          </div>

          <div className="dashboard-cards">

            <div className="dashboard-card">
              <h3>Total Tasks</h3>
              <h2>{tasks.length}</h2>
            </div>

            <div className="dashboard-card">
              <h3>Pending Tasks</h3>
              <h2>{pendingTasks}</h2>
            </div>

            <div className="dashboard-card">
              <h3>In Progress</h3>
              <h2>{inProgressTasks}</h2>
            </div>

            <div className="dashboard-card">
              <h3>Completed</h3>
              <h2>{completedTasks}</h2>
            </div>

          </div>
        </section>

        {/* ADD / EDIT TASK */}
        <section
          id="add-task-section"
          className="dashboard-section"
        >
          <div className="section-heading">
            <h2>
              {editingTaskId ? "Edit Task" : "Add New Task"}
            </h2>
            <p>Create and manage your tasks.</p>
          </div>

          <div className="add-task-form">
            <form
              onSubmit={
                editingTaskId ? handleUpdateTask : handleAddTask
              }
            >
              <label>Task Title</label>
              <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Enter task description"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />

              <label>Status</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>

              <label>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />

              <button type="submit">
                {editingTaskId ? "Update Task" : "Add Task"}
              </button>

              {editingTaskId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={clearForm}
                >
                  Cancel
                </button>
              )}
            </form>

            {message && <p className="dashboard-message">{message}</p>}
          </div>
        </section>

        {/* MY TASKS */}
        <section id="my-tasks-section" className="dashboard-section">
          <div className="section-heading">
            <h2>My Tasks</h2>
            <p>View, search and manage your tasks.</p>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="task-filters">
            <input
              type="text"
              placeholder="Search tasks by title..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />

            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
            >
              <option value="ALL">All Tasks</option>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
            </select>
          </div>

          {/* TASK LIST */}
          {filteredTasks.map(task => (
            <div className="task-card" key={task.id}>
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                Status:{" "}
                <span className={`status-badge ${task.status.toLowerCase()}`}>
                  {task.status.replace("_", " ")}
                </span>
              </p>

              <p>Due Date: {task.dueDate || "Not set"}</p>

              <div className="task-actions">
                <button onClick={() => handleEditClick(task)}>
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {filteredTasks.length === 0 && (
            <p className="empty-tasks">No matching tasks found.</p>
          )}
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
