export default function FilterCard({
  text = '',
  setText = () => {},
  setSearch = () => {},

  filterListOne = [],
  filterListOneLabel = '',
  filterOneState = 'all',
  setFilterOneState = () => {},

  filterListTwo = [],
  filterListTwoLabel = '',
  filterTwoState = 'all',
  setFilterTwoState = () => {},

  filtersBool=true,
}) {
  return (
    <div className="card p-4 border-0 shadow-sm rounded-4">
      <div className="row g-3 align-items-end">
        {/* Search */}
        <div className="col-12 col-md-12 col-lg-6">
          <label htmlFor="search" className="d-none d-lg-block form-label fw-bold">
            What are you looking for?
          </label>
          <div className="input-group">
            <input
              type="text"
              id="search"
              className="form-control bg-light border-0"
              placeholder="Search for category, name, company, etc."
              value={text}
              onChange={(e) => {
                const value = e.target.value;
                setText(value);
                setSearch(value); // trigger search immediately
              }}
            />
          </div>
        </div>
        {filtersBool  ? (
          <>
            <div className="col-12 col-md-4 col-lg-2">
              <label htmlFor="filter-one" className="form-label fw-bold">
                {filterListOneLabel}:
              </label>
              <select
                id="filter-one"
                className="form-select"
                value={filterOneState}
                onChange={(e) => setFilterOneState(e.target.value)}
              >
                {filterListOne.map((item, idx) => (
                  <option key={idx} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-md-4 col-lg-2">
              <label htmlFor="filter-two" className="form-label fw-bold">
                {filterListTwoLabel}:
              </label>
              <select
                id="filter-two"
                className="form-select"
                value={filterTwoState}
                onChange={(e) => setFilterTwoState(e.target.value)}
              >
                <option value="all">All</option>
                {filterListTwo.map((user, idx) => (
                  <option key={idx} value={user.name}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
          </>
        ) : (
          <div className="col-none col-lg-4">
          </div>
        )}
        <div className="col-12 col-md-6 col-lg-2">

          <button
            type="button"
            className="btn btn-dark w-100 d-flex align-items-center justify-content-center"
            onClick={() => {
              setText('');
              setSearch('');
              setFilterOneState('all');
              setFilterTwoState('all');
            }}
          >
            
            <i className="fa-solid fa-trash mx-2"></i> Reset
          </button>
        </div>
  
      </div>
    </div>
  );
}
