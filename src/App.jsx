import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { fetchAPOD } from "./API/NASA_APOD_API";

function App() {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    setLoading(true);

    fetchAPOD()
      .then((data) => {
        if (mounted) setApod(data);
      })
      .catch((err) => {
        if (mounted) setError(err.message || String(err));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <div className="card">
        {loading && <p>Loading APOD...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {!loading && !error && apod && (
          <div>
            <h1>{apod.title}</h1>
            <div className="card-body">
              {apod.media_type === "image" ? (
                <img src={apod.url} alt={apod.title} />
              ) : (
                <iframe title="apod-video" src={apod.url} allowFullScreen />
              )}
              <p>{apod.explanation}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
