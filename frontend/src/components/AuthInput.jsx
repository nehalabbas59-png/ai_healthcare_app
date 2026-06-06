import React from 'react';

export default function AuthInput({ label, id, type = 'text', value, onChange, placeholder, name, ...rest }) {
  return (
    <label className="form-row">
      {label && <span className="input-label" htmlFor={id}>{label}</span>}
      <input
        id={id}
        name={name}
        className="input-control"
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...rest}
      />
    </label>
  );
}
