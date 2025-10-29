import { motion } from 'framer-motion'
import { BookOpen, Shield, TrendingUp, FileText, Scale, Calculator, Users, Globe } from 'lucide-react'

const EducationPage = () => {
  const categories = [
    {
      icon: BookOpen,
      title: 'Banking Basics',
      hindi: 'बैंकिंग की बुनियादी बातें',
      description: 'Learn about savings accounts, current accounts, and basic banking operations.',
      hindiDesc: 'बचत खाते, चालू खाते और बुनियादी बैंकिंग संचालन के बारे में जानें।',
      articles: [
        {
          title: 'How to Open a Bank Account',
          hindi: 'बैंक खाता कैसे खोलें',
          content: 'Step-by-step guide to opening your first bank account in India...',
          hindiContent: 'भारत में अपना पहला बैंक खाता खोलने के लिए चरणबद्ध मार्गदर्शिका...'
        },
        {
          title: 'Understanding Bank Statements',
          hindi: 'बैंक स्टेटमेंट को समझना',
          content: 'Learn how to read and understand your bank statements...',
          hindiContent: 'अपने बैंक स्टेटमेंट को पढ़ना और समझना सीखें...'
        }
      ]
    },
    {
      icon: TrendingUp,
      title: 'Loans & Credit',
      hindi: 'लोन और क्रेडिट',
      description: 'Everything about personal loans, home loans, and credit management.',
      hindiDesc: 'व्यक्तिगत लोन, होम लोन और क्रेडिट प्रबंधन के बारे में सब कुछ।',
      articles: [
        {
          title: 'Types of Loans Available',
          hindi: 'उपलब्ध लोन के प्रकार',
          content: 'Comprehensive guide to different types of loans in India...',
          hindiContent: 'भारत में विभिन्न प्रकार के लोन की व्यापक मार्गदर्शिका...'
        },
        {
          title: 'Credit Score Explained',
          hindi: 'क्रेडिट स्कोर की व्याख्या',
          content: 'Understanding credit scores and how to improve them...',
          hindiContent: 'क्रेडिट स्कोर को समझना और उन्हें कैसे सुधारें...'
        }
      ]
    },
    {
      icon: Shield,
      title: 'Insurance',
      hindi: 'बीमा',
      description: 'Life insurance, health insurance, and general insurance explained.',
      hindiDesc: 'जीवन बीमा, स्वास्थ्य बीमा और सामान्य बीमा की व्याख्या।',
      articles: [
        {
          title: 'Why You Need Insurance',
          hindi: 'आपको बीमा की आवश्यकता क्यों है',
          content: 'Understanding the importance of insurance in financial planning...',
          hindiContent: 'वित्तीय योजना में बीमा के महत्व को समझना...'
        },
        {
          title: 'Choosing the Right Policy',
          hindi: 'सही पॉलिसी चुनना',
          content: 'Tips for selecting the best insurance policy for your needs...',
          hindiContent: 'आपकी आवश्यकताओं के लिए सबसे अच्छी बीमा पॉलिसी चुनने के टिप्स...'
        }
      ]
    },
    {
      icon: Calculator,
      title: 'Taxes',
      hindi: 'कर',
      description: 'Income tax, GST, and tax-saving investments explained simply.',
      hindiDesc: 'आयकर, जीएसटी और कर-बचत निवेश की सरल व्याख्या।',
      articles: [
        {
          title: 'Income Tax Basics',
          hindi: 'आयकर की बुनियादी बातें',
          content: 'Understanding income tax slabs and calculations...',
          hindiContent: 'आयकर स्लैब और गणना को समझना...'
        },
        {
          title: 'Tax-Saving Investments',
          hindi: 'कर-बचत निवेश',
          content: 'Best tax-saving investment options under Section 80C...',
          hindiContent: 'धारा 80C के तहत सबसे अच्छे कर-बचत निवेश विकल्प...'
        }
      ]
    },
    {
      icon: Scale,
      title: 'Your Rights',
      hindi: 'आपके अधिकार',
      description: 'Consumer rights, banking ombudsman, and legal protections.',
      hindiDesc: 'उपभोक्ता अधिकार, बैंकिंग लोकपाल और कानूनी सुरक्षा।',
      articles: [
        {
          title: 'Consumer Rights in Banking',
          hindi: 'बैंकिंग में उपभोक्ता अधिकार',
          content: 'Know your rights as a banking customer...',
          hindiContent: 'बैंकिंग ग्राहक के रूप में अपने अधिकारों को जानें...'
        },
        {
          title: 'How to File Complaints',
          hindi: 'शिकायत कैसे दर्ज करें',
          content: 'Step-by-step process for filing banking complaints...',
          hindiContent: 'बैंकिंग शिकायत दर्ज करने की चरणबद्ध प्रक्रिया...'
        }
      ]
    },
    {
      icon: FileText,
      title: 'Document Guide',
      hindi: 'दस्तावेज मार्गदर्शिका',
      description: 'Understanding financial documents and legal papers.',
      hindiDesc: 'वित्तीय दस्तावेजों और कानूनी कागजात को समझना।',
      articles: [
        {
          title: 'Reading Loan Agreements',
          hindi: 'लोन समझौते पढ़ना',
          content: 'How to understand loan terms and conditions...',
          hindiContent: 'लोन की शर्तों और नियमों को कैसे समझें...'
        },
        {
          title: 'Insurance Policy Documents',
          hindi: 'बीमा पॉलिसी दस्तावेज',
          content: 'Understanding insurance policy terms and coverage...',
          hindiContent: 'बीमा पॉलिसी की शर्तों और कवरेज को समझना...'
        }
      ]
    }
  ]

  const quickTips = [
    {
      icon: Users,
      title: 'Ask Questions',
      hindi: 'सवाल पूछें',
      tip: 'Never hesitate to ask your bank or financial advisor questions.',
      hindiTip: 'अपने बैंक या वित्तीय सलाहकार से सवाल पूछने में कभी संकोच न करें।'
    },
    {
      icon: Globe,
      title: 'Stay Informed',
      hindi: 'सूचित रहें',
      tip: 'Keep yourself updated with financial news and regulations.',
      hindiTip: 'वित्तीय समाचार और नियमों के साथ अपडेट रहें।'
    },
    {
      icon: Shield,
      title: 'Verify Everything',
      hindi: 'सब कुछ सत्यापित करें',
      tip: 'Always verify information from official sources.',
      hindiTip: 'हमेशा आधिकारिक स्रोतों से जानकारी सत्यापित करें।'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-100 mb-4">
            Financial Education Hub
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            Learn about banking, loans, insurance, taxes, and your rights
          </p>
          <p className="text-lg text-gray-400 hindi-text">
            बैंकिंग, लोन, बीमा, कर और आपके अधिकारों के बारे में जानें
          </p>
        </motion.div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {categories.map((category, index) => {
          const Icon = category.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card hover:transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center mb-4 border border-primary-500/30">
                <Icon size={24} className="text-primary-400" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-100 mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-gray-400 hindi-text mb-3">
                {category.hindi}
              </p>
              
              <p className="text-gray-300 mb-4">
                {category.description}
              </p>
              <p className="text-gray-400 text-sm hindi-text mb-6">
                {category.hindiDesc}
              </p>

              <div className="space-y-3">
                <h4 className="font-medium text-gray-100">Featured Articles:</h4>
                {category.articles.map((article, articleIndex) => (
                  <div key={articleIndex} className="border-l-2 border-primary-500/50 pl-3">
                    <h5 className="text-sm font-medium text-gray-200">
                      {article.title}
                    </h5>
                    <p className="text-xs text-gray-400 hindi-text">
                      {article.hindi}
                    </p>
                    <p className="text-xs text-gray-300 mt-1">
                      {article.content}
                    </p>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl">
                Explore Articles
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-primary-500/10 to-saffron-500/10 rounded-xl p-8 mb-12 border border-gray-800"
      >
        <h2 className="text-2xl font-bold text-gray-100 mb-6 text-center">
          Quick Financial Tips
        </h2>
        <p className="text-gray-300 text-center mb-8 hindi-text">
          त्वरित वित्तीय सुझाव
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickTips.map((tip, index) => {
            const Icon = tip.icon
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border border-gray-700">
                  <Icon size={24} className="text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-100 mb-2">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-400 hindi-text mb-3">
                  {tip.hindi}
                </p>
                <p className="text-gray-300 text-sm">
                  {tip.tip}
                </p>
                <p className="text-gray-400 text-xs hindi-text mt-2">
                  {tip.hindiTip}
                </p>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center bg-gray-900 rounded-xl shadow-lg p-8 border border-gray-800"
      >
        <h2 className="text-2xl font-bold text-gray-100 mb-4">
          Still Have Questions?
        </h2>
        <p className="text-gray-300 mb-6">
          Our AI assistant is here to help with any specific questions you might have.
        </p>
        <p className="text-gray-400 hindi-text mb-8">
          हमारा AI सहायक आपके किसी भी विशिष्ट सवाल के साथ मदद के लिए यहां है।
        </p>
        <button className="btn-primary">
          Ask finreview Now
        </button>
      </motion.div>
    </div>
  )
}

export default EducationPage
