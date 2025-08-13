import { useState, useEffect } from "react";

import AddTask from "./components/AddTask/AddTask";
import Task from "./components/Task/Task";

function App() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState(() => {
    const local = localStorage.getItem("tasks");
    return local ? JSON.parse(local) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log("app page", tasks);
  }, [tasks]);
  return (
    <>
      <div
        className="card border border-primary bg-secondary p-5 "
        style={{
          width: "25rem",
          marginLeft: "400px",
          
          marginTop: "200px",
        }}
      >
        <AddTask
          tasks={tasks}
          setTasks={setTasks}
          input={input}
          setInput={setInput}
        />
        <Task
          tasks={tasks}
          setTasks={setTasks}
          input={input}
          setInput={setInput}
        />
      </div>
    </>
  );
}

export default App;
