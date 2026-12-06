
import { AlertCircle } from "lucide-react";

export default function Loading({ error }) {
  if (error) {
    return (
      <div className="loading-screen" role="alert">
        <AlertCircle size={42} color="#dc2626" />
        <h2>Unable to load data</h2>
        <p className="message error">{error}</p>
        <button
          className="primary-btn"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="loading-screen" role="status">
      <div className="spinner" />
      <h2>Loading shop data...</h2>
      <p className="muted">
        Preparing your workspace.
      </p>
    </div>
  );
}
