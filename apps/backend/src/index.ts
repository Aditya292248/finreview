import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

// Import route handlers
import aiRoutes from './routes/ai';
import uploadRoutes from './routes/upload';

// Load environment variables
// Try multiple possible locations (prioritize apps/backend/.env)
const possiblePaths = [
  path.join(__dirname, '../.env'), // apps/backend/.env (relative to compiled dist folder)
  path.resolve(process.cwd(), 'apps/backend/.env'), // apps/backend/.env (absolute from project root)
  path.join(process.cwd(), '.env'), // Root .env
  path.resolve(__dirname, '../../.env'), // Root .env (alternative path)
  '.env', // Current directory
];

let envLoaded = false;
let loadedPath = '';
let loadedResult: dotenv.DotenvConfigOutput | null = null;

for (const envPath of possiblePaths) {
  // Try multiple dotenv options
  const result1 = dotenv.config({ path: envPath });
  if (!result1.error && result1.parsed && Object.keys(result1.parsed).length > 0) {
    console.log('✅ Environment variables loaded from:', envPath);
    envLoaded = true;
    loadedPath = envPath;
    loadedResult = result1;
    break;
  }
  
  // Try with override option (to override system env vars)
  const result2 = dotenv.config({ path: envPath, override: true });
  if (!result2.error && result2.parsed && Object.keys(result2.parsed).length > 0) {
    console.log('✅ Environment variables loaded from:', envPath);
    envLoaded = true;
    loadedPath = envPath;
    loadedResult = result2;
    break;
  }
  
  // If file exists but no vars parsed, still mark as loaded for debugging
  if (fs.existsSync(envPath)) {
    if (!envLoaded || !process.env.OPENAI_API_KEY) {
      envLoaded = true;
      loadedPath = envPath;
      loadedResult = result1; // Use first result for debugging
      console.log('✅ Found .env file at:', envPath);
      if (!result1.parsed || Object.keys(result1.parsed || {}).length === 0) {
        console.log('⚠️  But dotenv parsed 0 variables from it');
      }
      // Continue to next path if this one didn't work
      if (!result1.parsed || Object.keys(result1.parsed || {}).length === 0) {
        continue;
      }
    }
  }
}

// Fallback: Manually parse .env if dotenv didn't work
if (envLoaded && loadedPath && !process.env.OPENAI_API_KEY) {
  const resolvedPath = path.resolve(loadedPath);
  console.log('🔄 Trying manual .env parsing as fallback...');
  console.log(`   Reading from: ${resolvedPath}`);
  try {
    // Read file - detect and handle UTF-16 encoding (common Windows issue)
    let fileContent: string;
    const buffer = fs.readFileSync(resolvedPath);
    
    // Check for UTF-16 BOMs
    if (buffer[0] === 0xFF && buffer[1] === 0xFE) {
      // UTF-16 LE BOM
      fileContent = buffer.toString('utf16le').substring(1); // Remove BOM
      console.log('   ⚠️  File is UTF-16LE encoded (Windows issue) - converting...');
    } else {
      // Try UTF-8
      fileContent = buffer.toString('utf8');
      // Check if it looks like UTF-16 without BOM (has null bytes)
      if (fileContent.charCodeAt(1) === 0 && fileContent.length > 1) {
        console.log('   ⚠️  Detected UTF-16 without BOM - converting...');
        fileContent = buffer.toString('utf16le');
      }
    }
    
    // Remove UTF-8 BOM if present
    if (fileContent.charCodeAt(0) === 0xFEFF) {
      fileContent = fileContent.slice(1);
      console.log('   ✓ Removed UTF-8 BOM from file');
    }
    
    // Remove any null bytes (UTF-16 artifacts if conversion didn't work properly)
    fileContent = fileContent.replace(/\u0000/g, '');
    
    console.log('   ✓ File read and cleaned');
    
    // Split by line and process all lines (don't filter yet - we'll check in the loop)
    const allLines = fileContent.split(/\r?\n/);
    const lines = allLines;
    console.log(`   Total lines in file: ${allLines.length}`);
    
    console.log(`   Processing ${lines.length} line(s)...`);
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      
      // Skip empty lines
      if (!trimmed) {
        console.log(`   Line ${i + 1}: Skipped (empty)`);
        continue;
      }
      
      // Skip comments
      if (trimmed.startsWith('#')) {
        console.log(`   Line ${i + 1}: Skipped (comment)`);
        continue;
      }
      
      // Check if line has = sign
      const equalsIndex = trimmed.indexOf('=');
      if (equalsIndex === -1) {
        console.log(`   Line ${i + 1}: ⚠️  Skipped (no = sign): ${trimmed.substring(0, 40)}...`);
        continue;
      }
      
      let key = trimmed.substring(0, equalsIndex).trim();
      let value = trimmed.substring(equalsIndex + 1).trim();
      
      // Remove any invisible/hidden characters from key (BOM, zero-width spaces, null bytes, etc.)
      key = key.replace(/[\u200B-\u200D\uFEFF\u0000]/g, '').trim();
      value = value.replace(/\u0000/g, '').trim(); // Also clean value
      
      // Skip if key is empty
      if (!key) {
        console.log(`   Line ${i + 1}: ⚠️  Skipped (empty key after cleanup)`);
        continue;
      }
      
      // Remove quotes if present
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1).trim();
      }
      
      // Debug: Show exact key name (in case of hidden chars)
      const keyDebug = JSON.stringify(key);
      console.log(`   Line ${i + 1}: Parsing key: ${keyDebug} (length: ${key.length} chars)`);
      
      // Set environment variable - use bracket notation to ensure unused characters don't matter
      process.env[key] = value;
      const preview = value.length > 30 ? value.substring(0, 30) + '...' : value;
      console.log(`   Line ${i + 1}: ✓ Set process.env[${keyDebug}] = ${preview}`);
      
      // Immediately verify using bracket notation
      const verifyValue = process.env[key];
      if (verifyValue) {
        console.log(`   ✓✓ Verified: process.env[${keyDebug}] exists (length: ${verifyValue.length})`);
      } else {
        console.error(`   ⚠️  FAILED: process.env[${keyDebug}] is undefined after setting!`);
      }
      
      // Special check for OPENAI_API_KEY with exact match
      if (key === 'OPENAI_API_KEY' || key.replace(/\s/g, '') === 'OPENAI_API_KEY') {
        console.log(`   🎯 OPENAI_API_KEY detected! Verifying...`);
        const exactCheck = process.env['OPENAI_API_KEY'];
        console.log(`   🎯 process.env['OPENAI_API_KEY'] = ${exactCheck ? 'EXISTS (' + exactCheck.length + ' chars)' : 'UNDEFINED'}`);
      }
    }
    
    // Verify OPENAI_API_KEY was loaded
    const finalCheck = process.env.OPENAI_API_KEY;
    if (finalCheck) {
      const keyPreview = finalCheck.substring(0, 7) + '...' + finalCheck.slice(-4);
      console.log(`✅ Manual parsing successful - OPENAI_API_KEY is now set: ${keyPreview}`);
      console.log(`   Key length: ${finalCheck.length} characters`);
    } else {
      console.error('❌ Manual parsing completed but OPENAI_API_KEY still not found!');
      console.error('   This is strange - the parser said it loaded it but it\'s not in process.env');
      console.error('   Check that your .env file has: OPENAI_API_KEY=your_key');
      // Try to see what's in process.env
      console.error('   Debug - all env vars starting with OPEN:', Object.keys(process.env).filter(k => k.includes('OPEN')));
    }
  } catch (err) {
    console.error('⚠️  Manual parsing also failed:', err);
  }
}

if (!envLoaded) {
  console.warn('⚠️  Could not find .env file. Tried:', possiblePaths);
} else {
  // Debug: Check file contents (safely)
  try {
    const fileContent = fs.readFileSync(loadedPath, 'utf8');
    const allLines = fileContent.split(/\r?\n/);
    const lines = allLines.filter(line => line.trim() && !line.trim().startsWith('#'));
    
    console.log(`📄 Total lines in .env file: ${allLines.length}`);
    console.log(`📄 Non-comment lines: ${lines.length}`);
    
    if (lines.length === 0) {
      console.error('⚠️  .env file is empty or contains only comments!');
    } else {
      // Show first part of each line (to help debug formatting)
      lines.forEach((line, idx) => {
        const trimmed = line.trim();
        const hasEquals = trimmed.includes('=');
        const varName = hasEquals ? trimmed.split('=')[0].trim() : trimmed.substring(0, 20);
        const hasValue = hasEquals && trimmed.split('=')[1]?.trim().length > 0;
        
        console.log(`   Line ${idx + 1}: ${varName}=${hasValue ? '[value present]' : '[empty value]'}`);
        
        // Check for common issues
        if (trimmed.includes('OPENAI_API_KEY')) {
          const parts = trimmed.split('=');
          if (parts.length !== 2) {
            console.error(`     ⚠️  Line has ${parts.length} parts (should be 2: key=value)`);
          }
          if (parts[1] && parts[1].trim().length === 0) {
            console.error(`     ⚠️  Value is empty!`);
          }
          if (parts[1] && (parts[1].trim().startsWith('"') || parts[1].trim().startsWith("'"))) {
            console.error(`     ⚠️  Value has quotes - remove them!`);
          }
        }
      });
    }
    
    // Check for BOM or encoding issues
    if (fileContent.charCodeAt(0) === 0xFEFF) {
      console.error('⚠️  File has UTF-8 BOM - this might cause issues');
    }
  } catch (err) {
    console.error('⚠️  Could not read .env file:', err);
  }
  
  // Debug: Show what variables were loaded (but not their values)
  const loadedVars = Object.keys(loadedResult?.parsed || {});
  console.log('📋 Loaded environment variables:', loadedVars.length > 0 ? loadedVars : 'none found');
  
  // Check for common typos
  const possibleTypoKeys = ['OPENAI_API', 'OPEN_AI_API_KEY', 'OPENAIKEY'];
  const foundKey = possibleTypoKeys.find(key => process.env[key]);
  if (foundKey) {
    console.error(`⚠️  Found key with different name: ${foundKey}`);
    console.error('   Please use OPENAI_API_KEY (with underscores, all caps)');
  }
}

// Check if OPENAI_API_KEY is set and valid
if (!process.env.OPENAI_API_KEY) {
  console.error('❌ OPENAI_API_KEY is not set!');
  console.error('📁 .env file location:', loadedPath || 'not found');
  console.error('');
  console.error('Please check your .env file contains exactly this line (no quotes, no spaces):');
  console.error('OPENAI_API_KEY=sk-proj-your-actual-key-here');
  console.error('');
  console.error('Common issues:');
  console.error('  - Variable name has typo (must be OPENAI_API_KEY)');
  console.error('  - Line is commented out with #');
  console.error('  - Extra spaces around = sign');
  console.error('  - Quotes around the value');
  console.error('  - Empty or placeholder value');
} else {
  // Trim any whitespace (common issue when copying keys)
  process.env.OPENAI_API_KEY = process.env.OPENAI_API_KEY.trim();
  
  // Remove quotes if present (common mistake)
  if ((process.env.OPENAI_API_KEY.startsWith('"') && process.env.OPENAI_API_KEY.endsWith('"')) ||
      (process.env.OPENAI_API_KEY.startsWith("'") && process.env.OPENAI_API_KEY.endsWith("'"))) {
    process.env.OPENAI_API_KEY = process.env.OPENAI_API_KEY.slice(1, -1).trim();
  }
  
  // Validate key format
  if (process.env.OPENAI_API_KEY === 'your_openai_api_key_here' || 
      process.env.OPENAI_API_KEY === 'your_key_here' ||
      process.env.OPENAI_API_KEY.length < 20) {
    console.error('❌ OPENAI_API_KEY appears to be a placeholder or invalid!');
    console.error('Please set a real API key from https://platform.openai.com/api-keys');
  } else {
    const keyPreview = process.env.OPENAI_API_KEY.substring(0, 7) + '...' + process.env.OPENAI_API_KEY.slice(-4);
    console.log('✅ OPENAI_API_KEY is configured:', keyPreview);
  }
}

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Compression middleware
app.use(compression());

// Logging middleware
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API routes
app.use('/api/ai', aiRoutes);
app.use('/api/upload', uploadRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'FinReview Backend API',
    version: '1.0.0',
  });
});

// Serve static files from frontend build in production
if (process.env.NODE_ENV === 'production') {
  const frontendBuildPath = path.join(__dirname, '../../frontend/dist');
  app.use(express.static(frontendBuildPath));
  
  // Handle React routing, return all requests to React app
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendBuildPath, 'index.html'));
  });
}

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'File too large. Maximum size is 10MB.',
    });
  }
  
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 FinReview Backend running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
});

export default app;
