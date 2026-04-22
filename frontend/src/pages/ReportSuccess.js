import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const ReportSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const report = location.state?.report;
  const message = location.state?.message || 'Report submitted successfully!';

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      critical: 'bg-red-100 text-red-800'
    };
    return colors[severity] || colors.medium;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <CheckCircle className="w-20 h-20 text-green-500" />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          {message}
        </h1>
        
        <p className="text-center text-gray-600 mb-8">
          Your disaster report has been submitted and is pending verification by our team.
        </p>

        {/* Report Details */}
        {report && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Report Details</h2>
            
            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-700">Report ID:</span>
                <span className="ml-2 text-gray-600">{report._id}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Title:</span>
                <span className="ml-2 text-gray-600">{report.title}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Location:</span>
                <span className="ml-2 text-gray-600">{report.location}</span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Severity:</span>
                <span className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(report.severity)}`}>
                  {report.severity.toUpperCase()}
                </span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Status:</span>
                <span className="ml-2 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  PENDING
                </span>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Submitted:</span>
                <span className="ml-2 text-gray-600">
                  {new Date(report.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Information Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
          <ul className="list-disc list-inside text-blue-800 space-y-1 text-sm">
            <li>Our team will review your report within 24 hours</li>
            <li>You'll receive updates via email about the status</li>
            <li>You can track your report in the "My Reports" section</li>
            <li>Emergency services will be notified if necessary</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate('/reports')}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors"
          >
            View All Reports
          </button>
          
          <button
            onClick={() => navigate('/report')}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-md transition-colors"
          >
            Submit Another Report
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-6 rounded-md transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportSuccess;