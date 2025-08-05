import React, { useState, useEffect, useRef } from "react";
import "./Header.css";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/logo2.png";
import ThemeSwitcher from "../ThemeSwitcher/ThemeSwitcher";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const navRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setOpenDropdown(null);
  };

  const handleDropdownToggle = (dropdown) => {
    if (window.innerWidth <= 768) {
      setOpenDropdown(openDropdown === dropdown ? null : dropdown);
    }
  };

  const handleDesktopDropdownToggle = (dropdown) => {
    if (window.innerWidth > 768) {
      setOpenDropdown(dropdown);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const isActive = (path) => {
    return location.pathname === path ? "nav__item active" : "nav__item";
  };

  const handleDropdownPosition = (e) => {
    const dropdown = e.currentTarget.querySelector(".dropdown-menu");
    if (dropdown) {
      dropdown.classList.remove("dropdown-menu-right");
      const rect = dropdown.getBoundingClientRect();
      const isOffScreen = rect.right > window.innerWidth;
      if (isOffScreen) {
        dropdown.classList.add("dropdown-menu-right");
      }
    }
  };

  const handleSubmenuPosition = (e) => {
    const submenu = e.currentTarget.querySelector(".submenu");
    if (submenu) {
      submenu.classList.remove("submenu-left"); // Reset first
      const rect = submenu.getBoundingClientRect();
      const isOffScreen = rect.right > window.innerWidth;
      if (isOffScreen) {
        submenu.classList.add("submenu-left");
      }
    }
  };

  const services = [
    { name: "Bathroom Remodeling Services", path: "/service-bathroom" },
    { name: "Concrete Services", path: "/service-concrete" },
    { name: "Insulation", path: "/service-insulation" },
    { name: "Gutters", path: "/service-gutters" },
    { name: "Siding", path: "/service-siding" },
    {
      name: "Basement Finish",
      path: "/service-basement",
      submenu: [
        { name: "Basement Bedroom Design & Construction" },
        { name: "Basement Home Theater Design & Installation" },
        { name: "Basement Family Room Design & Remodeling" },
        { name: "Basement Game Room Design & Build" },
        { name: "Basement Golf Simulator Rooms" },
        { name: "Basement Bar Design & Installation" },
        { name: "Basement Built-Ins Design & Installation" },
        { name: "Basement Home Gym Design & Build" },
        { name: "Basement Man Cave Design & Build" },
        { name: "Basement Kids' Play Area Design & Build" },
        { name: "Basement Home Office Design & Build" },
        { name: "Basement Kitchen Design & Installation" },
      ],
    },
    {
      name: "Deck",
      path: "/service-decks",
      submenu: [
        { name: "Deck Refinishing & Maintenance" },
        { name: "Deck Repairs & Restoration" },
        { name: "Deck Installation (Wood & Composite)" },
        { name: "Custom Deck Design & Planning" },
      ],
    },
    {
      name: "Roofing",
      path: "/service-roof",
      submenu: [
        { name: "New Roof Installation Services" },
        { name: "Roof Repairs" },
        { name: "Full Roof Replacement Services" },
        { name: "Roof Inspections & Maintenance" },
        { name: "Residential Roofing Services" },
        { name: "Commercial Roofing Services" },
      ],
    },
    {
      name: "Windows & Doors",
      path: "/service-windows",
      submenu: [
        {
          name: "Windows",
          submenu: [
            { name: "Double-Hung Windows" },
            { name: "Single-Hung Window" },
            { name: "Sliding Window" },
            { name: "Casement & Awning Window" },
            { name: "Picture Window" },
            { name: "Architectural Window" },
            { name: "Basement Hopper Window" },
            { name: "Bay & Bow Window" },
            { name: "Garden Window" },
          ],
        },
        {
          name: "Impact Windows",
          submenu: [
            { name: "Double-Hung Impact Windows" },
            { name: "Single-Hung Impact Window" },
            { name: "Sliding Impact Window" },
            { name: "Casement & Awning Impact Window" },
            { name: "Impact Picture Window" },
          ],
        },
        {
          name: "Doors",
          submenu: [
            {
              name: "Entry Doors",
              submenu: [
                { name: "Woodgrain Door" },
                { name: "Smooth Door" },
                { name: "Modern Door" },
              ],
            },
            {
              name: "Patio Door",
              submenu: [
                { name: "Sliding Patio Door" },
                { name: "Hinged Patio Door" },
                { name: "Modern Door" },
              ],
            },
            {
              name: "Storm Door",
              submenu: [
                { name: "Full-View Storm Door" },
                { name: "Retractable Screen Storm Door" },
                { name: "Security Door" },
                { name: "Ventilating Door" },
                { name: "Traditional Storm Door" },
              ],
            },
            {
              name: "Impact Door",
              submenu: [
                { name: "Impact Entry Door" },
                { name: "Impact Patio Door" },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "Kitchen Remodeling Services",
      path: "/service-kitchen",
      submenu: [
        { name: "Kitchen Remodeling & Repair" },
        { name: "Kitchen Countertop Installation & Repair" },
        { name: "Kitchen Cabinette Installation & Repair" },
        { name: "Kitchen Backsplash Installation & Repair" },
        { name: "Custom Kitchen Installations" },
      ],
    },
  ];

  const renderSubmenu = (items, parentPath) => (
    <ul className="submenu">
      {items.map((item, index) => (
        <li
          key={index}
          className={item.submenu ? "has-submenu" : ""}
          onMouseEnter={handleSubmenuPosition}
          onClick={(e) => {
            e.stopPropagation();
            if (item.submenu) {
              e.currentTarget.classList.toggle("open");
            } else {
              closeMenu();
            }
          }}
        >
          <Link
            to={`${parentPath}/${item.name.toLowerCase().replace(/ /g, "-")}`}
          >
            {item.name}
          </Link>
          {item.submenu &&
            renderSubmenu(
              item.submenu,
              `${parentPath}/${item.name.toLowerCase().replace(/ /g, "-")}`
            )}
        </li>
      ))}
    </ul>
  );

  return (
    <header className="header">
      <div className="header__logo">
        <Link to="/" onClick={closeMenu}>
          <img src={logo} alt="Logo" className="logohead" />
        </Link>
      </div>
      <nav className="header__nav" ref={navRef}>
        <ul className={`nav__list ${isMenuOpen ? "open" : ""}`}>
          <Link to="/" onClick={closeMenu}>
            <li className={isActive("/")}>Home</li>
          </Link>
          <Link to="/about" onClick={closeMenu}>
            <li className={isActive("/about")}>About</li>
          </Link>
          <div
            className={`nav__item-dropdown-container ${
              openDropdown === "services" ? "open" : ""
            }`}
            onMouseEnter={(e) => {
              handleDesktopDropdownToggle("services");
              handleDropdownPosition(e);
            }}
            onMouseLeave={() => handleDesktopDropdownToggle(null)}
          >
            <div
              className="nav__item-services"
              onClick={() => handleDropdownToggle("services")}
            >
              <Link
                to="/services"
                onClick={(e) => {
                  if (window.innerWidth <= 768) {
                    e.preventDefault();
                  } else {
                    closeMenu();
                  }
                }}
              >
                <li className={isActive("/services")}>Services</li>
              </Link>
            </div>
            <ul className="dropdown-menu">
              {services.map((service, index) => (
                <li
                  key={index}
                  className={service.submenu ? "has-submenu" : ""}
                  onMouseEnter={handleSubmenuPosition}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (service.submenu) {
                      e.currentTarget.classList.toggle("open");
                    } else {
                      closeMenu();
                    }
                  }}
                >
                  <Link to={service.path}>{service.name}</Link>
                  {service.submenu &&
                    renderSubmenu(
                      service.submenu,
                      `/services/${service.name
                        .toLowerCase()
                        .replace(/ /g, "-")}`
                    )}
                </li>
              ))}
            </ul>
          </div>
          <Link to="/contact" onClick={closeMenu}>
            <li className={isActive("/contact")}>Contact</li>
          </Link>
        </ul>
      </nav>
      <div className="header__actions">
        <ThemeSwitcher />
        <div className="hamburger" onClick={toggleMenu}>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
