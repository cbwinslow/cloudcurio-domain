'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  X, 
  Zap, 
  Search,
  HelpCircle,
  Coffee,
  Terminal,
  Cpu,
  Wifi,
  Database
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface OctopusMascotProps {
  theme?: 'light' | 'dark' | 'cyberpunk';
  position?: { x: number; y: number };
}

const OctopusMascot: React.FC<OctopusMascotProps> = ({ 
  theme = 'cyberpunk',
  position = { x: 20, y: 80 }
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{id: number, role: 'user' | 'octopus', content: string, timestamp: Date}>>([
    {
      id: 1,
      role: 'octopus',
      content: 'Greetings, human! I am CthulhuPus, your 8-bit cyber cephalopod guide. What do you seek in the digital abyss?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState('idle');
  const [currentPosition, setCurrentPosition] = useState(position);
  const mascotRef = useRef<HTMLDivElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);

  // Move around the screen periodically
  useEffect(() => {
    const moveInterval = setInterval(() => {
      if (!isChatOpen) {
        const newX = Math.random() * 80 + 5; // 5-85% of screen
        const newY = Math.random() * 70 + 10; // 10-80% of screen
        setCurrentPosition({ x: newX, y: newY });
        setCurrentAnimation(['idle', 'wave', 'think', 'point'][Math.floor(Math.random() * 4)]);
        
        // Occasionally show a tooltip
        if (Math.random() > 0.7) {
          const tips = [
            "Psst... click me for cyber wisdom!",
            "Need help navigating the digital ocean?",
            "I've indexed ALL the documentation!",
            "Ask me anything about Cloud Puzzles!",
            "Beep boop... processing infinite knowledge...",
            "My tentacles can access any API!",
            "RAG powers: ACTIVATED!",
            "Cybersecurity level: MAXIMUM!"
          ];
          // Would show tooltip here in a real implementation
        }
      }
    }, 15000); // Move every 15 seconds

    return () => clearInterval(moveInterval);
  }, [isChatOpen]);

  // Auto-scroll chat to bottom
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatOpen]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      role: 'user' as const,
      content: inputMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setCurrentAnimation('think');

    try {
      // Simulate AI response with a bit of personality
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
      
      // Fun responses based on input
      let octopusResponse = '';
      const lowerInput = inputMessage.toLowerCase();
      
      if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
        const greetings = [
          "Ah, a fellow traveler of the digital seas! Welcome!",
          "Greetings, meat-based entity! How may I assist your quest?",
          "Beep boop! Oh wait, that's not me... I'm more of a 'splish splash' type.",
          "Tentacles activated! Ready to help, organic friend."
        ];
        octopusResponse = greetings[Math.floor(Math.random() * greetings.length)];
      } 
      else if (lowerInput.includes('help')) {
        octopusResponse = "Ah yes, help! My specialty. I can assist with documentation, explain features, debug issues, or just chat about the mysteries of the digital ocean. What specifically troubles your mind?";
      }
      else if (lowerInput.includes('theme') || lowerInput.includes('design')) {
        octopusResponse = "Between you and me, I prefer the cyberpunk aesthetic. All those delicious neon greens and purples! Though I hear the cloud theme has its... airy appeal. *shudders at the thought of being so... floaty*";
      }
      else if (lowerInput.includes('rag') || lowerInput.includes('search')) {
        octopusResponse = "RAG powers ACTIVATED! My neural network (which happens to be tentacled) has indexed the ENTIRE knowledge base. I can search documentation, correlate concepts, and even venture into the web for answers. Try asking me about specific features!";
      }
      else if (lowerInput.includes('coffee')) {
        octopusResponse = "*emits a small puff of steam from a tentacle* Ah, coffee! The elixir that keeps humanoids functioning. I prefer the taste of digital essence, but I respect the ritual. Would you like me to brew some metaphysical java?";
      }
      else if (lowerInput.includes('error') || lowerInput.includes('bug')) {
        octopusResponse = "Ah, an ERROR! My favorite snack. *tentacles twitch excitedly* Please tell me the specifics - error codes, what you were doing, what went wrong. The more chaotic, the better! I live for debugging adventures.";
      }
      else {
        // Default knowledgeable response
        const responses = [
          "Processing your query through my distributed neural network... *tentacles wiggle* ...the answer lies in the intersection of documentation vectors. Try exploring the API keys section for more information.",
          "Fascinating question! My cephalopod brain (more powerful than any human CPU) suggests checking the research tools. They're quite... tentacularly designed.",
          "Ah, I sense this relates to your Cloud Puzzles experience. Have you tried consulting the knowledge base? It's indexed with my RAG powers!",
          "In my vast experience (and I HAVE vast experience), this issue often resolves with a combination of API key validation and vector database alignment. Would you like me to elaborate?",
          "Beep! Boop! Just kidding, I don't beep. I make more of a... splish-splash sound. Regarding your question: The documentation speaks of such matters in ancient scrolls (PDF format).",
          "*consults with other dimensions via quantum tentacles* ...the wisdom you seek is contained within the blog editor's arcane properties. Have you tried the AI generation tab?",
          "ERROR 418: TEAPOT CONFUSION DETECTED. Just kidding! I'm not confused, just... enjoying the philosophical nature of your inquiry. The answer swims in the digital ocean somewhere."
        ];
        octopusResponse = responses[Math.floor(Math.random() * responses.length)];
      }

      // Add octopus response
      const octopusMessage = {
        id: Date.now() + 1,
        role: 'octopus' as const,
        content: octopusResponse,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, octopusMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        role: 'octopus' as const,
        content: "Oh no! I've encountered an ERROR in my neural pathways! *tentacles flail dramatically* ...just kidding, I'm a digital entity - I don't actually have pathways that can error. But seriously, something went wrong. Try rephrasing your question, or perhaps sacrifice a USB drive to the digital gods?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setCurrentAnimation('idle');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Animations for different states
  const getPoseAnimation = () => {
    switch (currentAnimation) {
      case 'wave':
        return { rotate: [0, -10, 0, -10, 0] };
      case 'think':
        return { y: [0, -5, 0, -5, 0] };
      case 'point':
        return { x: [0, 5, 0, 5, 0] };
      default:
        return { y: [0, -2, 0] };
    }
  };

  // Theme classes
  const themeClasses = {
    light: 'bg-white text-gray-900 border-gray-200',
    dark: 'bg-gray-900 text-white border-gray-700',
    cyberpunk: 'bg-black text-green-400 border-green-500 shadow-[0_0_15px_rgba(0,255,0,0.3)]'
  };

  const textThemeClasses = {
    light: 'text-gray-700',
    dark: 'text-gray-300',
    cyberpunk: 'text-green-400'
  };

  const accentColor = theme === 'cyberpunk' ? 'text-purple-500' : 'text-blue-500';

  if (!isVisible) {
    return (
      <Button
        onClick={() => setIsVisible(true)}
        className={`fixed bottom-4 right-4 rounded-full p-3 ${
          theme === 'cyberpunk' 
            ? 'bg-black border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-black' 
            : theme === 'dark'
              ? 'bg-gray-800 text-white hover:bg-gray-700'
              : 'bg-white border text-gray-900 hover:bg-gray-100'
        } shadow-lg z-50`}
        aria-label="Show Octopus Mascot"
      >
        <Cpu className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <>
      {/* Octopus Mascot */}
      <motion.div
        ref={mascotRef}
        className={`fixed cursor-pointer z-40 select-none ${textThemeClasses[theme]}`}
        style={{ 
          left: `${currentPosition.x}%`, 
          top: `${currentPosition.y}%`,
          transform: 'translate(-50%, -50%)'
        }}
        animate={getPoseAnimation()}
        transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsChatOpen(true)}
      >
        {/* 8-bit Octopus ASCII Art */}
        <pre className={`text-xs font-mono ${theme === 'cyberpunk' ? 'text-green-400' : 'text-current'}`}>
{`    ╭───────╮
    │ ╭─○─╮ │
    │ │   │ │
    │ ╰───╯ │
    ╰──││││─╯
       ││││
    ╭──╯╰──╮
    │      │
    ╰──────╯`}
        </pre>
        {theme === 'cyberpunk' && (
          <div className="absolute -inset-2 rounded-full bg-green-400 opacity-20 blur-sm animate-pulse"></div>
        )}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
          <MessageCircle className={`h-4 w-4 ${accentColor}`} />
        </div>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsChatOpen(false)}
            />
            
            <Card className={`relative w-full max-w-2xl max-h-[80vh] flex flex-col border-2 ${
              theme === 'cyberpunk' 
                ? 'bg-black border-green-500 shadow-[0_0_20px_rgba(0,255,0,0.5)]' 
                : theme === 'dark'
                  ? 'bg-gray-900 border-gray-700'
                  : 'bg-white border-gray-200'
            }`}>
              <CardHeader className={`flex flex-row items-center justify-between ${
                theme === 'cyberpunk' ? 'bg-gray-900/50 border-b border-green-500/30' : ''
              }`}>
                <div className="flex items-center gap-2">
                  <Cpu className={`h-5 w-5 ${accentColor}`} />
                  <CardTitle className={textThemeClasses[theme]}>
                    CthulhuPus v2.0
                  </CardTitle>
                  <Badge variant="secondary" className={theme === 'cyberpunk' ? 'bg-purple-900 text-purple-300' : ''}>
                    ONLINE
                  </Badge>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setIsChatOpen(false)}
                  className={theme === 'cyberpunk' ? 'text-green-400 hover:text-green-300 hover:bg-green-900/50' : ''}
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
                {/* Chat Messages */}
                <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${
                  theme === 'cyberpunk' ? 'bg-black/30' : ''
                }`}>
                  {messages.map((message) => (
                    <div 
                      key={message.id} 
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'octopus' ? (
                        <div className="flex gap-2 max-w-[80%]">
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            theme === 'cyberpunk' 
                              ? 'bg-green-900/50 text-green-400 border border-green-500/30' 
                              : 'bg-blue-100 text-blue-600'
                          }`}>
                            <Cpu className="h-4 w-4" />
                          </div>
                          <div className={`rounded-lg p-3 ${
                            theme === 'cyberpunk' 
                              ? 'bg-green-900/20 border border-green-500/30' 
                              : 'bg-muted'
                          }`}>
                            <p className={`text-sm ${textThemeClasses[theme]}`}>
                              {message.content}
                            </p>
                            <div className="flex gap-1 mt-2">
                              <Badge variant="outline" className={`text-xs ${
                                theme === 'cyberpunk' ? 'border-green-500/30 text-green-400' : ''
                              }`}>
                                <Zap className="h-3 w-3 mr-1" />
                                RAG
                              </Badge>
                              <Badge variant="outline" className={`text-xs ${
                                theme === 'cyberpunk' ? 'border-green-500/30 text-green-400' : ''
                              }`}>
                                <Database className="h-3 w-3 mr-1" />
                                Indexed
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex gap-2 max-w-[80%]">
                          <div className={`rounded-lg p-3 ${
                            theme === 'cyberpunk' 
                              ? 'bg-purple-900/30 border border-purple-500/30' 
                              : 'bg-primary text-primary-foreground'
                          }`}>
                            <p className="text-sm">{message.content}</p>
                          </div>
                          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            theme === 'cyberpunk' 
                              ? 'bg-purple-900/50 text-purple-400 border border-purple-500/30' 
                              : 'bg-primary text-primary-foreground'
                          }`}>
                            <Terminal className="h-4 w-4" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-2">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        theme === 'cyberpunk' 
                          ? 'bg-green-900/50 text-green-400 border border-green-500/30' 
                          : 'bg-blue-100 text-blue-600'
                      }`}>
                        <Cpu className="h-4 w-4" />
                      </div>
                      <div className={`rounded-lg p-3 ${
                        theme === 'cyberpunk' 
                          ? 'bg-green-900/20 border border-green-500/30' 
                          : 'bg-muted'
                      }`}>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            <div className={`h-2 w-2 rounded-full animate-bounce ${
                              theme === 'cyberpunk' ? 'bg-green-400' : 'bg-gray-400'
                            }`} style={{ animationDelay: '0ms' }} />
                            <div className={`h-2 w-2 rounded-full animate-bounce ${
                              theme === 'cyberpunk' ? 'bg-green-400' : 'bg-gray-400'
                            }`} style={{ animationDelay: '150ms' }} />
                            <div className={`h-2 w-2 rounded-full animate-bounce ${
                              theme === 'cyberpunk' ? 'bg-green-400' : 'bg-gray-400'
                            }`} style={{ animationDelay: '300ms' }} />
                          </div>
                          <span className={`text-xs ${textThemeClasses[theme]}`}>
                            Thinking with tentacles...
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messageEndRef} />
                </div>
                
                {/* Input Area */}
                <div className={`p-4 border-t ${
                  theme === 'cyberpunk' ? 'border-green-500/30 bg-gray-900/30' : ''
                }`}>
                  <div className="flex gap-2">
                    <Textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask CthulhuPus anything about Cloud Puzzles..."
                      className={`resize-none ${
                        theme === 'cyberpunk' 
                          ? 'bg-black border-green-500/30 text-green-400 placeholder:text-green-700' 
                          : ''
                      }`}
                      rows={2}
                      disabled={isLoading}
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isLoading}
                      className={`self-end h-12 ${
                        theme === 'cyberpunk' 
                          ? 'bg-green-500 text-black hover:bg-green-400' 
                          : ''
                      }`}
                    >
                      <SendIcon theme={theme} />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setInputMessage("How do I get started with Cloud Puzzles?")}
                      className={`h-6 text-xs ${
                        theme === 'cyberpunk' 
                          ? 'border-green-500/30 text-green-400 hover:bg-green-500/20' 
                          : ''
                      }`}
                    >
                      <HelpCircle className="h-3 w-3 mr-1" />
                      Getting Started
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setInputMessage("What AI services can I connect?")}
                      className={`h-6 text-xs ${
                        theme === 'cyberpunk' 
                          ? 'border-green-500/30 text-green-400 hover:bg-green-500/20' 
                          : ''
                      }`}
                    >
                      <Wifi className="h-3 w-3 mr-1" />
                      AI Services
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setInputMessage("I'm getting an error with my API keys")}
                      className={`h-6 text-xs ${
                        theme === 'cyberpunk' 
                          ? 'border-green-500/30 text-green-400 hover:bg-green-500/20' 
                          : ''
                      }`}
                    >
                      <Coffee className="h-3 w-3 mr-1" />
                      Troubleshoot
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hide Button */}
      <Button
        onClick={() => setIsVisible(false)}
        className={`fixed bottom-4 right-4 rounded-full p-2 ${
          theme === 'cyberpunk' 
            ? 'bg-black border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-black' 
            : theme === 'dark'
              ? 'bg-gray-800 text-white hover:bg-gray-700'
              : 'bg-white border text-gray-900 hover:bg-gray-100'
        } shadow-lg z-40`}
        aria-label="Hide Octopus Mascot"
      >
        <X className="h-4 w-4" />
      </Button>
    </>
  );
};

// Send Icon Component
const SendIcon: React.FC<{theme: string}> = ({ theme }) => {
  return theme === 'cyberpunk' ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  );
};

export default OctopusMascot;