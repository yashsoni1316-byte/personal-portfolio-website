import { PROJECT_CATEGORIES, PROJECT_STATUSES } from '../models/Project.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidOptionalUrl(val) {
  if (val === undefined || val === null || val === '') return true;
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return true;
  return trimmed.startsWith('/') || trimmed.startsWith('#') || /^https?:\/\/.+/i.test(trimmed);
}

export function validateContactPayload(req, res, next) {
  const { name, email, subject, message } = req.body || {};
  const errors = [];

  if (typeof name !== 'string' || name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name must be at least 2 characters long.' });
  } else if (name.trim().length > 100) {
    errors.push({ field: 'name', message: 'Name cannot exceed 100 characters.' });
  }

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: 'email', message: 'Please provide a valid email address.' });
  }

  if (typeof subject !== 'string' || subject.trim().length < 3) {
    errors.push({ field: 'subject', message: 'Subject must be at least 3 characters long.' });
  } else if (subject.trim().length > 160) {
    errors.push({ field: 'subject', message: 'Subject cannot exceed 160 characters.' });
  }

  if (typeof message !== 'string' || message.trim().length < 10) {
    errors.push({ field: 'message', message: 'Message must be at least 10 characters long.' });
  } else if (message.trim().length > 3000) {
    errors.push({ field: 'message', message: 'Message cannot exceed 3000 characters.' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed. Please check your input fields.',
      errors,
    });
  }

  req.body = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: subject.trim(),
    message: message.trim(),
  };

  return next();
}

export function validateProjectPayload(req, res, next) {
  const {
    projectId,
    title,
    shortDescription,
    fullDescription,
    category,
    categories,
    technologies,
    status,
    thumbnail,
    githubUrl,
    liveUrl,
  } = req.body || {};

  const errors = [];

  if (typeof projectId !== 'string' || !/^[a-z0-9-]+$/i.test(projectId.trim())) {
    errors.push({
      field: 'projectId',
      message: 'Project ID slug must contain only letters, numbers, and hyphens.',
    });
  }

  if (typeof title !== 'string' || title.trim().length < 2) {
    errors.push({ field: 'title', message: 'Project title must be at least 2 characters.' });
  }

  if (typeof shortDescription !== 'string' || shortDescription.trim().length < 10) {
    errors.push({
      field: 'shortDescription',
      message: 'Short description must be at least 10 characters.',
    });
  }

  if (typeof fullDescription !== 'string' || fullDescription.trim().length < 20) {
    errors.push({
      field: 'fullDescription',
      message: 'Full description must be at least 20 characters.',
    });
  }

  if (!PROJECT_CATEGORIES.includes(category)) {
    errors.push({
      field: 'category',
      message: `Category must be one of: ${PROJECT_CATEGORIES.join(', ')}.`,
    });
  }

  if (
    categories !== undefined &&
    (!Array.isArray(categories) || categories.some((cat) => !PROJECT_CATEGORIES.includes(cat)))
  ) {
    errors.push({
      field: 'categories',
      message: `Each category must be one of: ${PROJECT_CATEGORIES.join(', ')}.`,
    });
  }

  if (!Array.isArray(technologies) || technologies.length === 0) {
    errors.push({
      field: 'technologies',
      message: 'Provide at least one technology in technologies array.',
    });
  }

  if (status !== undefined && !PROJECT_STATUSES.includes(status)) {
    errors.push({
      field: 'status',
      message: `Status must be one of: ${PROJECT_STATUSES.join(', ')}.`,
    });
  }

  if (!isValidOptionalUrl(thumbnail)) {
    errors.push({ field: 'thumbnail', message: 'Thumbnail must be a valid URL or /asset path.' });
  }

  if (!isValidOptionalUrl(githubUrl)) {
    errors.push({ field: 'githubUrl', message: 'GitHub URL must be empty or a valid http(s) URL.' });
  }

  if (!isValidOptionalUrl(liveUrl)) {
    errors.push({ field: 'liveUrl', message: 'Live demo URL must be empty or a valid http(s) URL.' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Project validation failed.',
      errors,
    });
  }

  return next();
}
