import express from 'express';
import multer from 'multer';
import pdf from 'pdf-parse';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB default
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = (process.env.ALLOWED_FILE_TYPES || 'application/pdf,text/plain').split(',');
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF and text files are allowed.'));
    }
  },
});

// POST /api/upload/pdf - Handle PDF file uploads
router.post('/pdf', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded',
        message: 'Please select a PDF file to upload.',
      });
    }
    
    if (req.file.mimetype !== 'application/pdf') {
      return res.status(400).json({
        error: 'Invalid file type',
        message: 'Only PDF files are allowed.',
      });
    }
    
    // Parse PDF content
    const pdfData = await pdf(req.file.buffer);
    
    if (!pdfData.text || pdfData.text.trim().length === 0) {
      return res.status(400).json({
        error: 'Empty PDF',
        message: 'The uploaded PDF does not contain any readable text.',
      });
    }
    
    // Extract metadata
    const metadata = {
      pages: pdfData.numpages,
      info: pdfData.info || {},
      version: pdfData.version || 'Unknown',
    };
    
    // Clean and format text
    const cleanedText = pdfData.text
      .replace(/\s+/g, ' ') // Replace multiple spaces with single space
      .replace(/\n+/g, '\n') // Replace multiple newlines with single newline
      .trim();
    
    res.json({
      success: true,
      content: cleanedText,
      metadata,
      fileSize: req.file.size,
      timestamp: new Date().toISOString(),
    });
    
  } catch (error: any) {
    console.error('PDF Upload Error:', error);
    
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        error: 'File too large',
        message: `Maximum file size is ${parseInt(process.env.MAX_FILE_SIZE || '10485760') / 1024 / 1024}MB`,
      });
    }
    
    if (error.message.includes('Invalid file type')) {
      return res.status(400).json({
        error: 'Invalid file type',
        message: error.message,
      });
    }
    
    res.status(500).json({
      error: 'Failed to process PDF',
      message: 'Please try again with a different file.',
    });
  }
});

// POST /api/upload/text - Handle text content uploads
router.post('/text', async (req, res) => {
  try {
    const { content, filename } = req.body;
    
    if (!content || typeof content !== 'string') {
      return res.status(400).json({
        error: 'Content is required',
        message: 'Please provide text content to process.',
      });
    }
    
    if (content.length > 100000) { // 100KB limit for text
      return res.status(413).json({
        error: 'Content too large',
        message: 'Maximum content size is 100KB',
      });
    }
    
    // Clean and format text
    const cleanedText = content
      .replace(/\s+/g, ' ')
      .replace(/\n+/g, '\n')
      .trim();
    
    res.json({
      success: true,
      content: cleanedText,
      metadata: {
        filename: filename || 'text-input',
        type: 'text',
        length: cleanedText.length,
      },
      timestamp: new Date().toISOString(),
    });
    
  } catch (error: any) {
    console.error('Text Upload Error:', error);
    res.status(500).json({
      error: 'Failed to process text',
      message: 'Please try again.',
    });
  }
});

// GET /api/upload/status - Check upload service status
router.get('/status', (req, res) => {
  res.json({
    status: 'active',
    supportedFormats: ['PDF', 'TXT'],
    maxFileSize: `${parseInt(process.env.MAX_FILE_SIZE || '10485760') / 1024 / 1024}MB`,
    timestamp: new Date().toISOString(),
  });
});

export default router;
