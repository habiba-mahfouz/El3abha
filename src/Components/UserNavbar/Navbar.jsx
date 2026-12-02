import Small from "./SmallNav.jsx";
import Large from "./LargeNav.jsx";
import useNavLogic from "./NavLogic.jsx";

const pages = [
  { to: "/", label: "Home" },
  { to: "/stadiums", label: "Stadiums" },
  { to: "/bookinghistory", label: "Bookings" },
  { to: "/favorites", label: "Favorites" },
  { to: "/contact_us", label: "Contact us" },
];

export default function Navbar() {
  const nav = useNavLogic();

  return (
    <>
      <div className="hidden lg:contents">
        <Large
          pages={pages}
          user={nav.user}
          menuOpen={nav.menuOpen}
          menuRef={nav.menuRef}
          onToggleMenu={nav.toggleMenu}
          onCloseAll={nav.closeAllMenus}
          onGoTo={nav.goTo}
          onSignOut={nav.handleSignOut}
        />
      </div>

      <div className="contents lg:hidden">
        <Small
          pages={pages}
          user={nav.user}
          headerRef={nav.headerRef}
          mobileOpen={nav.mobileOpen}
          onToggleMobile={nav.toggleMobile}
          onCloseMobile={nav.closeMobile}
          onCloseAll={nav.closeAllMenus}
          onGoTo={nav.goTo}
          onSignOut={nav.handleSignOut}
        />
      </div>
    </>
  );
}
