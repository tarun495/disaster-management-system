import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, User, LogOut, Shield } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navigation = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-red-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <AlertTriangle className="w-8 h-8" />
            <span className="text-xl font-bold">DisasterAlert</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/reports" className="hover:opacity-80 transition font-medium">
              Reports
            </Link>

            {user ? (
              <>
                <Link to="/report" className="hover:opacity-80 transition font-medium">
                  New Report
                </Link>
                
                {/* Admin Dashboard Link */}
                {user.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className="flex items-center gap-2 hover:opacity-80 transition font-medium"
                  >
                    <Shield className="w-4 h-4" />
                    Admin
                  </Link>
                )}

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5" />
                    <span className="font-medium">{user.name}</span>
                    {user.role === 'admin' && (
                      <span className="bg-yellow-400 text-red-900 text-xs px-2 py-1 rounded-full font-semibold">
                        Admin
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 bg-red-700 hover:bg-red-800 px-4 py-2 rounded transition"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="hover:opacity-80 transition font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-red-600 px-4 py-2 rounded hover:bg-gray-100 transition font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;