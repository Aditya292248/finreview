import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Upload, FileText, X, Bot, User, Loader2 } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import toast from 'react-hot-toast'
import axios from 'axios'

interface Message {
  id: string
  content: string
  sender: 'user' | 'ai'
  timestamp: Date
  language?: 'english' | 'hindi' | 'mixed'
  isTyping?: boolean
}

interface UploadedFile {
  id: string
  name: string
  content: string
  type: 'pdf' | 'text'
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! I\'m finreview, your financial assistant. Ask me anything about banking, loans, insurance, taxes, or legal documents in English or हिंदी. How can I help you today?',
      sender: 'ai',
      timestamp: new Date(),
      language: 'mixed'
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [showUploadModal, setShowUploadModal] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const detectLanguage = (text: string): 'english' | 'hindi' | 'mixed' => {
    const hindiRegex = /[\u0900-\u097F]/
    const englishRegex = /[a-zA-Z]/
    
    const hasHindi = hindiRegex.test(text)
    const hasEnglish = englishRegex.test(text)
    
    if (hasHindi && hasEnglish) return 'mixed'
    if (hasHindi) return 'hindi'
    return 'english'
  }

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
      language: detectLanguage(inputValue)
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Add typing indicator
    const typingMessage: Message = {
      id: 'typing',
      content: '',
      sender: 'ai',
      timestamp: new Date(),
      isTyping: true
    }
    setMessages(prev => [...prev, typingMessage])

    try {
      // Prepare context from uploaded files
      const context = uploadedFiles.length > 0 
        ? uploadedFiles.map(file => `${file.name}: ${file.content.substring(0, 1000)}...`).join('\n\n')
        : undefined

      const response = await axios.post('http://localhost:3001/api/ai/ask', {
        question: userMessage.content,
        context,
        language: userMessage.language
      })

      // Remove typing indicator
      setMessages(prev => prev.filter(msg => msg.id !== 'typing'))

      const aiMessage: Message = {
        id: Date.now().toString(),
        content: response.data.response,
        sender: 'ai',
        timestamp: new Date(),
        language: response.data.language
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error: any) {
      console.error('Error sending message:', error)
      
      // Remove typing indicator
      setMessages(prev => prev.filter(msg => msg.id !== 'typing'))

      // Get error message from backend response
      let errorContent = 'Sorry, I encountered an error. Please try again or check your internet connection.'
      
      if (error.response?.data?.message) {
        errorContent = error.response.data.message
      } else if (error.response?.data?.error) {
        errorContent = `Error: ${error.response.data.error}`
        if (error.response.data.details) {
          errorContent += `\n\n${error.response.data.details}`
        }
      } else if (error.message) {
        errorContent = `Error: ${error.message}`
      }

      const errorMessage: Message = {
        id: Date.now().toString(),
        content: errorContent,
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, errorMessage])
      
      // Show toast with specific error
      const toastMessage = error.response?.data?.message || error.response?.data?.error || 'Failed to send message. Please try again.'
      toast.error(toastMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    try {
      setIsLoading(true)
      
      if (file.type === 'application/pdf') {
        const formData = new FormData()
        formData.append('file', file)

        const response = await axios.post('http://localhost:3001/api/upload/pdf', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })

        const uploadedFile: UploadedFile = {
          id: Date.now().toString(),
          name: file.name,
          content: response.data.content,
          type: 'pdf'
        }

        setUploadedFiles(prev => [...prev, uploadedFile])
        toast.success('PDF uploaded successfully!')
      } else if (file.type === 'text/plain') {
        const content = await file.text()
        
        const response = await axios.post('http://localhost:3001/api/upload/text', {
          content,
          filename: file.name
        })

        const uploadedFile: UploadedFile = {
          id: Date.now().toString(),
          name: file.name,
          content: response.data.content,
          type: 'text'
        }

        setUploadedFiles(prev => [...prev, uploadedFile])
        toast.success('Text file uploaded successfully!')
      }
    } catch (error: any) {
      console.error('Upload error:', error)
      toast.error(error.response?.data?.message || 'Failed to upload file')
    } finally {
      setIsLoading(false)
      setShowUploadModal(false)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024 // 10MB
  })

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId))
    toast.success('File removed')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold gradient-text mb-3"
        >
          Ask finreview Anything
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-gray-300"
        >
          Get instant answers about financial and legal documents in English or हिंदी
        </motion.p>
      </div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Uploaded Documents:</h3>
          <div className="flex flex-wrap gap-3">
            {uploadedFiles.map(file => (
              <motion.div 
                key={file.id} 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center bg-gradient-to-r from-primary-500/20 to-primary-600/20 text-primary-300 px-4 py-2.5 rounded-xl text-sm shadow-md border border-primary-500/30"
              >
                <FileText size={16} className="mr-2" />
                <span className="mr-3 font-medium">{file.name}</span>
                <button
                  onClick={() => removeFile(file.id)}
                  className="text-primary-400 hover:text-primary-300 hover:bg-primary-500/30 rounded-lg p-1 transition-colors"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Chat Messages */}
      <div className="bg-gray-900 rounded-2xl shadow-2xl p-8 mb-8 h-[500px] overflow-y-auto border border-gray-800">
        <div className="space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-gray-700 text-gray-300'
                  }`}>
                    {message.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  
                  <div className={`px-5 py-3 rounded-2xl ${
                    message.sender === 'user' 
                      ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-br-md shadow-lg' 
                      : 'bg-gradient-to-br from-gray-800 to-gray-700 text-gray-100 rounded-bl-md shadow-sm border border-gray-600'
                  }`}>
                    {message.isTyping ? (
                      <div className="flex items-center space-x-1">
                        <div className="loading-dots">
                          <div></div>
                          <div></div>
                          <div></div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <p className={`text-sm ${message.language === 'hindi' ? 'hindi-text' : ''} ${
                          message.sender === 'user' ? 'text-white' : 'text-gray-100'
                        }`}>
                          {message.content}
                        </p>
                        <p className={`text-xs mt-2 opacity-70 ${
                          message.sender === 'user' ? 'text-white' : 'text-gray-400'
                        }`}>
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="flex space-x-4">
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-110 border border-gray-700"
          disabled={isLoading}
        >
          <Upload size={22} className="text-gray-400" />
        </button>
        
        <div className="flex-1 relative">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about financial documents... (English or हिंदी)"
            className="w-full px-5 py-4 pr-14 border-2 border-gray-700 rounded-xl focus:border-primary-400 focus:ring-2 focus:ring-primary-500/30 resize-none transition-all duration-300 shadow-sm focus:shadow-md bg-gray-800 text-gray-100 placeholder-gray-400"
            rows={3}
            disabled={isLoading}
          />
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="absolute right-3 top-3 w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl disabled:shadow-none transform hover:scale-110 disabled:scale-100"
          >
            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-900 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-800"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-100">Upload Document</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-gray-400 hover:text-gray-200 hover:bg-gray-800 rounded-lg p-1 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
                isDragActive 
                  ? 'border-primary-500 bg-gradient-to-br from-primary-500/20 to-primary-600/20 shadow-lg scale-105' 
                  : 'border-gray-700 hover:border-primary-400 hover:bg-gray-800'
              }`}
            >
              <input {...getInputProps()} />
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isDragActive ? 'bg-primary-500 shadow-lg' : 'bg-gray-800 border border-gray-700'
              }`}>
                <Upload size={32} className={isDragActive ? 'text-white' : 'text-gray-400'} />
              </div>
              <p className={`font-semibold mb-2 transition-colors ${
                isDragActive ? 'text-primary-400' : 'text-gray-300'
              }`}>
                {isDragActive ? 'Drop the file here' : 'Drag & drop a PDF or text file here'}
              </p>
              <p className="text-sm text-gray-500">
                Supports PDF and TXT files up to 10MB
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default ChatPage
