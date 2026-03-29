export default function DetailElement({ label, value, scroll = false }) {
  const scrollClasses = scroll ? 'm-0 overflow-auto' : 'mb-2';
  const scrollStyle = scroll ? { maxHeight: '100px' } : {};

  return (
    <p className={scrollClasses} style={scrollStyle}>
      <strong className="text-dark">{label}: </strong>
      <span>{value}</span>
    </p>
  );
}
