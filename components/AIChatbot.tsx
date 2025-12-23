"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles, Mic, MicOff, Volume2, VolumeX, Zap } from "lucide-react";
import AILoader from "./AILoader";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "What is Ignis Primus and what makes it unique?",
  "How can I apply for a job at Ignis Primus?",
  "How do I collaborate with Ignis Primus?",
  "Tell me about Infinity and MedAscend platforms",
];

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "👋 Hi! I'm Prometheus, your Ignis Primus AI assistant. I can speak and listen! Ask me anything about our AI-Applied Intelligence organization, solutions, or philosophy. How can I help you?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [streamingMessage, setStreamingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = "en-US";

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = () => {
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speakText = async (text: string) => {
    if (!ttsEnabled) return;

    try {
      setIsSpeaking(true);
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("TTS failed");

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      audioRef.current = new Audio(audioUrl);
      audioRef.current.onended = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
      };
      audioRef.current.play();
    } catch (error) {
      console.error("TTS error:", error);
      setIsSpeaking(false);
    }
  };

  const stopSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsSpeaking(false);
    }
  };

  const handleSubmit = async (e?: React.FormEvent, starterQuestion?: string) => {
    if (e) e.preventDefault();
    
    const userMessage = starterQuestion || input.trim();
    if (!userMessage || isLoading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);
    setStreamingMessage("");

    try {
      abortControllerRef.current = new AbortController();
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) throw new Error("Failed to get response");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullMessage = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6);
              if (data === "[DONE]") continue;
              
              try {
                const parsed = JSON.parse(data);
                if (parsed.content) {
                  fullMessage += parsed.content;
                  setStreamingMessage(fullMessage);
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      }

      // Add complete message
      setMessages((prev) => [...prev, { role: "assistant", content: fullMessage }]);
      setStreamingMessage("");
      setIsLoading(false);
      
      // Speak immediately after streaming completes
      if (ttsEnabled && fullMessage) {
        await speakText(fullMessage);
      }
    } catch (error: any) {
      if (error.name === "AbortError") return;
      
      const errorMessage = "I apologize, but I encountered an error. Please try again or contact us directly.";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: errorMessage,
        },
      ]);
      setStreamingMessage("");
      setIsLoading(false);
      if (ttsEnabled) {
        await speakText(errorMessage);
      }
    } finally {
      abortControllerRef.current = null;
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-ember-500 to-ember-700 text-ivory-50 shadow-2xl shadow-ember-500/50 flex items-center justify-center neural-glow"
        aria-label="Open AI Assistant"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-ember-500/30 blur-lg"
          />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-28 right-8 z-50 w-96 h-[600px] rounded-3xl backdrop-blur-xl bg-background/95 border border-ember-500/20 shadow-2xl shadow-ember-500/20 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-ember-500 to-ember-700 text-ivory-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: isSpeaking ? 360 : 0 }}
                    transition={{ duration: 2, repeat: isSpeaking ? Infinity : 0, ease: "linear" }}
                    className="w-10 h-10 rounded-full bg-ivory-50/20 backdrop-blur-sm flex items-center justify-center"
                  >
                    <Sparkles className="w-5 h-5" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-lg">Prometheus</h3>
                    <p className="text-xs text-ivory-200">AI Assistant · Voice Enabled</p>
                  </div>
                </div>
                
                {/* TTS Toggle */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setTtsEnabled(!ttsEnabled);
                    if (isSpeaking) stopSpeaking();
                  }}
                  className="w-9 h-9 rounded-full bg-ivory-50/20 backdrop-blur-sm flex items-center justify-center hover:bg-ivory-50/30 transition-colors"
                  aria-label={ttsEnabled ? "Disable voice" : "Enable voice"}
                >
                  {ttsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </motion.button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 ai-grid">
              {/* Show starter questions if no messages yet */}
              {messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <p className="text-xs text-ink-secondary text-center mb-3">Try asking:</p>
                  {STARTER_QUESTIONS.map((question, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSubmit(undefined, question)}
                      className="w-full text-left px-4 py-3 rounded-xl bg-gradient-to-r from-ember-500/5 to-ember-500/10 border border-ember-500/20 hover:border-ember-500/40 transition-all group"
                    >
                      <div className="flex items-center gap-2">
                        <Zap className="w-3 h-3 text-ember-500 flex-shrink-0" />
                        <span className="text-xs text-ink-primary group-hover:text-ember-500 transition-colors">
                          {question}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-ember-500 to-ember-600 text-ivory-50"
                        : "bg-ivory-100 text-ink-primary border border-ember-500/20"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  </div>
                </motion.div>
              ))}
              
              {/* Streaming message */}
              {isLoading && streamingMessage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[80%] px-4 py-3 rounded-2xl bg-ivory-100 text-ink-primary border border-ember-500/20">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {streamingMessage}
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="inline-block w-1 h-4 bg-ember-500 ml-1"
                      />
                    </p>
                  </div>
                </motion.div>
              )}
              
              {/* Loading hourglass */}
              {isLoading && !streamingMessage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-ivory-100 border border-ember-500/20 px-6 py-4 rounded-2xl">
                    <AILoader />
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-ember-500/20 bg-background/50 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                {/* Voice Input Button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={isListening ? stopListening : startListening}
                  disabled={isLoading}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? "bg-red-500 text-ivory-50 animate-pulse"
                      : "bg-ember-500/20 text-ember-500 hover:bg-ember-500/30"
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                  aria-label={isListening ? "Stop listening" : "Start voice input"}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </motion.button>

                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isListening ? "Listening..." : "Type or speak your question..."}
                  className="flex-1 px-4 py-3 rounded-full border border-ember-500/30 bg-background/50 focus:outline-none focus:border-ember-500 transition-colors text-sm"
                  disabled={isLoading || isListening}
                />
                
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isLoading || !input.trim() || isListening}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-ember-500 to-ember-700 text-ivory-50 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
              
              {isListening && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-ember-500 mt-2 text-center"
                >
                  🎤 Listening... Speak now
                </motion.p>
              )}
              
              {isSpeaking && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-xs text-ember-500 mt-2"
                >
                  <Volume2 className="w-3 h-3 animate-pulse" />
                  <span>Prometheus is speaking...</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={stopSpeaking}
                    className="ml-2 text-xs underline"
                  >
                    Stop
                  </motion.button>
                </motion.div>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

