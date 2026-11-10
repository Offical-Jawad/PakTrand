import React from 'react';
import { useToast } from '../context/ToastContext';

export const Toast = () => {
  const { toast } = useToast();

  return (
    <div
      className={`toast ${toast?.show ? 'show' : ''}`}
      role="status"
      aria-live="polite"
    >
      {toast?.message}
    </div>
  );
};

export default Toast;
