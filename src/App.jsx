import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import LandingPage from "./pages/LandingPage";
import Frontpage from "./pages/Frontpage";
import GameHubPage from "./pages/GameHubPage";
import { useAuth } from "./contexts/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const {loggedIn} = useAuth();
  
  return (
      <BrowserRouter>
      
      <Routes>
        <Route element={<Layout />}>
        
        <Route path="/" element={loggedIn ? <Frontpage /> : <LandingPage />}/>
        <Route path="/login" element={<AuthPage mode={"login"} />}/>
        <Route path="/register" element={<AuthPage mode={"register"} />}/>

        <Route element={<ProtectedRoute />}>
        <Route path="/mayhem" element={<GameHubPage gamemode={"classic"} />}/>
        <Route path="/classic" element={<GameHubPage gamemode={"classic"} />}/>
        <Route path="/dailypuzzle" element={<GameHubPage gamemode={"dailypuzzle"} />}/>
        </Route>

        </Route>
      </Routes>

      </BrowserRouter>
  );
}

export default App;
