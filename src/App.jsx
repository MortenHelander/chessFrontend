import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout/Layout";
import AuthPage from "./pages/AuthPage/AuthPage";
import LandingPage from "./pages/LandingPage/LandingPage";
import Frontpage from "./pages/FrontPage/Frontpage";
import GameHubPage from "./pages/GameHubPage/GameHubPage";
import { useAuth } from "./contexts/AuthProvider/AuthProvider";
import ProtectedRoute from "./contexts/ProtectedRoute/ProtectedRoute";
import DailyPuzzlePage from "./pages/DailyPuzzlePage/DailyPuzzlePage";
import BoardTestPageWhite from "./pages/BoardTestPage/BoardTestPageWhite";
import GamePage from "./pages/GamePage/GamePage";

function App() {
  const {loggedIn} = useAuth();
  
  return (
      <BrowserRouter>
      
      <Routes>
        <Route element={<Layout />}>
        
        <Route path="/" element={loggedIn ? <Frontpage /> : <LandingPage />}/>
        <Route path="/login" element={<AuthPage mode={"login"} />}/>
        <Route path="/register" element={<AuthPage mode={"register"} />}/>
        <Route path="/board-test-white" element={<BoardTestPageWhite />} />
        <Route path="/board-test-black" element={<BoardTestPageWhite />} />

        <Route element={<ProtectedRoute />}>
        <Route path="/hub/:mode" element={<GameHubPage />}/>
        <Route path="/puzzles/daily" element={<DailyPuzzlePage />} />
        <Route path="/game/:id" element={<GamePage />} />
        </Route>

        </Route>
      </Routes>

      </BrowserRouter>
  );
}

export default App;
