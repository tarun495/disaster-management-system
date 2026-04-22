// backend/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Import controller functions
const {
  createReport,
  getAllReports,
  getReportById,
  updateReportStatus,
  deleteReport,
  assignRescueTeam
} = require('../controllers/reportController');

// @route   POST /api/reports
// @access  Private
router.post('/', auth, upload.single('image'), createReport);

// @route   GET /api/reports
// @access  Private
router.get('/', auth, getAllReports);

// @route   GET /api/reports/:id
// @access  Private
router.get('/:id', auth, getReportById);

// @route   PATCH /api/reports/:id/status
// @access  Private/Admin
router.patch('/:id/status', auth, adminAuth, updateReportStatus);

// @route   PATCH /api/reports/:id/assign-team
// @access  Private/Admin
router.patch('/:id/assign-team', auth, adminAuth, assignRescueTeam);

// @route   DELETE /api/reports/:id
// @access  Private/Admin
router.delete('/:id', auth, adminAuth, deleteReport);

module.exports = router;
