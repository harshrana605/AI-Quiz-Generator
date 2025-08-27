// client/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import QuizCreate from './pages/QuizCreate'; // New page for quiz configuration
import QuizAttempt from './pages/QuizAttempt'; // Page for active quiz session
import Dashboard from './pages/Dashboard';
import Leaderboard from './pages/Leaderboard'; // New page
import Profile from './pages/Profile'; // Placeholder
import AuthLayout from './pages/AuthLayout';
import { useAuth } from './hooks/useAuth';

// PrivateRoute component to protect routes
const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="text-center text-neon-blue mt-20">Loading...</div>; // Or a spinner
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <div className="bg-dark-bg text-gray-100 min-h-screen flex flex-col">
        <Navbar />
        <main className="container mx-auto p-4 flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Authentication Layout Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Private Routes */}
            <Route
              path="/quiz/create"
              element={
                <PrivateRoute>
                  <QuizCreate />
                </PrivateRoute>
              }
            />
            <Route
              path="/quiz/attempt"
              element={
                <PrivateRoute>
                  <QuizAttempt />
                </PrivateRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route path="/leaderboard" element={<Leaderboard />} /> {/* Leaderboard can be public */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;