import HighlightCard from '../../components/about/HighlightCard';
import AccordionItem from '../../components/about/AccordionItem';
import { useLocation, useNavigate  } from 'react-router-dom';

export default function About() {
  const navigate = useNavigate();
  const location = useLocation();
  const showNavLink = location.pathname.includes('login');

  const highlights = [
    {
      icon: '👤',
      title: 'Clients',
      text: `Create, manage, and edit client profiles.
      Keep contact details, preferences, and notes at your fingertips.`,
      badge: 'CRM Basics',
      bgColor: 'bg-primary-subtle',
      textColor: 'text-primary',
    },
    {
      icon: '🗂️',
      title: 'Commissions',
      text: `For each client, organize work into commissions.
      Track briefs, deliverables, and budgets with ease.`,
      badge: 'Project Tracking',
      bgColor: 'bg-primary-subtle',
      textColor: 'text-success',
    },
    {
      icon: '📷',
      title: 'Photoshoots',
      text: `Plan photoshoots inside each commission.
      Set locations, dates, shot lists, crew—then edit as things evolve.`,
      badge: 'Shoot Planning',
      bgColor: 'bg-primary-subtle',
      textColor: 'text-primary',
    },
    {
      icon: '🛡️',
      title: 'Admin & Users',
      text: `Admins can create and manage users,
      and control access so your team works securely and efficiently.`,
      badge: 'Role Based',
      bgColor: 'bg-info-subtle',
      textColor: 'text-info',
    },
  ];

  const faqs = [
    {
      q: 'Can I edit clients, commissions, and photoshoots later?',
      a: (
        <>
          Absolutely. Every entity is fully editable so you can adjust details as your
          projects evolve.
        </>
      ),
    },
    {
      q: 'How does user management work?',
      a: (
        <>
          Admins can invite users, assign roles (e.g., Admin, Editor, Viewer), and tailor
          permissions per area.
        </>
      ),
    },
    {
      q: 'Does the app support accounting today?',
      a: (
        <>
          Yes—lightweight features like invoices, payments, and basic tracking are available now.
          The dedicated Financials tab with automatic calculations is coming soon.
        </>
      ),
    },
  ];

  return (
    <>
      <div className="container py-5">
        {showNavLink && (
          <button
            onClick={() => navigate(-1)}
            className="btn btn-info position-absolute top-0 end-0 m-4 p-1 border-white rounded-pill login-card"
            title="Go back"
          >
            <i
              className="fas fa-arrow-rotate-left text-white"
              style={{ margin: '0 2px' }}
            ></i>
          </button>
        )}
        <div className="card h-100 border-0 rounded-4 shadow-sm p-2 py-5 mb-5">
          <section className="text-center">
            <h1 className="display-5 fw-bold mb-3">
              Photographer&apos;s Studio — Your All-in-One Web App
            </h1>
            <p className="lead mx-auto m-2" style={{ maxWidth: 820 }}>
              Run your photography business with less hassle and more focus. Create, manage, and edit
              <strong> clients</strong>, their <strong>commissions</strong>, and each commission’s{' '}
              <strong>photoshoots</strong>—all in one place. Enjoy a powerful dashboard, admin-level user
              management, and built-in accounting features.
            </p>
          </section>
        </div>

        {/* Highlights */}
        <section className="row g-4 mb-5">
          {highlights.map((item, idx) => (
            <HighlightCard key={idx} {...item} />
          ))}
        </section>

        {/* Dashboard + Accounting */}
        <section className="row g-4 align-items-stretch mb-5">
          <div className="col-12 col-lg-7">
            <div className="card h-100 border-0 rounded-4 shadow-sm">
              <div className="card-body p-4">
                <h4 className="mb-3">A Dashboard That Gets You Moving</h4>
                <p className="text-muted">
                  Start your day with a bird’s‑eye view. Quick shortcuts take you straight to new
                  clients, open commissions, upcoming photoshoots, and invoices waiting for attention.
                </p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span>⚡ Create new client</span>
                    <span className="badge rounded-pill text-bg-primary">Shortcut</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span>📅 Upcoming photoshoots</span>
                    <span className="badge rounded-pill text-bg-secondary">Schedule</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <span>🧾 Unpaid invoices</span>
                    <span className="badge rounded-pill text-bg-danger">Action</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="card h-100 border-0 rounded-4 shadow-sm">
              <div className="card-body p-4">
                <h4 className="mb-3">Lightweight Accounting</h4>
                <p className="text-muted">
                  Track quotes, invoices, and payments right alongside your work. Stay on top of what’s
                  due and what’s next without leaving the app.
                </p>
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="progress flex-fill"
                    role="progressbar"
                    aria-label="Paid"
                    aria-valuenow={72}
                    aria-valuemin={0}
                    aria-valuemax={100}>
                    <div className="progress-bar bg-primary text-black" style={{width: '72%'}}>Paid 72%</div>
                  </div>
                  <span className="text-muted small">This month</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it fits together */}
        <section className="mb-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h4 className="mb-3">How Everything Connects</h4>
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <div className="p-3 rounded-3 border h-100">
                    <h6 className="mb-2">1) Client</h6>
                    <p className="text-muted mb-0">Create or import a client and store key contact details.</p>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="p-3 rounded-3 border h-100">
                    <h6 className="mb-2">2) Commission</h6>
                    <p className="text-muted mb-0">
                      Within a client, set up one or more commissions with briefs & budgets.
                    </p>
                  </div>
                </div>
                <div className="col-12 col-md-4">
                  <div className="p-3 rounded-3 border h-100">
                    <h6 className="mb-2">3) Photoshoot</h6>
                    <p className="text-muted mb-0">
                      Schedule photoshoots for each commission and keep all details together.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Future / Roadmap */}
        <section className="mb-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                <h4 className="mb-0">What’s Next</h4>
                <span className="badge rounded-pill text-bg-success">Roadmap</span>
              </div>
              <p className="text-muted">
                We’re building a dedicated <strong>Financials</strong> tab to level‑up your accounting. It will
                automatically calculate totals, taxes, profitability per commission, and forecast
                earnings—so you can make smarter decisions faster.
              </p>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <div className="border rounded-3 p-3 h-100">
                    <h6 className="mb-2">Planned</h6>
                    <ul className="mb-0 text-muted">
                      <li>Auto‑calculating quotes & invoices</li>
                      <li>Tax & VAT breakdowns</li>
                      <li>Per‑commission profitability</li>
                    </ul>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="border rounded-3 p-3 h-100">
                    <h6 className="mb-2">Nice‑to‑Haves</h6>
                    <ul className="mb-0 text-muted">
                      <li>Bank feed reconciliation</li>
                      <li>Expense receipt scanning</li>
                      <li>Export to CSV/Excel</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ / Details */}
        <section className="mb-5">
          <div className="accordion rounded-4 overflow-hidden border" id="aboutFAQ">
            {faqs.map((item, i) => (
              <AccordionItem
                key={i}
                idPrefix="aboutFAQ"
                index={i}
                question={item.q}
                answer={item.a}
                defaultOpen={i === 0}
                isFirst={i === 0}
              />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <p className="text-muted mt-3 mb-0 small">© HS Studio 2025</p>
        </section>
      </div>
    </>
  );
}