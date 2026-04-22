import React, { useContext, useState } from 'react';
import { MapPin, User, Calendar, Trash2, Eye, EyeOff, Users } from 'lucide-react';
import StatusBadge from './StatusBadge';
import LocationMap from './LocationMap';
import { AuthContext } from '../context/AuthContext';
import { reportAPI } from '../services/api';
import './ReportCard.css'; 

const ReportCard = ({ report, onStatusChange, onDelete }) => {
  const { user } = useContext(AuthContext);
  const [showMap, setShowMap] = useState(false);
  const [showAssignTeam, setShowAssignTeam] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [assigning, setAssigning] = useState(false);

  const severityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-orange-100 text-orange-800',
    high: 'bg-red-100 text-red-800',
    critical: 'bg-purple-100 text-purple-800'
  };

  // Disaster type to rescue team mapping with recommendations
  const disasterTeamMapping = {
    fire: 'fire_emergency_services',
    flood: 'national_disaster_response_force',
    road_accident: 'police_department',
    earthquake: 'earthquake_disaster_assistance_team',
    cyclone: 'indian_coast_guard',
    landslide: 'state_disaster_response_team',
    other: 'other'
  };

  const rescueTeams = {
    fire_emergency_services: 'Fire and Emergency Services',
    national_disaster_response_force: 'National Disaster Response Force (NDRF)',
    police_department: 'Police Department',
    earthquake_disaster_assistance_team: 'Earthquake Disaster Assistance Team',
    indian_coast_guard: 'Indian Coast Guard',
    state_disaster_response_team: 'State Disaster Response Team',
    other: 'Other Emergency Services'
  };

  const disasterTypeLabels = {
    fire: 'Fire',
    flood: 'Flood',
    road_accident: 'Road Accident',
    earthquake: 'Earthquake',
    cyclone: 'Cyclone',
    landslide: 'Landslide',
    other: 'Other'
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await reportAPI.updateStatus(report._id, { status: newStatus, adminId: user.id });
      onStatusChange(report._id, newStatus);
      alert('Report status updated successfully!');
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const handleAssignTeam = async () => {
    if (!selectedTeam) {
      alert('Please select a rescue team');
      return;
    }

    setAssigning(true);
    try {
      const response = await reportAPI.assignRescueTeam(report._id, { rescueTeam: selectedTeam });
      alert(`${rescueTeams[selectedTeam]} has been assigned successfully!`);
      setShowAssignTeam(false);
      // Update the report in parent component
      onStatusChange(report._id, 'assigned', response.data);
      window.location.reload(); // Refresh to show updated data
    } catch (error) {
      alert('Failed to assign rescue team');
      console.error(error);
    } finally {
      setAssigning(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await reportAPI.delete(report._id);
        onDelete(report._id);
        alert('Report deleted successfully!');
      } catch (error) {
        alert('Failed to delete report');
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    const normalizedPath = imagePath.replace(/\\/g, '/');
    return `http://localhost:5000/${normalizedPath}`;
  };

  const hasCoordinates = report.latitude && report.longitude;
  const recommendedTeam = disasterTeamMapping[report.disasterType] || 'other';

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="md:flex">
        {report.image && (
          <div className="md:w-1/3">
            <img
              src={getImageUrl(report.image)}
              alt={report.title}
              className="w-full h-64 object-cover"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?w=400';
              }}
            />
          </div>
        )}
        <div className={`p-6 ${report.image ? 'md:w-2/3' : 'w-full'}`}>
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-2xl font-bold text-gray-800">{report.title}</h3>
              <p className="text-sm text-blue-600 font-medium mt-1">
                Type: {disasterTypeLabels[report.disasterType] || report.disasterType}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className={`px-2 py-1 rounded text-xs font-semibold ${severityColors[report.severity]}`}>
                {report.severity.toUpperCase()}
              </span>
              <StatusBadge status={report.status} />
            </div>
          </div>
          
          <p className="text-gray-600 mb-4">{report.description}</p>
          
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-gray-500 text-sm">
              <MapPin className="w-4 h-4 mr-2" />
              {report.location}
              {hasCoordinates && (
                <span className="ml-2 text-xs">
                  ({report.latitude.toFixed(4)}, {report.longitude.toFixed(4)})
                </span>
              )}
            </div>
            
            <div className="flex items-center text-gray-500 text-sm">
              <User className="w-4 h-4 mr-2" />
              Reported by {report.reporterName || 'Anonymous'}
            </div>

            <div className="flex items-center text-gray-500 text-sm">
              <Calendar className="w-4 h-4 mr-2" />
              {formatDate(report.createdAt)}
            </div>

            {/* Show assigned rescue team */}
            {report.rescueTeam && (
              <div className="flex items-center text-green-600 text-sm font-medium bg-green-50 p-2 rounded">
                <Users className="w-4 h-4 mr-2" />
                Assigned to: {rescueTeams[report.rescueTeam]}
              </div>
            )}
          </div>

          {/* Map Toggle Button */}
          {hasCoordinates && (
            <div className="mb-4">
              <button
                onClick={() => setShowMap(!showMap)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
              >
                {showMap ? (
                  <>
                    <EyeOff className="w-4 h-4" />
                    Hide Location Map
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    View Location on Map
                  </>
                )}
              </button>
            </div>
          )}

          {/* Map Display */}
          {showMap && hasCoordinates && (
            <div className="mb-4 border-2 border-blue-200 rounded-lg overflow-hidden">
              <LocationMap
                latitude={report.latitude}
                longitude={report.longitude}
                title={report.title}
                location={report.location}
                height="350px"
              />
            </div>
          )}

          {/* Admin Actions */}
          {user && user.role === 'admin' && (
            <div className="space-y-3">
              <div className="flex gap-2 flex-wrap">
                {report.status === 'pending' && (
                  <button
                    onClick={() => handleStatusChange('verified')}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
                  >
                    Verify Report
                  </button>
                )}
                
                {/* Assign Rescue Team Button */}
                {(report.status === 'verified' || report.status === 'pending') && !report.rescueTeam && (
                  <button
                    onClick={() => setShowAssignTeam(!showAssignTeam)}
                    className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition text-sm flex items-center gap-1"
                  >
                    <Users className="w-4 h-4" />
                    Assign Rescue Team
                  </button>
                )}

                {report.status === 'assigned' && (
                  <button
                    onClick={() => handleStatusChange('resolved')}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm"
                  >
                    Mark as Resolved
                  </button>
                )}
                
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>

              {/* Assign Team Dropdown */}
              {showAssignTeam && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Assign Rescue Team</h4>
                  
                  {/* Recommended team */}
                  <div className="mb-3 p-2 bg-blue-50 border border-blue-200 rounded text-sm">
                    <strong>Recommended:</strong> {rescueTeams[recommendedTeam]}
                  </div>

                  <select
                    value={selectedTeam}
                    onChange={(e) => setSelectedTeam(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded mb-3 focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Select Rescue Team...</option>
                    {Object.entries(rescueTeams).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>

                  <div className="flex gap-2">
                    <button
                      onClick={handleAssignTeam}
                      disabled={assigning || !selectedTeam}
                      className="flex-1 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition text-sm disabled:bg-gray-400"
                    >
                      {assigning ? 'Assigning...' : 'Confirm Assignment'}
                    </button>
                    <button
                      onClick={() => setShowAssignTeam(false)}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {report.status === 'verified' && report.verifiedAt && (
            <div className="mt-3 text-xs text-gray-500 border-t pt-2">
              Verified on {formatDate(report.verifiedAt)}
            </div>
          )}
          {report.status === 'assigned' && report.assignedAt && (
            <div className="mt-3 text-xs text-gray-500 border-t pt-2">
              Rescue team assigned on {formatDate(report.assignedAt)}
            </div>
          )}
          {report.status === 'resolved' && report.resolvedAt && (
            <div className="mt-3 text-xs text-gray-500 border-t pt-2">
              Resolved on {formatDate(report.resolvedAt)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportCard;