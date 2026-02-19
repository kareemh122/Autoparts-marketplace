import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";
import ChatWidget from "@/components/chatbot/ChatWidget";
import SocialProofPopup from "@/components/SocialProofPopup";
import ExitIntentPopup from "@/components/ExitIntentPopup";

export default function Layout({ children, currentPageName }) {
  return (
    <>
      <style>{`
        :root {
          --primary-blue: #1e40af;
          --dark-blue: #1e3a8a;
          --accent-orange: #f59e0b;
          --success-green: #10b981;
          --error-red: #ef4444;
        }
        
        * {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        /* Selection color */
        ::selection {
          background: rgba(30, 64, 175, 0.2);
          color: #1e40af;
        }
        
        /* Focus styles */
        *:focus-visible {
          outline: 2px solid #1e40af;
          outline-offset: 2px;
        }
        
        /* Smooth image loading */
        img {
          transition: opacity 0.3s ease;
        }
        
        img[loading] {
          opacity: 0;
        }
        
        img:not([loading]) {
          opacity: 1;
        }
      `}</style>

      <div className="min-h-screen bg-slate-50">
        <AnimatePresence mode="wait">
          <motion.main
            key={currentPageName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>

      <Toaster
        position="top-center"
        richColors
        toastOptions={{
          style: {
            borderRadius: "12px",
          },
        }}
      />

      {/* AI Chatbot Support & Conversion Features - Only on customer pages */}
      {!currentPageName?.includes("Admin") && (
        <>
          <ChatWidget />
          <SocialProofPopup />
          <ExitIntentPopup />
        </>
      )}
    </>
  );
}
