import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import FindWork from "./pages/FindWork";
import ProjectDetails from "./pages/ProjectDetails";
import HowItWorks from "./pages/HowItWorks";
import FindTalent from "./pages/FindTalent";
import { UserContextProvider } from "./context/UserContext";
import BecomeFreelancer from "./pages/BecomeFreelancer";
import FreelancerProfile from "./pages/FreelancerProfile";
import MyProjects from "./pages/MyProjects";
import MyApplications from "./pages/MyApplications";
import NotFound from "./pages/NotFound";
import RoleBasedProtectedRoutes from "./protectedRoutes/RoleBasedProtectedRoutes";
import WithoutLoginAccessRoutes from "./protectedRoutes/WithoutLoginAccessRoutes";
function App() {
  return (
    <UserContextProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <WithoutLoginAccessRoutes>
                <Login />
              </WithoutLoginAccessRoutes>
            }
          />
          <Route
            path="/register"
            element={
              <WithoutLoginAccessRoutes>
                <Register />
              </WithoutLoginAccessRoutes>
            }
          />
          <Route path="/find-work" element={<FindWork />} />
          <Route
            path="/project/:projectId"
            element={
              <RoleBasedProtectedRoutes allowedRoles={["client", "freelancer"]}>
                <ProjectDetails />
              </RoleBasedProtectedRoutes>
            }
          />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/find-talent" element={<FindTalent />} />
          <Route
            path="/become-freelancer"
            element={
              <RoleBasedProtectedRoutes allowedRoles={["client"]}>
                <BecomeFreelancer />
              </RoleBasedProtectedRoutes>
            }
          />
          <Route
            path="/freelancer/:id"
            element={
              <RoleBasedProtectedRoutes allowedRoles={["freelancer", "client"]}>
                <FreelancerProfile />
              </RoleBasedProtectedRoutes>
            }
          />
          <Route
            path="/my-projects"
            element={
              <RoleBasedProtectedRoutes allowedRoles={["client"]}>
                <MyProjects />
              </RoleBasedProtectedRoutes>
            }
          />

          <Route
            path="/my-applications"
            element={
              <RoleBasedProtectedRoutes allowedRoles={["freelancer"]}>
                <MyApplications />
              </RoleBasedProtectedRoutes>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </UserContextProvider>
  );
}

export default App;
