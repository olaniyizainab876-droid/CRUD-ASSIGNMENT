import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Details from ".//Pages/Details";
import Edit from "./Pages/Edit";
import Create from "./Pages/Create";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/news/:id" element={<Details />} />
        <Route path="/news/:id/edit" element={<Edit />} />
      </Routes>
    </div>
  );
}

export default App;
