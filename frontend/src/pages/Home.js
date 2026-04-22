import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Shield, CheckCircle, TrendingUp } from 'lucide-react';
import { statsAPI } from '../services/api';
import './Home.css'; // 👈 IMPORT THE CSS FILE HERE

const Home = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    verified: 0,
    resolved: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await statsAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">Disaster Management and Reporting System</h1>
        <p className="hero-subtitle">
          Report disasters instantly, track their status in real-time, and help save lives through quick response coordination.
        </p>
        <div className="hero-buttons">
          <Link to="/report" className="btn-primary">
            Report Disaster
          </Link>
          <Link to="/reports" className="btn-secondary">
            View All Reports
          </Link>
        </div>
      </div>

      {/* Statistics Dashboard */}
      <div className="stats-section">
        <h2 className="stats-title">Live Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Reports</div>
            <div className="stat-description">All disaster incidents</div>
          </div>
          <div className="stat-card pending">
            <div className="stat-number">{stats.pending}</div>
            <div className="stat-label">Pending Review</div>
            <div className="stat-description">Awaiting verification</div>
          </div>
          <div className="stat-card verified">
            <div className="stat-number">{stats.verified}</div>
            <div className="stat-label">Verified</div>
            <div className="stat-description">Active incidents</div>
          </div>
          <div className="stat-card resolved">
            <div className="stat-number">{stats.resolved}</div>
            <div className="stat-label">Resolved</div>
            <div className="stat-description">Successfully handled</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="stats-title">How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon red">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="feature-title">Quick Reporting</h3>
            <p className="feature-description">
              Submit disaster reports with location, images, and detailed descriptions in seconds. Every minute counts in emergency situations.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon blue">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="feature-title">Admin Verification</h3>
            <p className="feature-description">
              Reports are verified by trained authorities to ensure authenticity and prioritize response efforts effectively.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon green">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="feature-title">Real-time Updates</h3>
            <p className="feature-description">
              Track report status from submission through verification to resolution with complete transparency.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta-section">
        <TrendingUp className="cta-icon" />
        <h2 className="cta-title">Be Part of the Solution</h2>
        <p className="cta-description">
          Your timely reports can help authorities respond faster and save lives. Join our community of responsible citizens making a difference.
        </p>
        <Link to="/register" className="btn-primary">
          Register Now
        </Link>
      </div>

      {/* Emergency Contacts */}
      <div className="emergency-section">
        <h3 className="emergency-title">Emergency Contacts</h3>
        <div className="emergency-grid">
          <div className="emergency-card">
            <p className="emergency-label">Emergency Services</p>
            <p className="emergency-value">911</p>
          </div>
          <div className="emergency-card">
            <p className="emergency-label">Disaster Helpline</p>
            <p className="emergency-value">1-800-DISASTER</p>
          </div>
          <div className="emergency-card">
            <p className="emergency-label">Support Email</p>
            <p className="emergency-email">support@disasteralert.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;