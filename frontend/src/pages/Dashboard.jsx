import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskProject, setTaskProject] = useState("");
  const [taskStatus, setTaskStatus] = useState("Todo");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role") || "User";
  const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8001";

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${apiUrl}/projects`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects(response.data);
      if (!taskProject && response.data.length) {
        setTaskProject(response.data[0].name);
      }
    } catch (error) {
      console.log(error);
      setError("Unable to load projects.");
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${apiUrl}/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(response.data);
    } catch (error) {
      console.log(error);
      setError("Unable to load tasks.");
    }
  };

  const createProject = async () => {
    if (!projectName.trim() || !projectDescription.trim()) {
      setError("Please enter a name and description for the project.");
      return;
    }

    try {
      await axios.post(
        `${apiUrl}/projects`,
        {
          name: projectName.trim(),
          description: projectDescription.trim(),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProjectName("");
      setProjectDescription("");
      setError("");
      await fetchProjects();
    } catch (error) {
      console.log(error);
      setError("Unable to create project.");
    }
  };

  const createTask = async () => {
    if (!taskTitle.trim() || !taskDescription.trim()) {
      setError("Please enter a task title and description.");
      return;
    }

    try {
      await axios.post(
        `${apiUrl}/tasks`,
        {
          title: taskTitle.trim(),
          description: taskDescription.trim(),
          assigned_to: "admin@example.com",
          status: taskStatus,
          project_name: taskProject || projects[0]?.name || "General Project",
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTaskTitle("");
      setTaskDescription("");
      setTaskStatus("Todo");
      setError("");
      await fetchTasks();
    } catch (error) {
      console.log(error);
      setError("Unable to create task.");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchProjects(), fetchTasks()]);
      setLoading(false);
    };
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.reload();
  };

  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const pendingTasks = tasks.filter((task) => task.status !== "Completed").length;
  const activeProjects = projects.length;

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = selectedStatus === "All" || task.status === selectedStatus;
    const matchesSearch =
      searchQuery.trim() === "" ||
      `${task.title} ${task.description} ${task.project_name}`.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 xl:grid-cols-[1fr_auto] items-start mb-8">
          <div className="card rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/40">
            <p className="text-sm uppercase tracking-[0.4em] text-sky-600 font-semibold">Team Task Manager</p>
            <h1 className="mt-3 text-5xl font-extrabold text-slate-900 dark:text-slate-100">Dashboard</h1>
            <p className="mt-3 max-w-2xl text-slate-600 leading-8 dark:text-slate-300">Track your team’s progress, create new projects, and keep work moving. The dashboard surfaces the most important project and task metrics at a glance.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">Fast snapshots</span>
              <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">Real updates</span>
              <span className="rounded-full bg-violet-50 px-4 py-2 text-sm font-semibold text-violet-700">Admin controls</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card rounded-[28px] bg-white border border-slate-200 p-6 shadow-lg shadow-slate-200/40 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/30 fade-in-up">
              <p className="text-sm text-slate-500 dark:text-slate-400">Role</p>
              <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{role}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{role === "Admin" ? "Full control over projects and tasks." : "Streamlined task view for daily work."}</p>
            </div>
            <button onClick={logout} className="w-full rounded-[28px] bg-rose-600 px-5 py-4 text-white text-base font-semibold shadow-lg shadow-rose-400/20 transition hover:bg-rose-700 hover:-translate-y-0.5">
              Logout
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-3xl bg-rose-50 border border-rose-200 px-5 py-4 text-rose-700 fade-in-up dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-200">
            {error}
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-3 mb-8">
          <div className="card rounded-[32px] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 shadow-xl shadow-slate-400/20 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Total Projects</p>
            <p className="mt-4 text-5xl font-extrabold text-white">{activeProjects}</p>
          </div>
          <div className="card rounded-[32px] bg-white p-6 shadow-xl border border-slate-200 transition duration-500 hover:-translate-y-1 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700">
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Tasks</p>
            <p className="mt-4 text-5xl font-extrabold text-slate-900 dark:text-slate-100">{tasks.length}</p>
          </div>
          <div className="card rounded-[32px] bg-gradient-to-br from-emerald-600 to-emerald-500 p-6 shadow-xl shadow-emerald-500/20 transition duration-500 hover:-translate-y-1 hover:shadow-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-emerald-100">Completed Tasks</p>
            <p className="mt-4 text-5xl font-extrabold text-white">{completedTasks}</p>
            <p className="text-sm text-emerald-100 mt-2">Pending {pendingTasks}</p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="card rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Projects</h2>
                <p className="text-slate-500 mt-1 dark:text-slate-400">Organize active work and track project progress.</p>
              </div>
              {role === "Admin" && (
                <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">Admin editing enabled</span>
              )}
            </div>
            {role === "Admin" && (
              <div className="mb-8 rounded-3xl bg-slate-50 p-5 border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Project Name"
                    className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Project Description"
                    className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <button onClick={createProject} className="mt-4 rounded-2xl bg-sky-600 px-5 py-3 text-white font-semibold shadow-lg shadow-sky-500/20 transition hover:bg-sky-700">
                  Create Project
                </button>
              </div>
            )}
            <div className="space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">Loading projects...</div>
              ) : projects.length ? (
                projects.map((project, index) => (
                  <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{project.name}</h3>
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">Project</span>
                    </div>
                    <p className="mt-3 text-slate-600 dark:text-slate-400">{project.description}</p>
                    <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Created by {project.created_by || "unknown"}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">No projects found yet.</div>
              )}
            </div>
          </section>

          <section className="card rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Tasks</h2>
                <p className="text-slate-500 mt-1 dark:text-slate-400">Keep your team aligned with all open work.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  onClick={() => {
                    setError("");
                    fetchProjects();
                    fetchTasks();
                  }}
                  className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Refresh Data
                </button>
                <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{role}</div>
              </div>
            </div>
            {role === "Admin" && (
              <div className="mb-8 rounded-3xl bg-slate-50 p-5 border border-slate-200 dark:bg-slate-950 dark:border-slate-800">
                <div className="grid gap-4">
                  <input
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="Task Title"
                    className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <input
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                    placeholder="Task Description"
                    className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <select
                      value={taskProject}
                      onChange={(e) => setTaskProject(e.target.value)}
                      className="rounded-2xl border border-slate-300 bg-white px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {projects.length
                        ? projects.map((project, index) => (
                            <option key={index} value={project.name}>
                              {project.name}
                            </option>
                          ))
                        : [
                            <option key="general" value="General Project">
                              General Project
                            </option>,
                          ]}
                    </select>
                    <select
                      value={taskStatus}
                      onChange={(e) => setTaskStatus(e.target.value)}
                      className="rounded-2xl border border-slate-300 bg-white px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <option>Todo</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>
                <button onClick={createTask} className="mt-4 rounded-2xl bg-emerald-600 px-5 py-3 text-white font-semibold shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-700">
                  Create Task
                </button>
              </div>
            )}
            <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks"
                  className="rounded-2xl border border-slate-300 px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="rounded-2xl border border-slate-300 bg-white px-4 py-3 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option>All</option>
                  <option>Todo</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
              <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-300">Showing {filteredTasks.length} tasks</div>
            </div>
            <div className="space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">Loading tasks...</div>
              ) : filteredTasks.length ? (
                filteredTasks.map((task, index) => (
                  <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{task.title}</h3>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">{task.description}</p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          task.status === "Completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : task.status === "In Progress"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <span>Project: {task.project_name}</span>
                      <span>Assigned to: {task.assigned_to || "Unassigned"}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">No tasks found yet.</div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
