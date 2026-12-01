function Navbar() {
  return (
    <header className="navbar">
      <div className="page-container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <span className="navbar-mark">D</span>
          <div className="text-left">
            <p className="navbar-title">CSE D</p>
            <p className="navbar-subtitle">Attendance Tracker</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
