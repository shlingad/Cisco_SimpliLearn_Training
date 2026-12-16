function App() {
  return (
    <main className="profile-shell">
      <aside className="profile-nav">
        <div className="brand-mark" aria-label="People Operations">PO</div>
        <nav aria-label="Employee profile navigation">
          <button className="nav-item active" type="button">Overview</button>
          <button className="nav-item" type="button">Details</button>
          <button className="nav-item" type="button">Documents</button>
        </nav>
      </aside>

      <section className="profile-content">
        <header className="profile-header">
          <div>
            <p className="eyebrow">Employee profile</p>
            <h1>Rahul Sharma</h1>
          </div>
          <span className="status-pill"><span aria-hidden="true" /> Active</span>
        </header>

        <section className="profile-grid" aria-label="Employee information">
          <div className="identity-card">
            <div className="avatar" aria-hidden="true">RS</div>
            <div>
              <p className="card-label">Employee ID</p>
              <strong>EMP-101</strong>
            </div>
          </div>

          <dl className="details-card">
            <div>
              <dt>Age</dt>
              <dd>25</dd>
            </div>
            <div>
              <dt>Designation</dt>
              <dd>Developer</dd>
            </div>
            <div>
              <dt>Department</dt>
              <dd>Engineering</dd>
            </div>
            <div>
              <dt>Annual salary</dt>
              <dd>$50,000</dd>
            </div>
          </dl>
        </section>
      </section>
    </main>
  );
}

export default App;