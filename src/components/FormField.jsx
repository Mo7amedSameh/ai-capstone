function FormField({ id, label, type = 'text', autoComplete, register, error, placeholder }) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={`field-input${error ? ' field-input--error' : ''}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...register}
      />
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error.message}
        </p>
      ) : null}
    </div>
  );
}

export default FormField;
