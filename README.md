# finreview - Financial Inclusion Platform

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation
```bash
# Install all dependencies
npm run install:all

# Set up environment variables
cp apps/backend/env.example apps/backend/.env
cp apps/frontend/env.example apps/frontend/.env

# Add your OpenAI API key to apps/backend/.env
# OPENAI_API_KEY=your_openai_api_key_here

# Start development servers
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## 📁 Project Structure
```
niveshai/
├── apps/
│   ├── frontend/          # React + Vite + TailwindCSS
│   │   ├── src/
│   │   │   ├── components/   # Reusable UI components
│   │   │   ├── pages/         # Page components
│   │   │   ├── App.tsx        # Main app component
│   │   │   └── main.tsx       # Entry point
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── backend/           # Express.js + TypeScript
│       ├── src/
│       │   ├── routes/        # API route handlers
│       │   └── index.ts       # Server entry point
│       ├── package.json
│       └── tsconfig.json
├── package.json           # Monorepo configuration
└── README.md
```

## 🛠️ Development

### Available Scripts
- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only frontend
- `npm run dev:backend` - Start only backend
- `npm run build` - Build both applications for production
- `npm run start` - Start production server

### Frontend Features
- **Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion for smooth interactions
- **Routing**: React Router for navigation
- **State Management**: React hooks and context
- **Bilingual Support**: English and Hindi with proper fonts
- **Responsive Design**: Mobile-first approach

### Backend Features
- **Framework**: Express.js with TypeScript
- **AI Integration**: OpenAI GPT-3.5-turbo for responses
- **File Processing**: PDF parsing with pdf-parse
- **Security**: Helmet, CORS, rate limiting
- **Error Handling**: Comprehensive error handling and logging

## 🎨 Design System

### Colors
- **Primary Blue**: #0052CC (Indian flag blue)
- **Saffron**: #FF9933 (Indian flag saffron)
- **Success Green**: #22c55e
- **Neutral Grays**: Various shades for text and backgrounds

### Typography
- **English**: Inter font family
- **Hindi**: Noto Sans Devanagari font family
- **Responsive**: Fluid typography scaling

### Components
- Modern card designs with subtle shadows
- Glassmorphism effects for trust
- Smooth animations and transitions
- Accessible color contrasts

## 🌟 Key Features

### 1. AI Q&A Assistant
- Natural language processing in English and Hindi
- Context-aware responses based on uploaded documents
- Real-time chat interface with typing indicators
- Language detection and appropriate responses

### 2. Document Analysis
- PDF upload and text extraction
- Document summarization and explanation
- Support for financial and legal documents
- Secure file handling

### 3. Educational Hub
- Comprehensive financial literacy content
- Bilingual articles and guides
- Interactive learning modules
- Quick tips and best practices

### 4. Professional Landing Page
- Compelling hero section with clear value proposition
- Trust indicators and social proof
- Feature highlights with benefits
- Strong call-to-action buttons

## 🔧 API Endpoints

### AI Routes (`/api/ai`)
- `POST /ask` - Ask questions to AI assistant
- `POST /summarize` - Summarize uploaded documents

### Upload Routes (`/api/upload`)
- `POST /pdf` - Upload and parse PDF files
- `POST /text` - Upload text content
- `GET /status` - Check upload service status

### Health Check
- `GET /api/health` - Service health status

## 🚀 Deployment

### Environment Variables
See `DEPLOYMENT.md` for detailed deployment instructions.

### Production Build
```bash
npm run build
npm start
```

### Supported Platforms
- Vercel (recommended)
- Render
- Railway
- AWS/GCP/Azure

## 📄 License
MIT License - Built for Financial Literacy & Inclusion in India 🇮🇳

## 🤝 Contributing
This project is built for financial inclusion in India. Contributions that improve accessibility, add regional language support, or enhance educational content are especially welcome.

## 📞 Support
- Email: support@finreview.in
- Phone: +91 1800 FINREVIEW
- Location: Mumbai, India