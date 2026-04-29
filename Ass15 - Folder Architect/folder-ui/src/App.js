import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [folders, setFolders] = useState([]);
  const [newFolder, setNewFolder] = useState("");

  // Fetch folders
  const fetchFolders = async () => {
    const res = await fetch("http://localhost:5000/api/folders");
    const data = await res.json();
    setFolders(data);
  };

  useEffect(() => {
    fetchFolders();
  }, []);

  // Add folder
  const addFolder = async () => {
    if (!newFolder) return;

    await fetch("http://localhost:5000/api/folders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: newFolder }),
    });

    setNewFolder("");
    fetchFolders();
  };

  // Delete folder
  const deleteFolder = async (id) => {
    await fetch(`http://localhost:5000/api/folders/${id}`, {
      method: "DELETE",
    });
    fetchFolders();
  };

  return (
    <div className="container">
      <h1>📂 Folder Architect</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter folder name"
          value={newFolder}
          onChange={(e) => setNewFolder(e.target.value)}
        />
        <button onClick={addFolder}>Add Folder</button>
      </div>

      <div className="folder-list">
        {folders.map((folder) => (
          <div key={folder.id} className="folder-card">
            <h2>📁 {folder.name}</h2>
            <button onClick={() => deleteFolder(folder.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;