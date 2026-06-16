import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error';
}

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-[#00D68F]' : 'bg-[#FF6B6B]';
  const borderColor = type === 'success' ? 'border-[#00b87a]' : 'border-[#e65252]';

  return (
    <div
      className={`fixed bottom-20 md:bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-xl border font-semibold text-xs text-navy-950 transition-all duration-300 animate-slideup ${bgColor} ${borderColor}`}
      style={{ color: '#0A1628' }}
    >
      {type === 'success' ? (
        <CheckCircle2 className="w-5 h-5 text-navy-950" />
      ) : (
        <AlertTriangle className="w-5 h-5 text-navy-950" />
      )}
      <span>{message}</span>
    </div>
  );
};
