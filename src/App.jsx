import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Launch from './pages/launch';
import Start from './pages/starting';
import Register from './pages/register'; 
import Login from './pages/login';

function App() {
  return (
    <Router>
      {/* Container to keep the mobile look consistent across pages */}
      <div className="min-h-screen bg-gray-100 flex justify-center">
        <div className="w-full max-w-md bg-white min-h-screen shadow-xl overflow-hidden relative">
          
          <Routes>
            {/* Launch is the index/first page */}
            <Route path="/" element={<Launch />} />
            
            {/* Start (the "EduRide" welcome screen) */}
            <Route path="/start" element={<Start />} />
            
            {/* Register (the "Create an account" screen) */}
            <Route path="/register" element={<Register />} />

            <Route path="/login" element={<Login />} />
          </Routes>

        </div>
      </div>
    </Router>
  );
}

export default App;