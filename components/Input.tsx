'use client';

import React from 'react';

interface InputProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  required?: boolean;
}

export default function Input({ 
  type = 'text', 
  placeholder = '', 
  value, 
  onChange, 
  className = '', 
  style = {},
  disabled = false,
  required = false
}: InputProps) {
  const defaultStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #e9ecef',
    borderRadius: '6px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    backgroundColor: disabled ? '#f8f9fa' : 'white',
    color: disabled ? '#6c757d' : '#333',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    ...style
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = '#007bff';
    e.target.style.boxShadow = '0 0 0 2px rgba(0, 123, 255, 0.25)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.style.borderColor = '#e9ecef';
    e.target.style.boxShadow = 'none';
  };

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={className}
      style={defaultStyle}
      disabled={disabled}
      required={required}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  );
}