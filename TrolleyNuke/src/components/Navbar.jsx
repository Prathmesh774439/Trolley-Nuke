import logo from "../assets/logo.png"
import { NavLink, Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between w-screen mx-auto h-24 py-6 px-8">
      <Link to="/" className="nav-left flex items-center gap-2">
        <img src={logo} width={35} alt="Logo" />
        <h2 className="text-2xl font-bold font-['Space_Grotesk',sans-serif]">
          Trolley<span className="text-(--primary)">Nuke</span>
        </h2>
      </Link>

      <ul className="nav-center hidden md:flex gap-6 text-[--text-primary] text-xl font-semibold">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `cursor-pointer transition-colors ${
                isActive ? "text-(--primary)" : "hover:text-(--primary)"
              }`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `cursor-pointer transition-colors ${
                isActive ? "text-(--primary)" : "hover:text-(--primary)"
              }`
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `cursor-pointer transition-colors ${
                isActive ? "text-(--primary)" : "hover:text-(--primary)"
              }`
            }
          >
           Shop
          </NavLink>
        </li>
      </ul>

      <button className="text-xl bg-red-500 hover:bg-red-600 transition-colors text-white rounded px-4 py-1 cursor-pointer">
        Logout
      </button>
    </nav>
  );
};

export default Navbar;