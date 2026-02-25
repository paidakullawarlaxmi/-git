import React, { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard")
      .then(res => setData(res.data))
      .catch(() => alert("Unauthorized"));
  }, []);

  if (!data) return <h3>Loading...</h3>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>{data.message}</p>
      <p>Role: {data.user.role}</p>
    </div>
  );
}

export default Dashboard;