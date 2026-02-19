import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Minimize2, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockProducts, mockOrders } from '@/api/mockData';

// Demo chatbot responses - simulates AI assistant
const getBotResponse = (userMessage) => {
  const msg = userMessage.toLowerCase();
  
  // Order status queries
  if (msg.includes('order') && (msg.includes('status') || msg.includes('where') || msg.includes('track'))) {
    const order = mockOrders[0];
    return `I found your recent order **${order.id}** 📦\n\n**Status:** ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}\n**Total:** EGP ${order.total}\n\nYou can view full details in your [Order History](/Orders). Is there anything else I can help with?`;
  }
  
  // Product compatibility questions
  if (msg.includes('fit') || msg.includes('compatible') || msg.includes('work with')) {
    return `Great question! 🔧 To check compatibility:\n\n1. Most of our products list compatible vehicles on the product page\n2. Our **brake pads** fit Toyota Camry/Honda Accord 2018-2024\n3. **LED headlights (H7/H11)** are universal fit\n\nWhat specific product and car model are you checking for?`;
  }
  
  // Brake/suspension queries
  if (msg.includes('brake') || msg.includes('pad')) {
    const brakePads = mockProducts.find(p => p.name_en.toLowerCase().includes('brake'));
    return `🛑 We have excellent brake options!\n\n**Top Seller:** ${brakePads?.name_en}\n• Price: EGP ${brakePads?.sale_price || brakePads?.price}\n• Rating: ⭐ ${brakePads?.rating}/5 (${brakePads?.review_count} reviews)\n\n[View Brake Parts →](/Products?category=suspension-brakes)`;
  }
  
  // Oil/filter queries
  if (msg.includes('oil') || msg.includes('filter')) {
    const oil = mockProducts.find(p => p.name_en.toLowerCase().includes('oil'));
    return `🛢️ For oils and filters:\n\n**Best Seller:** ${oil?.name_en}\n• Price: EGP ${oil?.sale_price || oil?.price}\n• Perfect for all petrol engines\n\n[Shop Oils & Filters →](/Products?category=oils-filters)`;
  }
  
  // Returns/refund queries
  if (msg.includes('return') || msg.includes('refund') || msg.includes('exchange')) {
    return `📋 **Return Policy:**\n\n• 14-day return window for unused items\n• Items must be in original packaging\n• Refund processed within 5-7 business days\n\nTo initiate a return, please visit your [Orders page](/Orders) or contact us at support@autoparts.eg`;
  }
  
  // Shipping queries
  if (msg.includes('shipping') || msg.includes('delivery') || msg.includes('arrive')) {
    return `🚚 **Shipping Info:**\n\n• **Cairo/Giza:** 1-2 business days\n• **Alexandria:** 2-3 business days\n• **Other cities:** 3-5 business days\n• **Free shipping** on orders over EGP 500!\n\nWe use trusted carriers for safe delivery.`;
  }
  
  // Payment queries
  if (msg.includes('pay') || msg.includes('visa') || msg.includes('cash')) {
    return `💳 **Payment Options:**\n\n• **Visa/Mastercard** via Paymob (secure)\n• **Cash on Delivery** (25% deposit required)\n• **Installments** available on orders 1000+ EGP\n\nAll payments are secured and encrypted!`;
  }
  
  // Promo/discount queries
  if (msg.includes('discount') || msg.includes('promo') || msg.includes('coupon') || msg.includes('code')) {
    return `🎉 **Available Promo Codes:**\n\n• **WELCOME20** - 20% off first order\n• **SAVE50** - EGP 50 off orders 300+\n\nEnter codes at checkout. Limited time only!`;
  }
  
  // Greeting
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg === 'hi') {
    return `Hello! 👋 Welcome to AutoParts Marketplace!\n\nI'm your AI assistant. I can help with:\n• 📦 Order tracking\n• 🔧 Product compatibility\n• 🛒 Product recommendations\n• 📋 Returns & shipping info\n\nWhat can I help you with today?`;
  }
  
  // Thanks
  if (msg.includes('thank')) {
    return `You're welcome! 😊 Happy to help!\n\nIs there anything else you need assistance with?`;
  }
  
  // Default response
  return `I'd be happy to help with that! 🚗\n\nHere are some things I can assist with:\n• "Where is my order?"\n• "Do you have brake pads for Toyota Camry?"\n• "What's your return policy?"\n• "Tell me about shipping"\n\nFeel free to ask anything about auto parts!`;
};

// Quick suggestion buttons
const quickSuggestions = [
  "Track my order",
  "Brake pads for Camry",
  "Shipping options",
  "Promo codes"
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text = inputValue) => {
    const userMessage = text.trim();
    if (!userMessage || isLoading) return;

    setInputValue('');
    setIsLoading(true);

    // Add user message
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));

    // Get bot response
    const botResponse = getBotResponse(userMessage);
    setMessages(prev => [...prev, { role: 'assistant', content: botResponse }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50 hover:shadow-blue-500/50 transition-shadow"
          >
            <MessageCircle className="w-7 h-7" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center"
            >
              <Sparkles className="w-2 h-2 text-white" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1, height: isMinimized ? '60px' : '520px' }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden border border-slate-200"
            style={{ maxWidth: 'calc(100vw - 3rem)' }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">AutoParts AI Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-xs text-blue-100">Online 24/7</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 h-8 w-8"
                  onClick={() => setIsMinimized(!isMinimized)}
                >
                  <Minimize2 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/20 h-8 w-8"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <ScrollArea className="flex-1 p-4 bg-slate-50">
                  <div className="space-y-4">
                    {messages.length === 0 && (
                      <div className="text-center py-6">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Bot className="w-8 h-8 text-blue-600" />
                        </div>
                        <h4 className="font-semibold text-slate-800 mb-2">Hi! I'm your AutoParts Assistant 🚗</h4>
                        <p className="text-sm text-slate-600 mb-4">
                          Ask me about products, orders, or anything else!
                        </p>
                        {/* Quick suggestions */}
                        <div className="flex flex-wrap gap-2 justify-center">
                          {quickSuggestions.map((suggestion, i) => (
                            <Button
                              key={i}
                              variant="outline"
                              size="sm"
                              className="text-xs"
                              onClick={() => sendMessage(suggestion)}
                            >
                              {suggestion}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}

                    {messages.map((message, index) => (
                      <MessageBubble key={index} message={message} />
                    ))}

                    {isLoading && (
                      <div className="flex gap-2 items-center text-slate-500">
                        <div className="flex gap-1">
                          <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                          <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                          <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                        </div>
                        <span className="text-sm">Typing...</span>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="p-4 border-t bg-white">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      disabled={isLoading}
                      className="flex-1"
                    />
                    <Button onClick={() => sendMessage()} disabled={!inputValue.trim() || isLoading} className="bg-blue-600 hover:bg-blue-700">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 text-center">
                    🤖 AI-Powered • Demo Mode
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  // Simple markdown-like rendering
  const renderContent = (content) => {
    return content
      .split('\n')
      .map((line, i) => {
        // Bold text
        let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Links
        processed = processed.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>');
        return <p key={i} className="my-1" dangerouslySetInnerHTML={{ __html: processed }} />;
      });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex items-start gap-2 max-w-[85%] ${isUser ? 'flex-row-reverse' : ''}`}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isUser ? 'bg-blue-600' : 'bg-gradient-to-br from-blue-100 to-indigo-100'}`}>
          {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-blue-600" />}
        </div>
        <div className={`rounded-2xl px-4 py-2.5 ${isUser ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
          <div className="text-sm">{renderContent(message.content)}</div>
        </div>
      </div>
    </motion.div>
  );
}