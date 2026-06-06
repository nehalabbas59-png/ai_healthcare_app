import React, { useEffect, useRef, useState } from 'react';

export default function OtpInput({ length = 6, value: valueProp = '', onChange }) {
  const [values, setValues] = useState(() => Array(length).fill(''));
  const inputsRef = useRef([]);

  useEffect(() => {
    if (typeof valueProp === 'string' && valueProp.length === length) {
      setValues(valueProp.split(''));
    }
  }, [valueProp, length]);

  useEffect(() => {
    onChange && onChange(values.join(''));
  }, [values]);

  const focusAt = (idx) => {
    const el = inputsRef.current[idx];
    if (el) el.focus();
  };

  const handleChange = (e, idx) => {
    const raw = e.target.value || '';
    const char = raw.replace(/[^0-9]/g, '').slice(0,1);
    if (!char) {
      setValues((v) => {
        const next = [...v]; next[idx] = '';
        return next;
      });
      return;
    }
    setValues((v) => {
      const next = [...v]; next[idx] = char;
      return next;
    });
    if (idx < length - 1) focusAt(idx + 1);
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace') {
      if (values[idx]) {
        setValues((v)=>{const next=[...v];next[idx]='';return next;});
      } else if (idx > 0) {
        focusAt(idx - 1);
      }
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      focusAt(idx - 1);
    } else if (e.key === 'ArrowRight' && idx < length - 1) {
      focusAt(idx + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = (e.clipboardData || window.clipboardData).getData('text') || '';
    const digits = paste.replace(/\D/g, '').slice(0, length).split('');
    setValues((v) => {
      const next = [...v];
      for (let i = 0; i < length; i++) next[i] = digits[i] || '';
      return next;
    });
    const filled = Math.min(digits.length, length) - 1;
    if (filled >= 0) focusAt(Math.min(filled + 1, length - 1));
  };

  return (
    <div className="otp-row" onPaste={handlePaste}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          className="otp-box"
          value={values[i]}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          aria-label={`Digit ${i + 1}`}
        />
      ))}
    </div>
  );
}
