import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import FindWork from "./pages/FindWork";
import ProjectDetails from "./pages/ProjectDetails";
import HowItWorks from "./pages/HowItWorks";
import FindTalent from "./pages/FindTalent";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/find-work" element={<FindWork />} />
        <Route path="/project" element={<ProjectDetails />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/find-talent" element={<FindTalent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
