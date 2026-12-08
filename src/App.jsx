import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Teacher from "./pages/Teacher";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/teacher/:id" element={<Teacher />} />
    </Routes>
  );
}

export default App;
