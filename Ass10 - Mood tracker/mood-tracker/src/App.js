import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

const [mood, setMood] = useState("");
const [history, setHistory] = useState([]);

useEffect(() => {
const savedHistory = JSON.parse(localStorage.getItem("moodHistory"));

if(savedHistory){
setHistory(savedHistory);
}
}, []);

const selectMood = (selectedMood) => {

setMood(selectedMood);

const newHistory = [...history, selectedMood];

setHistory(newHistory);

localStorage.setItem("moodHistory", JSON.stringify(newHistory));

};

return (
<div className="container">

<h1>😊 Mood Tracker</h1>

<h2>How are you feeling today?</h2>

<div className="buttons">

<button onClick={() => selectMood("😊 Happy")}>😊 Happy</button>

<button onClick={() => selectMood("😢 Sad")}>😢 Sad</button>

<button onClick={() => selectMood("😡 Angry")}>😡 Angry</button>

<button onClick={() => selectMood("😴 Tired")}>😴 Tired</button>

<button onClick={() => selectMood("🤩 Excited")}>🤩 Excited</button>

</div>

{mood && (
<h3 className="currentMood">
Current Mood: {mood}
</h3>
)}

<h3>Mood History</h3>

<ul>
{history.map((m, index) => (
<li key={index}>{m}</li>
))}
</ul>

</div>
);
}

export default App;