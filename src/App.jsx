// App.jsx
import { useDispatch } from "react-redux";
import People from "./features/people/People";
import { clearData } from "./features/people/peopleSlice";

function App() {
  const dispatch = useDispatch();

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Header */}
      <header className="bg-white border-bottom shadow-sm p-3">
        <h1 className="h4 m-0">SWAPI</h1>
      </header>

      {/* Main — обязательно flex и flex-column, чтобы внутренности могли растягиваться */}
      <main className="flex-grow-1 d-flex flex-column p-3">
        <People />
      </main>

      {/* Footer */}
      <footer className="bg-white border-top p-3 text-start">
        <button
          onClick={() => dispatch(clearData())}
          className="btn btn-warning fw-bold"
        >
          Clear
        </button>
      </footer>
    </div>
  );
}

export default App;
