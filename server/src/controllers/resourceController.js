const Resource = require('../models/Resource');

exports.getAllResources = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.city) filter['address.city'] = new RegExp(req.query.city, 'i');
    if (req.query.isFree) filter.isFree = req.query.isFree === 'true';
    if (req.query.capacity) filter.capacity = req.query.capacity;
    if (req.query.isVerified) filter.isVerified = req.query.isVerified === 'true';
    if (req.query.insurance) filter.acceptsInsurance = req.query.insurance === 'true';

    // Text search
    if (req.query.search) {
      filter.$text = { $search: req.query.search };
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 20;
    const skip = (page - 1) * limit;

    const resources = await Resource.find(filter).skip(skip).limit(limit).sort({ averageRating: -1, createdAt: -1 });
    const total = await Resource.countDocuments(filter);

    res.json({
      status: 'success',
      results: resources.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: resources,
    });
  } catch (error) {
    next(error);
  }
};

exports.getResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ status: 'fail', message: 'Resource not found' });
    }
    res.json({ status: 'success', data: resource });
  } catch (error) {
    next(error);
  }
};

exports.createResource = async (req, res, next) => {
  try {
    const resource = await Resource.create({ ...req.body, verifiedBy: req.user?.id });
    res.status(201).json({ status: 'success', data: resource });
  } catch (error) {
    next(error);
  }
};

exports.updateResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!resource) {
      return res.status(404).json({ status: 'fail', message: 'Resource not found' });
    }
    res.json({ status: 'success', data: resource });
  } catch (error) {
    next(error);
  }
};

exports.deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ status: 'fail', message: 'Resource not found' });
    }
    res.status(204).json({ status: 'success', data: null });
  } catch (error) {
    next(error);
  }
};

exports.getResourcesNearby = async (req, res, next) => {
  try {
    const { longitude, latitude, distance = 10000 } = req.query;
    if (!longitude || !latitude) {
      return res.status(400).json({ status: 'fail', message: 'Please provide longitude and latitude' });
    }
    const resources = await Resource.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(longitude), parseFloat(latitude)] },
          $maxDistance: parseInt(distance, 10),
        },
      },
    }).limit(20);
    res.json({ status: 'success', results: resources.length, data: resources });
  } catch (error) {
    next(error);
  }
};

exports.getResourceStats = async (req, res, next) => {
  try {
    const stats = await Resource.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 }, avgRating: { $avg: '$averageRating' } } },
      { $sort: { count: -1 } },
    ]);
    const categoryStats = await Resource.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    const cityStats = await Resource.aggregate([
      { $group: { _id: '$address.city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);
    res.json({ status: 'success', data: { byType: stats, byCategory: categoryStats, byCity: cityStats } });
  } catch (error) {
    next(error);
  }
};