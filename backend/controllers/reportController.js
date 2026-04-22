// @desc    Update report status
// @route   PATCH /api/reports/:id/status
// @access  Private/Admin
const updateReportStatus = async (req, res) => {
  try {
    const { status, resolution_message, rescue_team_feedback } = req.body;

    // Validate status
    const validStatuses = ['pending', 'verified', 'assigned', 'resolved'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        message: 'Invalid status. Must be: pending, verified, assigned, or resolved' 
      });
    }

    // ✅ Validate resolution message for resolved status
    if (status === 'resolved' && !resolution_message) {
      return res.status(400).json({ 
        message: 'Resolution message is required when marking report as resolved' 
      });
    }

    // Find report
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Update status
    report.status = status;

    // Update verification details
    if (status === 'verified') {
      report.verifiedBy = req.user._id;
      report.verifiedAt = Date.now();
    }

    // ✅ Update resolution details with message
    if (status === 'resolved') {
      report.resolvedBy = req.user._id;
      report.resolvedAt = Date.now();
      report.resolution_message = resolution_message;
      
      // Optional rescue team feedback
      if (rescue_team_feedback) {
        report.rescue_team_feedback = rescue_team_feedback;
      }
      
      // Auto-verify if not already verified
      if (!report.verifiedBy) {
        report.verifiedBy = req.user._id;
        report.verifiedAt = Date.now();
      }
    }

    await report.save();

    // Populate user details
    await report.populate('reportedBy', 'name email');
    await report.populate('verifiedBy', 'name');
    await report.populate('resolvedBy', 'name');
    await report.populate('assignedBy', 'name');

    res.json(report);
  } catch (error) {
    console.error('Error updating report status:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Report not found' });
    }
    
    res.status(500).json({ 
      message: 'Failed to update report status',
      error: error.message 
    });
  }
};