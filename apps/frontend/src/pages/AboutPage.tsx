import { motion } from 'framer-motion'
import { GraduationCap, School, Target } from 'lucide-react'
import { Link } from 'react-router-dom'

const AboutPage = () => {

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
            About finreview
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            A student-led initiative to make financial literacy accessible
          </p>
          <p className="text-lg text-gray-400 hindi-text">
            वित्तीय साक्षरता को सुलभ बनाने के लिए एक छात्र-नेतृत्व वाली पहल
          </p>
        </motion.div>
      </div>

      {/* About Me Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="card mb-12"
      >
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-saffron-500/20 rounded-2xl flex items-center justify-center border border-primary-500/30">
            <GraduationCap size={32} className="text-primary-400" />
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-bold text-gray-100">Abhijay Bisht</h2>
            <p className="text-gray-400 flex items-center mt-1">
              <School size={16} className="mr-2" />
              12th Grade Student, National Public School, Indiranagar
            </p>
          </div>
        </div>
        
        <div className="prose prose-invert max-w-none">
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            I'm Abhijay Bisht, a 12th-grade student at National Public School, Indiranagar. My project, <span className="font-semibold text-primary-300">FinReview</span>, helps individuals analyze and understand financial and legal documents in a clear and simple way.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            With financial illiteracy being a major issue in India, I started FinReview to make complex information more accessible and help people make better, more informed financial decisions.
          </p>
          <p className="text-gray-400 text-base leading-relaxed hindi-text">
            भारत में वित्तीय निरक्षरता एक बड़ी समस्या है। इसलिए मैंने FinReview शुरू किया ताकि जटिल जानकारी को अधिक सुलभ बनाया जा सके और लोगों को बेहतर, सूचित वित्तीय निर्णय लेने में मदद मिल सके।
          </p>
        </div>
      </motion.div>

      {/* Why FinReview Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="card mb-12"
      >
        <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 border border-primary-500/30">
          <Target size={24} className="text-primary-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-100 mb-4">The Problem</h2>
        <p className="text-gray-300 mb-4 leading-relaxed">
          Financial illiteracy remains a significant challenge in India. Many people struggle to understand complex financial and legal documents, leading to poor financial decisions and vulnerability to exploitation.
        </p>
        <p className="text-gray-400 hindi-text mb-6">
          भारत में वित्तीय निरक्षरता एक बड़ी चुनौती बनी हुई है। कई लोग जटिल वित्तीय और कानूनी दस्तावेजों को समझने में संघर्ष करते हैं, जिसके कारण खराब वित्तीय निर्णय और शोषण के प्रति भेद्यता होती है।
        </p>

        <h2 className="text-2xl font-bold text-gray-100 mb-4 mt-8">The Solution</h2>
        <p className="text-gray-300 mb-4 leading-relaxed">
          FinReview uses AI technology to break down complex financial and legal documents into simple, easy-to-understand explanations. Whether it's a loan agreement, insurance policy, or tax document, FinReview helps you understand what matters most.
        </p>
        <p className="text-gray-400 hindi-text">
          FinReview AI तकनीक का उपयोग करके जटिल वित्तीय और कानूनी दस्तावेजों को सरल, समझने में आसान स्पष्टीकरण में बदलता है। चाहे वह लोन समझौता हो, बीमा पॉलिसी हो, या कर दस्तावेज हो, FinReview आपको सबसे महत्वपूर्ण बातें समझने में मदद करता है।
        </p>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl p-12 border border-gray-800 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-dot-pattern opacity-5"></div>
        <div className="relative">
        <h2 className="text-3xl font-bold mb-4 text-gray-100">
          Join Us in Our Mission
        </h2>
        <p className="text-xl mb-6 text-gray-300">
          Together, we can build a financially literate India
        </p>
        <p className="text-lg mb-8 hindi-text text-gray-400">
          मिलकर, हम एक वित्तीय रूप से साक्षर भारत बना सकते हैं
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/chat" className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-flex items-center justify-center">
            Try FinReview Now
          </Link>
          <Link to="/education" className="border-2 border-gray-600 text-gray-200 hover:border-primary-500 hover:text-primary-300 font-semibold py-4 px-8 rounded-full transition-all duration-300 inline-flex items-center justify-center">
            Learn More
          </Link>
        </div>
        </div>
      </motion.div>
    </div>
  )
}

export default AboutPage
