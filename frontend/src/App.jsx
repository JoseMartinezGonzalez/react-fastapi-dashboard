import React, {useEffect, useState} from "react";
import StatsCard from "./components/StatsCard";
import api from "./services/api";

export default function App(){
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const res = await api.get("/stats");
      setStats(res.data);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const id = setInterval(fetchStats, 5000); // refresh every 5s
    return () => clearInterval(id);
  }, []);

  return (
    <div className="container">
      <h1>Real-Time Dashboard</h1>
      {loading && <p>Loading...</p>}
      {stats && (
        <div className="grid">
          <StatsCard title="Users Online" value={stats.users_online}/>
          <StatsCard title="Requests / min" value={stats.requests_per_minute}/>
          <StatsCard title="Errors (24h)" value={stats.errors_last_24h}/>
          <div className="card">
            <h3>Last Updated</h3>
            <p>{new Date(stats.timestamp).toLocaleString()}</p>
          </div>
        </div>
      )}
    </div>
  );
}
