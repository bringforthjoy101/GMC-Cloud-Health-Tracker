const Report = require('../models/Report');

exports.createReport = async (req, res, next) => {
  try {
    const report = await Report.create({ ...req.body, reportedBy: req.user.id });
    res.status(201).json({ status: 'success', data: report });
  } catch (error) {
    next(error);
  }
};

exports.getReports = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.resource) filter.resource = req.query.resource;

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const reports = await Report.find(filter)
      .populate('resource', 'name type')
      .populate('reportedBy', 'name email')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Report.countDocuments(filter);

    res.json({ status: 'success', results: reports.length, total, page, data: reports });
  } catch (error) {
    next(error);
  }
};

exports.resolveReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status: 'resolved', resolvedBy: req.user.id, resolvedAt: new Date() },
      { new: true }
    );
    if (!report) {
      return res.status(404).json({ status: 'fail', message: 'Report not found' });
    }
    res.json({ status: 'success', data: report });
  } catch (error) {
    next(error);
  }
};