import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="search-box">
        <Search size={18} />
        <input placeholder="Search anything..." />
      </div>

      <div className="navbar-right">
        <button className="icon-btn">
          <Bell size={19} />
        </button>

        <div className="profile">
          <span className="admin-avatar">A</span>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;