import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { logo, navigation } from "../../data/siteData";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="container-custom">
        <div className="flex h-16 items-center justify-between">
          <Link to="/">
            <img src={logo} alt="ARKMONT - Industrial Engineering and Technical Services" className="h-10 sm:h-12 w-auto mix-blend-multiply contrast-125" />
          </Link>
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map(([label, to]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `px-3 py-2 text-sm font-medium rounded-md transition ${isActive ? "text-blue-700 bg-blue-50" : "text-slate-700 hover:bg-slate-100"}`}>
                {label}
              </NavLink>
            ))}
          </div>
          <div className="hidden lg:block">
            <Link className="btn btn-primary h-9! px-4!" to="/contact">Get started</Link>
          </div>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="lg:hidden border-t py-3">
            {navigation.map(([label, to]) => (
              <NavLink onClick={() => setOpen(false)} key={to} to={to} className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100">
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
