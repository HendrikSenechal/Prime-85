export default function PaymentStatusPill({status}) {
  const statusUpper = status.toUpperCase();
  
  return (
    <span
      className={`badge rounded-pill p-2 ${
        statusUpper === 'DRAFT'
          ? 'bg-danger'
          : statusUpper === 'PENDING'
            ? 'bg-warning text-dark'
            : statusUpper === 'PAYED'
              ? 'bg-success'
              : 'bg-secondary'
      }`}
      style={{ width: '90px' }}
    >
      {statusUpper}
    </span>
  );
}
