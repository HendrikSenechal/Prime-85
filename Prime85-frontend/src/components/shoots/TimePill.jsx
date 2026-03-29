export default function TimePill({start, end}) {  
  const now = new Date();
  const startDate = new Date(start);
  const endDate = new Date(end);

  let timeStatus = { label: '', className: '' };

  if (now < startDate) {
    timeStatus = { label: 'UPCOMING', className: 'bg-success' };
  } else if (now >= startDate && now <= endDate) {
    timeStatus = { label: 'NOW', className: 'bg-warning text-dark' };
  } else {
    timeStatus = { label: 'PAST', className: 'bg-dark' };
  }

  return (
    <span className={`badge rounded-pill p-2 ${timeStatus.className}`} style={{ width: '90px' }}>
      {timeStatus.label}
    </span>
  );
}
