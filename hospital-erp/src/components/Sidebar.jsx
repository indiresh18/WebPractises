import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  Receipt,
  ChartNoAxesCombined,
  Hospital
} from "lucide-react";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Patients", path: "/patients", icon: Users },
  { name: "Doctors", path: "/doctors", icon: Stethoscope },
  { name: "Appointments", path: "/appointments", icon: CalendarDays },
  { name: "Billing", path: "/billing", icon: Receipt },
  { name: "Reports", path: "/reports", icon: ChartNoAxesCombined }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Hospital size={25} />
        <span>CarePoint</span>
      </div>

      <p className="menu-label">MAIN MENU</p>

      <nav>
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              key={item.path}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <span className="admin-avatar">A</span>
        <div>
          <strong>Administrator</strong>
          <small>Hospital Admin</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;