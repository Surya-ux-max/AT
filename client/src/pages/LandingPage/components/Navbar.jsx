function Navbar() {
  return (
    <header className="navbar">
      <div className="page-container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-bold text-navy-950">
            D
          </span>
          <div className="text-left">
            <p className="text-sm font-semibold tracking-wide text-white">
              CSE D
            </p>
            <p className="text-xs text-slate-300">Attendance Tracker</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
