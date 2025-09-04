import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="bg-white w-full text-gray-700 shadow-sm text-xl px-8">
      <div className="container flex flex-col md:flex-row items-center justify-between py-5 mx-5">
        <div className="flex flex-col md:flex-row items-center">
          <NavLink to="/" className="flex items-center mb-5 md:mb-0">
            <span className="text-xl font-black text-gray-900 select-none">
              REST <span className="text-blue-600">Explorer</span>
            </span>
          </NavLink>
          <nav className="flex flex-wrap gap-6 items-center  ml-0 md:ml-8 md:border-l md:pl-8">
            <NavLink
              to="/"
              className="font-medium text-gray-600 hover:text-gray-900"
            >
              Home
            </NavLink>
            <NavLink
              to="/countries"
              className="font-medium text-gray-600 hover:text-gray-900"
            >
              Countries
            </NavLink>
            <NavLink
              to="/about"
              className="font-medium text-gray-600 hover:text-gray-900"
            >
              About
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
