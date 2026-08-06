import React, { useEffect } from 'react';
import { Sparkles, X, CheckCircle2 } from 'lucide-react';

interface NotificationToastProps {
  message: string | null;
  type?: 'success' | 'info';
  onClose: () => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-20 right-6 z-50 animate-bounce">
      <div className="bg-[#18161C] border border-[#D4AF37] text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-md">
        <div className="w-7 h-7 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
          {type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        </div>
        <span className="text-xs font-medium tracking-wide pr-2">{message}</span>
        <button onClick={onClose} className="text-zinc-500 hover:text-white p-1">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
