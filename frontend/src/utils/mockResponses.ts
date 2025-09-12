import { Language } from '../types';

export const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' }
];

export const translations = {
  en: {
    appName: 'HealthBot AI',
    landingTitle: 'AI-Driven Public Health Chatbot',
    landingSubtitle: 'Get instant access to reliable health information and guidance',
    startChatButton: 'Start Conversation',
    outbreakAlerts: 'Outbreak Alerts',
    messagePlaceholder: 'Type your health question...',
    sendButton: 'Send',
    botResponses: [
      'Hello! I\'m your AI health assistant. How can I help you today?',
      'I can provide information about symptoms, preventive measures, and general health guidance.',
      'For any medical emergency, please contact your local emergency services immediately.',
      'Would you like information about common symptoms or preventive health measures?',
      'I can help with information about hygiene practices, vaccination schedules, and health screenings.',
      'Remember, I provide general information only. Always consult healthcare professionals for medical advice.'
    ]
  },
  hi: {
    appName: 'हेल्थबॉट AI',
    landingTitle: 'AI-संचालित सार्वजनिक स्वास्थ्य चैटबॉट',
    landingSubtitle: 'विश्वसनीय स्वास्थ्य जानकारी और मार्गदर्शन तुरंत प्राप्त करें',
    startChatButton: 'बातचीत शुरू करें',
    outbreakAlerts: 'प्रकोप अलर्ट',
    messagePlaceholder: 'अपना स्वास्थ्य प्रश्न टाइप करें...',
    sendButton: 'भेजें',
    botResponses: [
      'नमस्ते! मैं आपका AI स्वास्थ्य सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?',
      'मैं लक्षणों, बचाव के उपायों और सामान्य स्वास्थ्य मार्गदर्शन की जानकारी दे सकता हूँ।',
      'किसी भी चिकित्सा आपातकाल के लिए, कृपया तुरंत अपनी स्थानीय आपातकालीन सेवाओं से संपर्क करें।',
      'क्या आप सामान्य लक्षणों या बचाव के स्वास्थ्य उपायों की जानकारी चाहते हैं?',
      'मैं स्वच्छता प्रथाओं, टीकाकरण कार्यक्रम और स्वास्थ्य जांच की जानकारी दे सकता हूँ।',
      'याद रखें, मैं केवल सामान्य जानकारी प्रदान करता हूँ। चिकित्सा सलाह के लिए हमेशा स्वास्थ्य पेशेवरों से सलाह लें।'
    ]
  },
  mr: {
    appName: 'हेल्थबॉट AI',
    landingTitle: 'AI-चालित सार्वजनिक आरोग्य चॅटबॉट',
    landingSubtitle: 'विश्वसनीय आरोग्य माहिती आणि मार्गदर्शन त्वरित मिळवा',
    startChatButton: 'संभाषण सुरू करा',
    outbreakAlerts: 'प्रादुर्भाव सूचना',
    messagePlaceholder: 'तुमचा आरोग्य प्रश्न टाइप करा...',
    sendButton: 'पाठवा',
    botResponses: [
      'नमस्कार! मी तुमचा AI आरोग्य सहाय्यक आहे. आज मी तुम्हाला कशी मदत करू शकतो?',
      'मी लक्षणे, बचावात्मक उपाय आणि सामान्य आरोग्य मार्गदर्शनाची माहिती देऊ शकतो.',
      'कोणत्याही वैद्यकीय आपत्कालीन परिस्थितीसाठी, कृपया तात्काळ तुमच्या स्थानिक आपत्कालीन सेवांशी संपर्क साधा.',
      'तुम्हाला सामान्य लक्षणे किंवा बचावात्मक आरोग्य उपायांची माहिती हवी आहे का?',
      'मी स्वच्छता पद्धती, लसीकरण कार्यक्रम आणि आरोग्य तपासणीची माहिती देऊ शकतो.',
      'लक्षात ठेवा, मी फक्त सामान्य माहिती देतो. वैद्यकीय सल्ल्यासाठी नेहमी आरोग्य व्यावसायिकांचा सल्ला घ्या.'
    ]
  }
};

export const getRandomBotResponse = (language: string): string => {
  const responses = translations[language as keyof typeof translations]?.botResponses || translations.en.botResponses;
  return responses[Math.floor(Math.random() * responses.length)];
};