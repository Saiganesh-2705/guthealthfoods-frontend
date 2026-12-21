import { useId } from 'react';

// Material-inspired floating-label underline input/textarea using pure Tailwind.
// Keeps full accessibility, zero MUI runtime CSS conflicts, and crisp focus sweep.
export default function FloatingField({
  label,
  required = false,
  multiline = false,
  rows = 3,
  value,
  onChange,
  type = 'text',
  placeholder = ' ',
  autoComplete,
  className = '',
}) {
  const id = useId();
  const Tag = multiline ? 'textarea' : 'input';

  return (
    <div className={`group relative pt-4 ${className}`}>
      <Tag
        id={id}
        type={multiline ? undefined : type}
        rows={multiline ? rows : undefined}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`peer block w-full appearance-none border-0 border-b border-roast/25 bg-transparent px-0 pb-2 pt-1 text-[15px] text-forest-dark outline-none transition-colors focus:border-forest ${
          multiline ? 'resize-y' : ''
        }`}
      />

      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-0 origin-left text-[13px] font-medium text-roast/65 transition-all duration-200
          peer-placeholder-shown:top-5 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-roast/55
          peer-focus:top-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-forest
          ${value ? 'top-0 text-xs font-semibold text-forest' : 'top-5 text-[15px]'}`}
      >
        {label}
        {required && <span className="ml-0.5 text-terra">*</span>}
      </label>

      {/* Smooth center-out underline sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-center scale-x-0 bg-gradient-to-r from-forest via-gold to-terra transition-transform duration-300 ease-out peer-focus:scale-x-100"
      />
    </div>
  );
}
