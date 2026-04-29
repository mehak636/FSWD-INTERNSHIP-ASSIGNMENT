import React, { useState } from "react";
import "./App.css";

function App() {

const [task, setTask] = useState("");
const [tasks, setTasks] = useState([]);

const addTask = () => {

if(task.trim() === "") return;

setTasks([...tasks, { text: task, completed: false }]);
setTask("");

};

const toggleTask = (index) => {

const updatedTasks = [...tasks];

updatedTasks[index].completed = !updatedTasks[index].completed;

setTasks(updatedTasks);

};

const removeTask = (index) => {

const updatedTasks = tasks.filter((t, i) => i !== index);

setTasks(updatedTasks);

};

return (

<div className="container">

<h1>Task Manager</h1>

<p className="count">
Total Tasks: {tasks.length}
</p>

<div className="inputArea">

<input
type="text"
placeholder="Add a new task..."
value={task}
onChange={(e)=>setTask(e.target.value)}
/>

<button onClick={addTask}>Add</button>

</div>

<ul>

{tasks.map((t,index)=>(

<li key={index} className={t.completed ? "completed" : ""}>

<div className="taskLeft">

<input
type="checkbox"
checked={t.completed}
onChange={()=>toggleTask(index)}
/>

<span>{t.text}</span>

</div>

<button
className="removeBtn"
onClick={()=>removeTask(index)}
>
Remove
</button>

</li>

))}

</ul>

</div>

);

}

export default App;