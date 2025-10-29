import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Zap, Users, Globe, BookOpen, MessageCircle } from 'lucide-react'

const HomePage = () => {
  const features = [
    {
      icon: MessageCircle,
      title: 'AI Q&A Assistant',
      description: 'Ask questions about financial documents in English or हिंदी and get instant, clear explanations.',
      hindi: 'वित्तीय दस्तावेजों के बारे में सवाल पूछें और तुरंत स्पष्ट जवाब पाएं।'
    },
    {
      icon: BookOpen,
      title: 'Educational Hub',
      description: 'Learn about banking basics, loans, insurance, taxes, and your financial rights.',
      hindi: 'बैंकिंग की बुनियादी बातें, लोन, बीमा, कर और आपके वित्तीय अधिकारों के बारे में जानें।'
    },
    {
      icon: Shield,
      title: 'Secure & Trusted',
      description: 'Your documents and conversations are encrypted and secure. We prioritize your privacy.',
      hindi: 'आपके दस्तावेज और बातचीत एन्क्रिप्टेड और सुरक्षित हैं। हम आपकी गोपनीयता को प्राथमिकता देते हैं।'
    },
    {
      icon: Zap,
      title: 'Instant Responses',
      description: 'Get immediate answers to your financial questions without waiting for appointments.',
      hindi: 'अपॉइंटमेंट का इंतजार किए बिना अपने वित्तीय सवालों के तुरंत जवाब पाएं।'
    },
    {
      icon: Users,
      title: 'For Everyone',
      description: 'Designed for all Indians - from students to seniors, urban to rural areas.',
      hindi: 'सभी भारतीयों के लिए डिज़ाइन किया गया - छात्रों से लेकर वरिष्ठ नागरिकों तक।'
    },
    {
      icon: Globe,
      title: 'Bilingual Support',
      description: 'Full support for both English and Hindi languages with cultural context.',
      hindi: 'सांस्कृतिक संदर्भ के साथ अंग्रेजी और हिंदी दोनों भाषाओं में पूर्ण समर्थन।'
    }
  ]

  const stats = [
    { number: '10K+', label: 'Questions Answered', hindi: 'सवालों के जवाब' },
    { number: '5K+', label: 'Documents Analyzed', hindi: 'दस्तावेजों का विश्लेषण' },
    { number: '50+', label: 'Cities Covered', hindi: 'शहरों में सेवा' },
    { number: '99%', label: 'User Satisfaction', hindi: 'उपयोगकर्ता संतुष्टि' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-saffron-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-gray-100 mb-6">
                Empowering Every Indian with{' '}
                <span className="gradient-text">Financial Clarity</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                Ask questions about money, banking, and law — in English or हिंदी
              </p>
              <p className="text-lg text-gray-400 hindi-text">
                पैसे, बैंकिंग और कानून के बारे में सवाल पूछें — अंग्रेजी या हिंदी में
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Link to="/chat" className="btn-primary inline-flex items-center text-lg px-10 py-4">
                Start Asking
                <ArrowRight className="ml-3" size={20} />
              </Link>
              <Link to="/education" className="btn-secondary inline-flex items-center text-lg px-10 py-4">
                Learn More
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center items-center gap-8 text-gray-400"
            >
              <div className="flex items-center space-x-2">
                <Shield size={20} className="text-green-500" />
                <span className="text-sm">Secure & Encrypted</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap size={20} className="text-yellow-500" />
                <span className="text-sm">Instant Responses</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe size={20} className="text-blue-500" />
                <span className="text-sm">Bilingual Support</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center card-hover p-6 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-semibold text-sm uppercase tracking-wide">{stat.label}</div>
                <div className="text-gray-400 text-xs hindi-text mt-1">{stat.hindi}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
              Why Choose finreview?
            </h2>
            <p className="text-xl text-gray-300">
              Comprehensive financial assistance designed for India
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg group-hover:glow-primary border border-primary-500/30">
                    <Icon size={32} className="text-primary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-100 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 mb-3">{feature.description}</p>
                  <p className="text-gray-400 text-sm hindi-text">{feature.hindi}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden border-t border-gray-800">
        <div className="absolute inset-0 bg-dot-pattern opacity-5"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of Indians who are taking control of their financial future
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/chat" className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-4 px-10 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 inline-flex items-center">
                Ask Your First Question
                <ArrowRight className="ml-3" size={20} />
              </Link>
              <Link to="/about" className="border-2 border-gray-600 text-gray-200 hover:border-primary-500 hover:text-primary-300 font-semibold py-4 px-10 rounded-full transition-all duration-300 backdrop-blur-sm">
                Learn About Our Mission
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
