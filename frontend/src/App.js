import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Navigation from './components/Navigation';
import ProtectedRoute from './components/ProtectedRoute';
import ReportForm from './components/ReportForm';

// Pages
import Home from './pages/Home';
import Reports from './pages/Reports';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import AdminDashboard from './pages/AdminDashboard';
import ReportSuccess from './pages/ReportSuccess';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          {/* Navigation Bar */}
          <Navigation />
          
          <main className="max-w-7xl mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes - Require Login */}
              <Route 
                path="/report" 
                element={
                  <ProtectedRoute>
                    <ReportForm />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/report-success" 
                element={
                  <ProtectedRoute>
                    <ReportSuccess />
                  </ProtectedRoute>
                } 
              />
              
              {/* Admin Routes - Require Admin Role */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin-panel" 
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminPanel />
                  </ProtectedRoute>
                } 
              />
              
              {/* Catch all - redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="bg-gray-800 text-white mt-16">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">DisasterAlert</h3>
                  <p className="text-gray-400 text-sm">
                    Real-time disaster reporting and management system for quick emergency response.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="/" className="hover:text-white">Home</a></li>
                    <li><a href="/reports" className="hover:text-white">Reports</a></li>
                    <li><a href="/report" className="hover:text-white">Report Disaster</a></li>
                    <li><a href="/login" className="hover:text-white">Login</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Emergency Contacts</h3>
                  <p className="text-gray-400 text-sm">Emergency: 911</p>
                  <p className="text-gray-400 text-sm">Helpline: 1-800-DISASTER</p>
                  <p className="text-gray-400 text-sm">Email: support@disasteralert.com</p>
                </div>
              </div>
              <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
                <p>&copy; 2025 Disaster Management System. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;