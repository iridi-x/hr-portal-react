export default function FormField({ id, label, ...inputProps }) {
  return (
    <div className="field-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} className="field" {...inputProps} />
    </div>
  );
}
