import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

const Toast = ({ message, duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={`toast ${isVisible ? 'visible' : ''}`}>
      <Check size={20} />
      <span>{message}</span>
      <style jsx>{`
        .toast {
          position: fixed;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%) translateY(100px);
          background: var(--text-primary);
          color: white;
          padding: 16px 24px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          font-weight: 500;
          z-index: 2000;
          opacity: 0;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .toast.visible {
          transform: translateX(-50%) translateY(0);
          opacity: 1;
        }
      `}</style>
    </div>
  );
};

export default Toast;
