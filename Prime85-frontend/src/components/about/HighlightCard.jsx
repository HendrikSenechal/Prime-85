export default function HighlightCard({ icon, title, text, badge, bgColor, textColor }) {
  
  return (
    <div className="col-12 col-md-6 col-xl-3">
      <div className="card h-100 shadow-sm border-0 rounded-4 p-2 pb-1">
        <div className="card-body">
          <div className="d-flex align-items-center mb-3">
            <div
              className={`rounded-circle ${bgColor} ${textColor} d-inline-flex
               align-items-center justify-content-center me-3`}
              style={{ width: 44, height: 44 }}
            >
              <span className="fs-5">{icon}</span>
            </div>
            <h5 className="card-title mb-0">{title}</h5>
          </div>
          <p className="card-text text-muted">{text}</p>
          <span className="badge text-bg-light border">{badge}</span>
        </div>
      </div>
    </div>
  );
}