// features/people/People.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchEndpoint } from "./peopleSlice";

export default function People() {
  const [endpoint, setEndpoint] = useState("people/1");
  const { data, loading, error } = useSelector((state) => state.people);
  const dispatch = useDispatch();

  const handleFetch = () => {
    if (!endpoint.trim()) return;
    dispatch(fetchEndpoint(endpoint));
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleFetch();
  };

  return (
    <div className="container-fluid h-100 d-flex flex-column">
      {/* строка запроса */}
      <div className="input-group mb-3">
        <span className="input-group-text">https://swapi.py4e.com/api/</span>
        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          onKeyDown={handleKey}
          className="form-control"
          aria-label="endpoint"
        />
        <button onClick={handleFetch} className="btn btn-outline-secondary">
          Get info
        </button>
      </div>

      {/* область вывода — занимает оставшееся пространство и скроллится */}
      <div className="flex-grow-1 border rounded bg-white p-3 shadow-sm overflow-auto">
        {loading && <p className="text-muted">Loading...</p>}
        {error && <p className="text-danger">Error: {error}</p>}
        {!data && !loading && !error && (
          <p className="text-muted">No data</p>
        )}
        {data && (
          <pre className="m-0 small">{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
