import { useEffect, useState } from "react";
import api from "../api";

export default function Tasks({ goalId }) {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const loadTasks = async () => {
    const res = await api.get(`/goals/${goalId}/tasks`);
    setTasks(res.data);
  };

  const addTask = async () => {
    await api.post("/tasks", { goal_id: goalId, task_name: task });
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      <h3>Tasks</h3>
      <input placeholder="Task name" onChange={e => setTask(e.target.value)} />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(t => (
          <li key={t.task_id}>{t.task_name}</li>
        ))}
      </ul>
    </>
  );
}
