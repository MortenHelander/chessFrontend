import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Login from "./components/Login";
import LandingPage from "./components/LandingPage";

function App() {
  return (
    <>
      <BrowserRouter>
      
      <Routes>
        <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />}/>
        <Route path="/login" element={<Login />}/>
        </Route>
      </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
