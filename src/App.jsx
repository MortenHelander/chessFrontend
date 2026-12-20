import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout/Layout";
import AuthPage from "./pages/AuthPage/AuthPage";
import LandingPage from "./pages/LandingPage/LandingPage";
import Frontpage from "./pages/FrontPage/Frontpage";
import GameHubPage from "./pages/GameHubPage/GameHubPage";
import { useAuth } from "./contexts/AuthProvider/AuthProvider";
import ProtectedRoute from "./contexts/ProtectedRoute/ProtectedRoute";
import PuzzleHubPage from "./pages/PuzzleHubPage/PuzzleHubPage";
import BoardTestPageWhite from "./pages/BoardTestPage/BoardTestPageWhite";
import GamePage from "./pages/GamePage/GamePage";
import DailyPuzzlePage from "./pages/DailyPuzzlePage/DailyPuzzlePage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import AboutPage from "./pages/AboutPage/AboutPage";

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
        <Route path="/about" element={<AboutPage />} />

        <Route element={<ProtectedRoute />}>
        <Route path="/hub/:mode" element={<GameHubPage />}/>
        <Route path="/puzzles" element={<PuzzleHubPage />} />
        <Route path="/game/:id" element={<GamePage />} />
        <Route path="/puzzle/daily" element={<DailyPuzzlePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        </Route>

        </Route>
      </Routes>

      </BrowserRouter>
  );
}

export default App;
