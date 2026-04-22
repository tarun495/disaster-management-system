import React from 'react';
import { Clock, AlertCircle, CheckCircle } from 'lucide-react';
const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: { 
      bg: 'bg-yellow-100', 
      text: 'text-yellow-800', 
      icon: Clock,
      label: 'Pending' 
    },
    verified: { 
      bg: 'bg-blue-100', 
      text: 'text-blue-800', 
      icon: AlertCircle,
      label: 'Verified' 
    },
    resolved: { 
      bg: 'bg-green-100', 
      text: 'text-green-800', 
      icon: CheckCircle,
      label: 'Resolved' 
    }
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}>
      <Icon className="w-4 h-4 mr-1" />
      {config.label}
    </span>
  );
};

export default StatusBadge;
/* Rest of your CSS from the complete Home.css file I provided earlier... */