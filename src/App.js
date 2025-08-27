import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./Layout";
import Faculties from "./Faculties";
import Idealab from "./Idealab";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Idealab />} />
          <Route path="faculties" element={<Faculties />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
