import mongoose from 'mongoose';
import Project from '../models/Project.js';

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function getProjects(req, res, next) {
  try {
    const conditions = [];

    if (req.query.category && req.query.category !== 'All') {
      conditions.push({
        $or: [
          { category: req.query.category },
          { categories: req.query.category },
        ],
      });
    }

    if (req.query.featured === 'true') {
      conditions.push({ featured: true });
    }

    if (typeof req.query.search === 'string' && req.query.search.trim()) {
      const regex = new RegExp(escapeRegex(req.query.search.trim()), 'i');
      conditions.push({
        $or: [
          { title: regex },
          { shortDescription: regex },
          { fullDescription: regex },
          { technologies: regex },
          { keyFeatures: regex },
        ],
      });
    }

    const filter = conditions.length > 0 ? { $and: conditions } : {};

    const projects = await Project.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getProjectById(req, res, next) {
  try {
    const { id } = req.params;
    let project = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      project = await Project.findById(id).lean();
    }

    if (!project) {
      project = await Project.findOne({ projectId: id.toLowerCase() }).lean();
    }

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: project,
    });
  } catch (err) {
    return next(err);
  }
}

export async function createProject(req, res, next) {
  try {
    const project = await Project.create(req.body);
    return res.status(201).json({
      success: true,
      message: 'Project created successfully.',
      data: project,
    });
  } catch (err) {
    return next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { projectId: id.toLowerCase() };

    const updated = await Project.findOneAndUpdate(
      query,
      { $set: req.body },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully.',
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { projectId: id.toLowerCase() };

    const deleted = await Project.findOneAndDelete(query).lean();
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Project deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
}
