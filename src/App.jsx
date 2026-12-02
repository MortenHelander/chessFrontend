import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import LandingPage from "./pages/LandingPage";
import { useState } from "react";
import facade from "./apiFacade";
import Frontpage from "./components/Frontpage";

function App() {
  const [loggedIn, setLoggedIn] = useState(facade.loggedIn());
  return (
    <>
      <BrowserRouter>
      
      <Routes>
        <Route element={<Layout loggedIn={loggedIn} setLoggedIn={setLoggedIn}/>}>
        <Route path="/" element={<LandingPage />}/>
        <Route path="/login" element={<AuthPage mode={"login"} setLoggedIn={setLoggedIn}/>}/>
        <Route path="/register" element={<AuthPage mode={"register"} setLoggedIn={setLoggedIn}/>}/>
        <Route path="/frontpage" element={<Frontpage />}/>
        </Route>
      </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
