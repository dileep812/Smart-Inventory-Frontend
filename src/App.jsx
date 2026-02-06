import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login.jsx'; // Make sure the path to your Login file is correct
import Signup from './pages/signup.jsx';
import Dashboard from "./pages/dashboard.jsx"
import Error from "./pages/error404.jsx"
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect empty path to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Login Page Route */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* Placeholder for your Dashboard */}
        <Route path="/dashboard" element={<Dashboard/>} />

        {/* Catch-all route for 404s */}
        <Route path="*" element={<Error/>}/>
      </Routes>
    </Router>
  );
}

export default App;