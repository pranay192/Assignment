// import { Link } from "react-router-dom"
// import "../css/NavBar.css";

// function NavBar(){
//     return <nav className="navbar">
//         <div className="navbar-brand">
//             <Link to="/">Movie App</Link>
//         </div>
//         <div className="navbar-links">
//             <Link to="/" className="nav-link">Home</Link>
//                 <Link to="/favourites" className="nav-link">Favourites</Link>

//         </div>

//     </nav>  
// }
// export default NavBar;


import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function NavBar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">🎬 Movie App</Link>
        </div>

        <button className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <div className={`navbar-links ${open ? "open" : ""}`}>
          <Link
            to="/"
            className={`nav-link ${pathname === "/" ? "active" : ""}`}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/favourites"
            className={`nav-link ${pathname === "/favourites" ? "active" : ""}`}
            onClick={() => setOpen(false)}
          >
            Favourites
          </Link>
        </div>
      </nav>

      {/* 🎨 Styles inside same file */}
      <style>{`
        .navbar {
          background: linear-gradient(90deg, #8985deff, #0ea5e9);
          padding: 15px 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom-left-radius: 12px;
          border-bottom-right-radius: 12px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .navbar-brand a {
          font-size: 28px;
          font-weight: 800;
          color: white;
          text-decoration: none;
          transition: 0.3s;
        }
        .navbar-brand a:hover {
          opacity: 0.9;
          transform: scale(1.04);
        }

        .navbar-links {
          display: flex;
          gap: 25px;
          align-items: center;
        }

        .nav-link {
          color: white;
          font-size: 17px;
          font-weight: 500;
          text-decoration: none;
          position: relative;
          transition: 0.3s;
        }
        .nav-link:hover {
          opacity: 2;
          transform: translateY(-3px);
          
        }

        /* ⭐ Active underline animation */
        .nav-link.active::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 100%;
          height: 3px;
          background: white;
          border-radius: 3px;
          animation: slide .28s ease;
        }
        @keyframes slide {
          from { width: 0; }
          to { width: 100%; }
        }

        /* 📱 Hamburger icon */
        .hamburger {
          display: none;
          font-size: 30px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        /* 📱 Mobile menu */
        @media (max-width: 700px) {
          .hamburger {
            display: block;
          }

          .navbar-links {
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: #1e293b;
            flex-direction: column;
            gap: 20px;
            padding: 20px 0;
            display: none;
            animation: fadeDown .35s ease;
          }

          .navbar-links.open {
            display: flex;
          }

          @keyframes fadeDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        }
      `}</style>
    </>
  );
}

export default NavBar;
