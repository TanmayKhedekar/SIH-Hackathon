import React from 'react';
import { MessageCircle, Shield, Clock, Users } from 'lucide-react';
import { translations } from '../utils/mockResponses';

interface LandingPageProps {
  selectedLanguage: string;
  onStartChat: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ selectedLanguage, onStartChat }) => {
  const t = translations[selectedLanguage as keyof typeof translations] || translations.en;

  const features = [
    {
      icon: MessageCircle,
      title: '24/7 Support',
      description: 'Get health guidance anytime, anywhere'
    },
    {
      icon: Shield,
      title: 'Reliable Information',
      description: 'Trusted health information from verified sources'
    },
    {
      icon: Clock,
      title: 'Instant Responses',
      description: 'Quick answers to your health questions'
    },
    {
      icon: Users,
      title: 'Community Health',
      description: 'Supporting public health initiatives'
    }
  ];

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Hero Section */}
        <div className="space-y-4">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-green-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">
            {t.landingTitle}
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            {t.landingSubtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <Icon className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-sm text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <button
          onClick={onStartChat}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 active:scale-[0.98]"
        >
          {t.startChatButton}
        </button>

        {/* Disclaimer */}
        <p className="text-xs text-gray-500 leading-relaxed">
          This chatbot provides general health information only. For medical emergencies or specific medical advice, please consult healthcare professionals.
        </p>
      </div>
    </div>
  );
};