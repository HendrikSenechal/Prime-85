export default function DashboardIncome({ label = '', income = 0 }) {
  const vat = (n) => (n * 1.21).toFixed(2);
  income = income.toFixed(2);

  return (
    <div className="col-12 col-md-6 col-xl-4 col-xxl-2 ">
      <div className="card p-3 border-0 shadow-sm rounded-4">
        <p className="fs-4 mb-1">{label}</p>
        <h2 className="mb-1">€{income}</h2>
        <p className="fs-6 mb-0">Incl. VAT €{vat(income)}</p>
      </div>
    </div>
  );
}
