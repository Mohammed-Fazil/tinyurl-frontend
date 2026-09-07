import { useState } from "react";

import Navbar from "../components/Navbar";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";

function Dashboard() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUrlCreated = () => {
    setRefreshKey((current) => current + 1);
  };

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-container">
        <div className="dashboard-header">
          <h1>Dashboard</h1>

          <p>Create and manage your shortened URLs.</p>
        </div>

        <UrlForm onUrlCreated={handleUrlCreated} />

        <UrlList refreshKey={refreshKey} />
      </main>
    </div>
  );
}

export default Dashboard;
