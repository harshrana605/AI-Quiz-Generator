// client/src/components/Input.jsx
import React from 'react';

/**
 * A reusable, styled input component for the application.
 *
 * @param {object} props - The component props.
 * @param {string} [props.label] - The text label to display above the input.
 * @param {string} props.id - A unique ID for the input, used for the label's `htmlFor`.
 * @param {string} [props.type='text'] - The type of the input (e.g., 'text', 'password', 'email').
 * @param {string} props.name - FIX: The 'name' attribute for the input, crucial for form state handling.
 * @param {string} props.value - The controlled value of the input from React state.
 * @param {function} props.onChange - The function to call when the input's value changes.
 * @param {string} [props.placeholder] - The placeholder text for the input.
 * @param {string} [props.className] - Additional Tailwind classes for styling.
 * @param {boolean} [props.required=false] - Whether the input is required.
 */
const Input = ({ label, id, type = 'text', name, value, onChange, placeholder, className = '', required = false }) => {
  return (
    <div className="mb-4">
      {label && <label htmlFor={id} className="block text-gray-300 text-sm font-bold mb-2">{label}</label>}
      <input
        id={id}
        type={type}
        name={name} // FIX: The 'name' prop is now correctly passed to the HTML input element.
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`input-neon ${className}`}
      />
    </div>
  );
};

export default Input;