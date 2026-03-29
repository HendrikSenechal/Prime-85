import { useFormContext } from 'react-hook-form';

export default function SelectList({
  label,
  name,
  placeholder = '-- Select --',
  items,
  validationRules,
  ...rest
}) {
  const {
    register,
    formState: { errors, isSubmitting },
  } = useFormContext();

  const hasError = !!errors[name];

  // Normalize items so we can accept:
  // - ["Portrait", "Landscape", ...]
  // - [{ id, name }]
  // - [{ value, label }]
  const normalized = (items ?? []).map((item) => {
    if (typeof item === 'string' || typeof item === 'number') {
      const v = String(item);
      return { value: v, label: v };
    }
    if (item && typeof item === 'object') {
      const value =
        item.value ?? item.id ?? item.name ?? '';
      const label =
        item.label ?? item.name ?? String(value);
      return { value: String(value), label: String(label) };
    }
    return { value: '', label: '' };
  });

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <select
        id={name}
        className="form-select"
        disabled={isSubmitting}
        {...register(name, validationRules)}
        {...rest}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {normalized.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      {hasError ? (
        <div className="form-text text-danger">
          {errors[name]?.message}
        </div>
      ) : null}
    </div>
  );
}
