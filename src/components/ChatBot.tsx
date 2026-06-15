import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { AuthContextType } from '../App';

interface ChatBotProps {
  authContext: AuthContextType;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatBot({ authContext }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: authContext.language === 'en' 
        ? 'Hello! How can I help you today? Ask me about destinations, bookings, or safety tips.'
        : 'ہیلو! آج میں آپ کی کیسے مدد کر سکتا ہوں؟ مجھ سے منزلوں، بکنگز، یا حفاظتی تجاویز کے بارے میں پوچھیں۔',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const faqResponses = {
    en: {
      booking: 'To make a booking, go to Search & Book page, select your destination, dates, and choose from available hotels or transport. You\'ll get instant confirmation!',
      payment: 'We accept all major credit/debit cards through secure Stripe integration. Your payment information is encrypted and secure.',
      cancel: 'Cancellation policies vary by hotel and transport partner. Please check the specific terms during booking. Most allow free cancellation up to 48 hours before.',
      weather: 'Best time to visit Northern Pakistan is April-October. Winters can be harsh with road closures. Check real-time weather on our destination pages.',
      safety: 'All our partners are verified. We have GPS-enabled complaint system and 24/7 emergency contact access. Always carry ID and follow local guidelines.',
      default: 'I can help you with bookings, destinations, weather, safety tips, and more. Try asking about a specific topic!'
    },
    ur: {
      booking: 'بکنگ کرنے کے لیے، تلاش اور بک کریں کے صفحہ پر جائیں، اپنی منزل، تاریخیں منتخب کریں اور دستیاب ہوٹل یا ٹرانسپورٹ میں سے انتخاب کریں۔ آپ کو فوری تصدیق ملے گی!',
      payment: 'ہم محفوظ سٹرائپ انٹیگریشن کے ذریعے تمام بڑے کریڈٹ/ڈیبٹ کارڈز قبول کرتے ہیں۔ آپ کی ادائیگی کی معلومات محفوظ ہیں۔',
      cancel: 'منسوخی کی پالیسیاں ہوٹل اور ٹرانسپورٹ پارٹنر کے لحاظ سے مختلف ہوتی ہیں۔ براہ کرم بکنگ کے دوران مخصوص شرائط چیک کریں۔',
      weather: 'شمالی پاکستان جانے کا بہترین وقت اپریل سے اکتوبر ہے۔ سردیاں سخت ہو سکتی ہیں۔ ہماری منزل کے صفحات پر حقیقی وقت کا موسم چیک کریں۔',
      safety: 'ہمارے تمام پارٹنرز تصدیق شدہ ہیں۔ ہمارے پاس جی پی ایس شکایت کا نظام اور 24/7 ہنگامی رابطہ ہے۔ ہمیشہ شناختی کارڈ ساتھ رکھیں۔',
      default: 'میں بکنگز، منزلوں، موسم، حفاظتی تجاویز اور مزید میں آپ کی مدد کر سکتا ہوں۔ کسی مخصوص موضوع کے بارے میں پوچھنے کی کوشش کریں!'
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simple keyword-based responses
    const lowerText = inputText.toLowerCase();
    let responseKey: keyof typeof faqResponses.en = 'default';

    if (lowerText.includes('book') || lowerText.includes('بکنگ')) {
      responseKey = 'booking';
    } else if (lowerText.includes('payment') || lowerText.includes('pay') || lowerText.includes('ادائیگی')) {
      responseKey = 'payment';
    } else if (lowerText.includes('cancel') || lowerText.includes('منسوخ')) {
      responseKey = 'cancel';
    } else if (lowerText.includes('weather') || lowerText.includes('موسم')) {
      responseKey = 'weather';
    } else if (lowerText.includes('safe') || lowerText.includes('حفاظت')) {
      responseKey = 'safety';
    }

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: faqResponses[authContext.language][responseKey],
      sender: 'bot',
      timestamp: new Date()
    };

    setTimeout(() => {
      setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInputText('');
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-transform hover:scale-110"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[500px] bg-white rounded-xl shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 rounded-t-xl">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              <span>{authContext.language === 'en' ? 'Chat Support' : 'چیٹ سپورٹ'}</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={authContext.language === 'en' ? 'Type your message...' : 'اپنا پیغام لکھیں...'}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
