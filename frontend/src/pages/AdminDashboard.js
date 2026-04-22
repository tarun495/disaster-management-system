import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  MapPin,
  X
} from 'lucide-react';
import { statsAPI, reportAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // ✅ NEW: Modal state for resolution message
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [resolutionMessage, setResolutionMessage] = useState('');
  const [rescueTeamFeedback, setRescueTeamFeedback] = useState('');

  useEffect(() => {
    // Check if user is admin
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchDashboardData();
  }, [user, navigate]);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, reportsResponse] = await Promise.all([
        statsAPI.getStats(),
        reportAPI.getAll({ limit: 5 })
      ]);

      setStats(statsResponse.data);
      setRecentReports(Array.isArray(reportsResponse.data) ? reportsResponse.data : []);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ UPDATED: Handle status update with resolution message
  const handleStatusUpdate = async (reportId, newStatus) => {
    // If resolving, show modal
    if (newStatus === 'resolved') {
      setSelectedReportId(reportId);
      setShowResolveModal(true);
      return;
    }

    // For other status updates (verify)
    try {
      await reportAPI.updateStatus(reportId, { status: newStatus });
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update report status');
    }
  };

  // ✅ NEW: Handle resolution submission
  const handleResolveSubmit = async () => {
    if (!resolutionMessage.trim()) {
      alert('Please enter a resolution message from the rescue team');
      return;
    }

    try {
      await reportAPI.updateStatus(selectedReportId, {
        status: 'resolved',
        resolution_message: resolutionMessage,
        rescue_team_feedback: rescueTeamFeedback || undefined
      });

      // Reset modal state
      setShowResolveModal(false);
      setSelectedReportId(null);
      setResolutionMessage('');
      setRescueTeamFeedback('');

      // Refresh data
      fetchDashboardData();
      alert('Report marked as resolved successfully!');
    } catch (error) {
      console.error('Failed to resolve report:', error);
      alert('Failed to resolve report');
    }
  };

  const handleDelete = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this report?')) {
      return;
    }

    try {
      await reportAPI.delete(reportId);
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to delete report:', error);
      alert('Failed to delete report');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      critical: 'bg-red-100 text-red-800'
    };
    return colors[severity] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      verified: 'bg-blue-100 text-blue-800',
      resolved: 'bg-green-100 text-green-800',
      assigned: 'bg-purple-100 text-purple-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <button
          onClick={() => navigate('/reports')}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          View All Reports
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Reports</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats?.total || 0}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <AlertTriangle className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-yellow-600 mt-2">
                {stats?.byStatus?.pending || 0}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Verified</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {stats?.byStatus?.verified || 0}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Resolved</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {stats?.byStatus?.resolved || 0}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Severity Breakdown */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Reports by Severity</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-red-600">{stats?.bySeverity?.critical || 0}</p>
            <p className="text-gray-600 text-sm">Critical</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-orange-600">{stats?.bySeverity?.high || 0}</p>
            <p className="text-gray-600 text-sm">High</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">{stats?.bySeverity?.medium || 0}</p>
            <p className="text-gray-600 text-sm">Medium</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{stats?.bySeverity?.low || 0}</p>
            <p className="text-gray-600 text-sm">Low</p>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Reports</h2>
        {recentReports.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No reports yet</p>
        ) : (
          <div className="space-y-4">
            {recentReports.map(report => (
              <div key={report._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 text-lg">{report.title}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">{report.location}</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      By {report.reporterName || 'Unknown'} • {new Date(report.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(report.severity)}`}>
                      {report.severity?.toUpperCase()}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)}`}>
                      {report.status?.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  {report.status === 'pending' && (
                    <button
                      onClick={() => handleStatusUpdate(report._id, 'verified')}
                      className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition"
                    >
                      Verify
                    </button>
                  )}
                  {(report.status === 'pending' || report.status === 'verified' || report.status === 'assigned') && (
                    <button
                      onClick={() => handleStatusUpdate(report._id, 'resolved')}
                      className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition"
                    >
                      Mark as Resolved
                    </button>
                  )}
                  <button
                    onClick={() => navigate(`/reports/${report._id}`)}
                    className="px-4 py-2 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleDelete(report._id)}
                    className="px-4 py-2 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ NEW: Resolution Modal */}
      {showResolveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Mark Report as Resolved</h3>
              <button
                onClick={() => {
                  setShowResolveModal(false);
                  setResolutionMessage('');
                  setRescueTeamFeedback('');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resolution Message from Rescue Team <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={resolutionMessage}
                  onChange={(e) => setResolutionMessage(e.target.value)}
                  placeholder="E.g., Fire extinguished at 3:45 PM. 5 people rescued safely. Area secured."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="4"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Feedback (Optional)
                </label>
                <textarea
                  value={rescueTeamFeedback}
                  onChange={(e) => setRescueTeamFeedback(e.target.value)}
                  placeholder="E.g., Required 2 fire trucks and 8 personnel. No casualties."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="3"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleResolveSubmit}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Submit & Resolve
                </button>
                <button
                  onClick={() => {
                    setShowResolveModal(false);
                    setResolutionMessage('');
                    setRescueTeamFeedback('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;