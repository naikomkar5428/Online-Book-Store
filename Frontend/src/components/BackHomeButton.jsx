import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function BackHomeButton({ className }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/')}
      className={
        (className ? className + ' ' : '') +
        'btn btn-sm btn-outline rounded-md flex items-center gap-2'
      }
      aria-label="Back to home"
    >
      ← Back
    </button>
  );
}
