import 'dotenv/config';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import Project from '../models/Project.js';
import { connectDatabase } from '../config/db.js';

const LEGACY_SAMPLE_TITLES = [
  'AI Travel Itinerary Planner',
  'Hospital FCFS Scheduler',
  'Personal Portfolio Website',
];

/**
 * Editable, verified project catalog derived from inspected project repositories.
 * Update githubUrl, liveUrl, thumbnail, or status whenever repositories or deployments go live.
 */
export const VERIFIED_PROJECTS = [
  {
    projectId: 'm3-gamebridge',
    title: 'M3 GameBridge – Native macOS Gaming',
    shortDescription:
      'Open-source native macOS Windows game launcher built with Swift, SwiftUI, SQLite, and Wine compatibility layers for Apple Silicon.',
    fullDescription:
      'M3 GameBridge is a native macOS desktop application engineered for Apple Silicon Macs (M1, M2, M3, M4+) to organize, configure, install, and launch Windows games through existing open-source compatibility layers such as Homebrew Wine, Gcenx Wine builds, WhiskyWine, Kegworks, CrossOver, and Apple Game Porting Toolkit.',
    category: 'macOS Applications',
    categories: ['macOS Applications'],
    technologies: [
      'Swift',
      'SwiftUI',
      'SQLite',
      'Metal',
      'IOKit',
      'DiskArbitration',
      'Wine',
    ],
    keyFeatures: [
      'Native Apple Silicon dark interface with 7 sections (Home, My Games, Add Game, Compatibility Engines, Downloads, Performance, Settings).',
      'SQLite game library storing game metadata, executable paths, play counts, timestamps, and per-game graphics settings.',
      'Recursive .exe scanner and confirmation-gated Windows .exe / .msi installer flow inside isolated Wine prefixes.',
      'Compatibility engine manager with architecture detection (arm64, Universal, x86_64/Rosetta) and SHA-256 verified downloads.',
      'External exFAT & internal APFS storage manager with disconnected-drive checks and rollback-safe game relocation.',
      'Live Darwin Mach CPU/Memory telemetry, Metal Performance HUD toggles, process controls, and exportable Wine logs.',
    ],
    architecture:
      'Modular Swift Package separating M3GameBridgeCore (domain models, SQLite3 WAL database layer, path/URL security validators, and 9 service managers) from M3GameBridgeApp (SwiftUI views) and M3GameBridgeCoreTests.',
    status: 'Completed',
    thumbnail: '',
    illustration: 'gamebridge',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 1,
  },
  {
    projectId: 'macora',
    title: 'Macora – Native macOS Software',
    shortDescription:
      'Native macOS super-app integrating a live system dashboard, multi-provider NOVA AI assistant, smart cleaner, clipboard history, and window snapping.',
    fullDescription:
      'MACORA is a native macOS 14+ application built in Swift and SwiftUI featuring a glassmorphism design system, system telemetry dashboard, Touch ID security controls, and NOVA—a multi-provider AI assistant supporting streaming chat, Apple Speech voice input, and approval-gated macOS automation tools.',
    category: 'macOS Applications',
    categories: ['macOS Applications', 'AI & ML'],
    technologies: [
      'Swift',
      'SwiftUI',
      'macOS Keychain',
      'Speech Framework',
      'LocalAuthentication',
      'OpenAI / Anthropic / Gemini / Ollama',
    ],
    keyFeatures: [
      'Live system stats dashboard monitoring CPU, RAM, disk, and battery alongside onboarding and theme customization.',
      'NOVA AI assistant with streaming chat, multilingual Apple Speech voice transcription, memory system, and approval-gated tool execution.',
      'Multi-provider AI integration (OpenAI, Anthropic, Google Gemini, and local Ollama) with API keys stored exclusively in macOS Keychain.',
      'Smart storage cleaner, Clipboard Pro (history, pin, search), Window Manager layouts, and Quick Launcher (⌥Space).',
      'Dynamic Notch floating panel, Control Center quick toggles, Battery/Audio/Touchpad Studios, and Touch ID app lock.',
    ],
    architecture:
      'Structured SwiftUI Xcode project organized into App/Core (AppState), DesignSystem (glassmorphism tokens), Features (Dashboard, NOVA, Cleaner, Clipboard, Security, WindowManager, Performance, ControlCenter), and Services (AI, Speech, SystemInfo, Keychain).',
    status: 'Completed',
    thumbnail: '',
    illustration: 'macora',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 2,
  },
  {
    projectId: 'pibox-live',
    title: 'PiBOX – macOS Live Video',
    shortDescription:
      'Low-latency native macOS HDMI preview app for PlayStation 4 via USB 3.0 capture cards using zero-copy Metal shaders and AVFoundation.',
    fullDescription:
      'PiBOX Live is a native macOS application built with Swift, SwiftUI, AVFoundation, and Metal for previewing live PlayStation 4 video feeds from USB 3.0 UVC HDMI capture cards on Apple Silicon with minimal pipeline latency and zero recording bloat.',
    category: 'macOS Applications',
    categories: ['macOS Applications'],
    technologies: ['Swift', 'SwiftUI', 'Metal', 'AVFoundation', 'CoreVideo'],
    keyFeatures: [
      'Zero-copy Metal rendering pipeline using CVMetalTextureCacheCreateTextureFromImage on Apple Silicon Unified Memory.',
      'Single-pass Metal fragment shader converting BT.709 NV12 (Bi-Planar YCbCr) video buffers directly to sRGB on the GPU.',
      'Automatic UVC capture card discovery prioritizing external HDMI capture devices over built-in cameras with live hot-plug reconnect.',
      'Dedicated userInteractive serial capture queue with alwaysDiscardsLateVideoFrames enabled to prevent frame backlog.',
      'Auto-hiding floating control bar, 16:9 aspect ratio preservation, fullscreen mode (⌘F), and real-time Diagnostics HUD (D).',
    ],
    architecture:
      'Swift Package and Xcode bundle partitioned into Capture (CaptureDeviceManager, CaptureManager, PermissionsManager), Rendering (MetalRenderer, MetalShaders, MetalVideoView), Diagnostics (PerformanceMonitor, DiagnosticsView), and SwiftUI Views.',
    status: 'Completed',
    thumbnail: '',
    illustration: 'pibox',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 3,
  },
  {
    projectId: 'smarttrip',
    title: 'SmartTrip – Travel Planning Application',
    shortDescription:
      'Full-stack Flask and SQLite travel itinerary planner with a rule-based recommendation engine, budget tracker, and day-wise customization.',
    fullDescription:
      'SmartTrip is a full-stack web application built with Python Flask, SQLite, HTML5, CSS3, and Bootstrap 5 that generates personalized day-by-day travel itineraries from destination, travel dates, budget, pace, and user interest inputs.',
    category: 'Web Development',
    categories: ['Web Development'],
    technologies: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'Bootstrap 5', 'Jinja2'],
    keyFeatures: [
      'Rule-based RecommendationEngine filtering local attractions by destination, scoring interest alignment/popularity, and explaining each selection.',
      'Pace-aware day allocation (Relaxed, Moderate, Fast) with automatic budget aggregation across attractions, hotels, and transport.',
      'Interactive itinerary regeneration and manual day-level customization (add, edit, and delete activities).',
      'Role-based Traveler and Admin accounts allowing admins to manage destinations, attractions, duration, and popularity.',
      'CSS-optimized printable trip summary view for exporting planned itineraries.',
    ],
    architecture:
      'Modular Flask blueprint architecture (main_routes, auth_routes, user_routes, admin_routes) paired with SQLite persistence (models/database.py), Jinja2 templates, and the RecommendationEngine module (utils/recommendation.py).',
    status: 'Completed',
    thumbnail: '',
    illustration: 'smarttrip',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 4,
  },
  {
    projectId: 'smart-healthcare',
    title: 'Smart Healthcare',
    shortDescription:
      'Machine learning diabetes risk analytics web app combining PCA dimensionality reduction, Gini & Entropy Decision Trees, and Streamlit.',
    fullDescription:
      'Smart Healthcare Patient Disease Risk Analytics is a Python machine learning application trained on the Pima Indians Diabetes Dataset (768 patient records, 8 clinical features) that preprocesses patient metrics with StandardScaler and PCA (95% variance retention) before classifying risk using Gini and Entropy Decision Tree models.',
    category: 'AI & ML',
    categories: ['AI & ML', 'Healthcare'],
    technologies: [
      'Python',
      'Streamlit',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Joblib',
    ],
    keyFeatures: [
      'Preprocesses 8 clinical features with zero-value median imputation, 70/30 train-test split, StandardScaler, and PCA (95% variance).',
      'Trains and benchmarks two Decision Tree classifiers (Gini Index vs. Entropy / Information Gain).',
      'Evaluates both models across Accuracy, Precision, Recall, F1 Score, and confusion matrices.',
      'Multi-page Streamlit interface featuring Home & Predict, Model Comparison Dashboard, and Project Overview pages.',
      'Persists trained scaler, PCA transformer, models, evaluation metrics, and diagnostic plots via joblib.',
    ],
    architecture:
      'Two-stage workflow: an offline training pipeline (train_model.py) generating serialized .pkl models and evaluation plots in models/, loaded with @st.cache_resource by the Streamlit app (app.py).',
    status: 'Completed',
    thumbnail: '',
    illustration: 'healthcare',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 5,
  },
  {
    projectId: 'lifelink',
    title: 'LifeLink',
    shortDescription:
      'Organ donation and emergency transplant coordination prototype built with React 18, Tailwind CSS, Chart.js, Flask, JWT auth, and SQLite3.',
    fullDescription:
      'LifeLink is an educational healthcare coordination prototype connecting hospitals, national transplant coordinators, and citizens through role-based portals, emergency requirement triage, Chart.js demand analytics, simulated cold-ischemia bio-bank telemetry, and awareness pledge certificates.',
    category: 'Healthcare',
    categories: ['Healthcare', 'Web Development', 'AI & ML'],
    technologies: [
      'React 18',
      'Tailwind CSS',
      'Vite',
      'Chart.js',
      'Lucide React',
      'Python',
      'Flask',
      'PyJWT',
      'SQLite3',
    ],
    keyFeatures: [
      'Role-based authentication (Hospital Staff, National Coordinator Admin, Patient/Citizen) using PBKDF2 SHA-256 hashing and JWT tokens.',
      'Hospital organ requirement registration form capturing organ type, blood group, patient count, urgency tier, and clinical notes.',
      'Coordinator Control Center with Chart.js demand/urgency/status charts, triage transitions, and hospital verification toggles.',
      'Simulated bio-bank telemetry dashboard featuring color-coded cold-ischemia preservation countdowns and live simulation updates.',
      'In-app notification center with polling, plus educational organ donation FAQs, myth comparison, and printable awareness certificates.',
    ],
    architecture:
      'Decoupled React 18 + Tailwind CSS SPA (frontend/) communicating via Bearer JWT requests with a Python Flask 3 REST API (backend/app.py) backed by SQLite3 (WAL mode); repository also houses an auxiliary road_accident_ml Scikit-learn + Streamlit module.',
    status: 'Prototype',
    thumbnail: '',
    illustration: 'lifelink',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 6,
  },
  {
    projectId: 'full-stack-portfolio-website',
    title: 'Full Stack Portfolio Website',
    shortDescription:
      'Database-driven developer portfolio built with React, Vite, Custom CSS, Framer Motion, Express.js, and MongoDB for the Thiranex internship.',
    fullDescription:
      'Official Full Stack Development internship portfolio engineered with React 19, Vite, modular Custom CSS, Framer Motion, Node.js, Express.js, and MongoDB (Mongoose), featuring dynamic project filtering, search, dedicated project detail pages, protected admin write routes, and a validated contact API.',
    category: 'Web Development',
    categories: ['Web Development'],
    technologies: [
      'React 19',
      'Vite',
      'Custom CSS',
      'Framer Motion',
      'Lucide React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
    ],
    keyFeatures: [
      'Dark navy and electric blue responsive UI built entirely with Custom CSS design tokens and Framer Motion animations.',
      'MongoDB-backed project catalog with category filtering, keyword search, abstract CSS illustrations, and dedicated detail views.',
      'Functional contact form with client-side and server-side validation persisting inquiries to MongoDB.',
      'Security-hardened Express API with Helmet, CORS allowlisting, and API-key protected admin project mutations.',
      'Structured sections for About, Technical Skills, Experience (Thiranex EduTech LLP), Education (TCET Mumbai), and downloadable PDF resume.',
    ],
    architecture:
      'Monorepo separating the React + Vite frontend (client/) from the Express.js + Mongoose REST API (server/) with Project and ContactMessage collections in MongoDB.',
    status: 'Active',
    thumbnail: '',
    illustration: 'portfolio',
    githubUrl: '',
    liveUrl: '',
    sourceVerified: true,
    featured: true,
    order: 7,
  },
];

export async function ensureDefaultProjects() {
  // Remove superseded initial placeholder records if present
  await Project.deleteMany({
    title: { $in: LEGACY_SAMPLE_TITLES },
    projectId: { $nin: VERIFIED_PROJECTS.map((p) => p.projectId) },
  });

  const existingIds = new Set(
    (await Project.find({}, { projectId: 1 }).lean()).map((doc) => doc.projectId)
  );

  const missing = VERIFIED_PROJECTS.filter((p) => !existingIds.has(p.projectId));
  if (missing.length === 0) {
    return { seeded: false, count: existingIds.size };
  }

  for (const project of missing) {
    await Project.findOneAndUpdate(
      { projectId: project.projectId },
      { $set: project },
      { upsert: true, new: true, runValidators: true }
    );
  }

  return { seeded: true, count: VERIFIED_PROJECTS.length };
}

async function runSeedCli() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/yash_soni_portfolio';
  await connectDatabase(mongoUri);

  // Clean up legacy placeholder records before upserting the verified 7-project catalog
  await Project.deleteMany({
    projectId: { $nin: VERIFIED_PROJECTS.map((p) => p.projectId) },
  });

  for (const project of VERIFIED_PROJECTS) {
    await Project.findOneAndUpdate(
      { projectId: project.projectId },
      { $set: project },
      { upsert: true, new: true, runValidators: true }
    );
  }

  console.log(`Seeded/updated ${VERIFIED_PROJECTS.length} verified portfolio projects in MongoDB.`);
  await mongoose.disconnect();
}

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile)) {
  runSeedCli().catch((err) => {
    console.error('Failed to seed projects:', err);
    process.exit(1);
  });
}
