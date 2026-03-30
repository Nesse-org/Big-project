import { useState } from "react";
import { FaBell, FaChevronDown, FaSearch } from "react-icons/fa";

function Header({ search, setSearch }) {

  return (
    <header className="header">
      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search..." />
      </div>

      <div className="header-right">
        <div className="notification">
          <FaBell />
          <span className="notification-badge">3</span>
        </div>

        <div className="profile-box">
          <img src="https://i.pravatar.cc/100?img=12" alt="profile" />
          <FaChevronDown />
        </div>
      </div>
    </header>
  );
}

export default Header;
