import React, { useState } from 'react';

export default function PasswordInput({ label, id, value, onChange, name, placeholder }) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="form-row">
      {label && <span className="input-label" htmlFor={id}>{label}</span>}
      <div style={{position:'relative'}}>
        <input
          id={id}
          name={name}
          className="input-control"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-describedby={`${id}-toggle`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          id={`${id}-toggle`}
          style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: '#6B7280'
          }}
        >
          {visible ? '👁️' : '🙈'}
        </button>
      </div>
    </label>
  );
}
