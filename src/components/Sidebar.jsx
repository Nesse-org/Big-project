import { NavLink } from "react-router-dom";
import { FaCog, FaHome, FaBox, FaUser } from "react-icons/fa";
import { BiCategoryAlt } from "react-icons/bi";
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Admin Panel</div>

      <nav className="sidebar-nav">
        <NavLink to="/products" className="nav-item">
          <FaBox />
          <span>Products</span>
        </NavLink>
        <NavLink to="/categories" className="nav-item">
          <BiCategoryAlt />
          <span>Categories</span>
        </NavLink>
        <NavLink to="/users" className="nav-item">
          <FaUser />
          <span>Users</span>
        </NavLink>

        <NavLink to="/settings" className="nav-item">
          <FaCog />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
