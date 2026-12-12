import React from "react";
import { FileSearch } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <FileSearch className="logo-icon" size={27} />
        <span>Resume<span className="highlight">IQ</span></span>
      </div>
      <span className="nav-label">AI Resume Analyzer</span>
    </nav>
  );
}

export default Navbar;
