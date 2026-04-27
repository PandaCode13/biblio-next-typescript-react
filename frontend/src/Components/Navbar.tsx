import { JSX, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import biblio from "../Assets/biblio.png";
import "./navbar.css";

type NavItem = {
  label: string;
  to: string;
};

const publicLinks: NavItem[] = [
  { label: "Accueil", to: "/visited/Home" },
  { label: "Catalogue", to: "/visited/Catalogue" },
  { label: "Connexion", to: "/visited/Connexion" },
  { label: "Inscription", to: "/visited/Inscription" },
];

const userLinks: NavItem[] = [
  { label: "Dashboard", to: "/user/dashboard" },
  { label: "Catalogue", to: "/user/catalogue" },
  { label: "Favoris", to: "/user/favorites" },
  { label: "Profil", to: "/user/profile" },
];

const adminLinks: NavItem[] = [
  { label: "Dashboard", to: "/admin/dashboard" },
  { label: "Utilisateurs", to: "/admin/users" },
  { label: "Livres", to: "/admin/books" },
  { label: "Categories", to: "/admin/categories" },
  { label: "Importer livres", to: "/admin/import-books" },
];

export default function Navbar(): JSX.Element {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const storedRole =
    localStorage.getItem("role") || localStorage.getItem("userRole");
  const role = storedRole?.toLowerCase();

  const closeMenu = (): void => {
    setMenuOpen(false);
  };

  const logout = (): void => {
    localStorage.clear();
    closeMenu();
    navigate("/visited/Home");
  };

  const renderLinks = (links: NavItem[]) =>
    links.map((link) => (
      <Link key={link.to} to={link.to} onClick={closeMenu} className="nav-links">
        {link.label}
      </Link>
    ));

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <img src={biblio} alt="Library Digital logo" className="logo" />

          <h2 className="navbar-title">Digital Library</h2>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>

        <div className={`nav-menu ${menuOpen ? "active" : ""}`}>
          {!token && (
            <>
              {renderLinks(publicLinks.slice(0, 3))}
              <Link
                to={publicLinks[3].to}
                onClick={closeMenu}
                className="nav-links btn-outline"
              >
                {publicLinks[3].label}
              </Link>
            </>
          )}

          {token && role === "user" && (
            <>
              {renderLinks(userLinks)}
              <button type="button" onClick={logout} className="btn-primary">
                Deconnexion
              </button>
            </>
          )}

          {token && role === "admin" && (
            <>
              {renderLinks(adminLinks)}
              <button type="button" onClick={logout} className="btn-primary">
                Deconnexion
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
