import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import AuthPage from "./components/AuthPage";
import LandingPage from "./components/LandingPage";

function App() {
  return (
    <>
      <BrowserRouter>
      
      <Routes>
        <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />}/>
        <Route path="/login" element={<AuthPage mode={"login"}/>}/>
        <Route path="/register" element={<AuthPage mode={"register"}/>}/>
        </Route>
      </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
