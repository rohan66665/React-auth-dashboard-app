import { useEffect, useState } from "react";
import axiosInstance from "../app/axiosInstance";

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosInstance.get("/dashboard-data");
        console.log("Protected data:", res.data);
        setData(res.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Dashboard</h1>
      {data ? (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <p>Loading protected dashboard data...</p>
      )}
    </div>
  );
};

export default Dashboard;