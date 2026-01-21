import { NavLink } from "react-router-dom";
import "./Navigation.css";

export default function Navigation() {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h2 className="logo">ContractFlow</h2>
        <p className="subtitle">Contract Management Platform</p>
      </div>
      
      <div className="nav-section">
        <h3 className="nav-section-title">Dashboard</h3>
        <NavLink to="/" className={({ isActive }) => 
          `nav-link ${isActive ? 'active' : ''}`
        }>
          📊 Contracts
        </NavLink>
      </div>
      
      <div className="nav-section">
        <h3 className="nav-section-title">Blueprints</h3>
        <NavLink to="/blueprints" className={({ isActive }) => 
          `nav-link ${isActive ? 'active' : ''}`
        }>
          📝 Create Blueprint
        </NavLink>
      </div>
      
      <div className="nav-section">
        <h3 className="nav-section-title">Contracts</h3>
        <NavLink to="/contracts/create" className={({ isActive }) => 
          `nav-link ${isActive ? 'active' : ''}`
        }>
          ➕ Create Contract
        </NavLink>
      </div>
      
      <div className="nav-footer">
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>Mock Mode</span>
        </div>
      </div>
    </nav>
  );
}