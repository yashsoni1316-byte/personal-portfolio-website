import mongoose from 'mongoose';

export const PROJECT_CATEGORIES = [
  'Web Development',
  'AI & ML',
  'macOS Applications',
  'Healthcare',
];

export const PROJECT_STATUSES = [
  'Completed',
  'Active',
  'Prototype',
  'In Progress',
];

const optionalUrlValidator = {
  validator(value) {
    if (value === undefined || value === null || value === '') return true;
    if (value.startsWith('/') || value.startsWith('#')) return true;
    return /^https?:\/\/.+/i.test(value);
  },
  message: 'Link must be empty, a relative asset path (/...), or a valid http(s) URL.',
};

const projectSchema = new mongoose.Schema(
  {
    projectId: {
      type: String,
      required: [true, 'Project ID slug is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^[a-z0-9-]+$/, 'Project ID may only contain lowercase letters, numbers, and hyphens'],
    },
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      unique: true,
      minlength: [2, 'Project title must be at least 2 characters'],
      maxlength: [140, 'Project title cannot exceed 140 characters'],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      minlength: [10, 'Short description must be at least 10 characters'],
      maxlength: [320, 'Short description cannot exceed 320 characters'],
    },
    fullDescription: {
      type: String,
      required: [true, 'Full description is required'],
      trim: true,
      minlength: [20, 'Full description must be at least 20 characters'],
      maxlength: [3000, 'Full description cannot exceed 3000 characters'],
    },
    category: {
      type: String,
      enum: PROJECT_CATEGORIES,
      required: [true, 'Primary category is required'],
      trim: true,
    },
    categories: {
      type: [String],
      enum: PROJECT_CATEGORIES,
      default: undefined,
    },
    technologies: {
      type: [String],
      required: [true, 'At least one technology is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Technologies must contain at least one item',
      },
    },
    keyFeatures: {
      type: [String],
      default: [],
    },
    architecture: {
      type: String,
      trim: true,
      maxlength: [1500, 'Architecture summary cannot exceed 1500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: PROJECT_STATUSES,
      default: 'Completed',
      trim: true,
    },
    thumbnail: {
      type: String,
      trim: true,
      default: '',
      validate: optionalUrlValidator,
    },
    illustration: {
      type: String,
      trim: true,
      default: 'portfolio',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
      validate: optionalUrlValidator,
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
      validate: optionalUrlValidator,
    },
    sourceVerified: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model('Project', projectSchema);

export default Project;
