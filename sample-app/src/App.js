import { Routes, Route} from "react-router-dom";
import { Navbar } from "./Pages/Navbar.jsx";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Profile from "./Pages/Profile.jsx";
import Register from "./Pages/Register.jsx";
import Manage from "./Pages/Manage.jsx";
function App() {
  return (
    
    <>
     
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/manage" element={<Manage/>} />
        </Routes>
      </div>
    
    </>
  );
}

export default App;