import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data, setData] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get("http://localhost:3000/dashboard", {
          headers: {
            Authorization: token
          }
        });

        setData(res.data.message);
      } catch (err) {
        setData("Please login first");
      }
    };

    fetchData();
  }, []);

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <p>{data}</p>
    </div>
  );
}