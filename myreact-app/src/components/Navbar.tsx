import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

import { Link, useNavigate } from "react-router-dom";

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Cars", path: "/cars" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const navigate = useNavigate();

  const [anchorElUser, setAnchorElUser] =
    React.useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  /* =============================
     CHECK IF USER IS LOGGED IN
  ============================= */

  const isLoggedIn = !!localStorage.getItem("token");

  /* =============================
     LOGOUT FUNCTION
  ============================= */

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  /* =============================
     NAVBAR SPACING
  ============================= */

  const logoSpacing = 6;
  const navSpacing = 4;
  const avatarSpacing = 16;
  const navbarPadding = 4;

  return (
    <AppBar
      position="absolute"
      elevation={0}
      sx={{
        backgroundColor: "transparent",
        boxShadow: "none",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            paddingY: navbarPadding,
          }}
        >
          {/* LOGO */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: "white",
              fontWeight: "bold",
              letterSpacing: 2,
              fontFamily: "Playfair Display, serif",
              mr: logoSpacing,
            }}
          >
            MR RENTAL
          </Typography>

          {/* NAVIGATION */}
          <Box
            sx={{
              display: "flex",
              gap: navSpacing,
              flexGrow: 1,
              justifyContent: "center",
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.name}
                component={Link}
                to={page.path}
                onClick={(e) => {
                  if (page.path.startsWith("#")) {
                    e.preventDefault();
                    const section = document.querySelector(page.path);
                    section?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                sx={{
                  color: "white",
                  textTransform: "none",
                  fontSize: "16px",
                  position: "relative",

                  "&::after": {
                    content: '""',
                    position: "absolute",
                    width: "0%",
                    height: "2px",
                    bottom: 0,
                    left: 0,
                    backgroundColor: "#FFC107",
                    transition: "width 0.3s ease",
                  },

                  "&:hover::after": {
                    width: "100%",
                  },
                }}
              >
                {page.name}
              </Button>
            ))}
          </Box>

          {/* AUTH SECTION */}
          <Box
            sx={{
              ml: avatarSpacing,
              display: "flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            {/* NOT LOGGED IN */}
            {!isLoggedIn ? (
              <>
                {/* LOGIN BUTTON */}
                <Button
                  component={Link}
                  to="/login?mode=login"
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontSize: "16px",
                  }}
                >
                  Log In
                </Button>

                {/* SIGN UP BUTTON */}
                <Button
                  component={Link}
                  to="/login?mode=signup"
                  variant="contained"
                  sx={{
                    backgroundColor: "#1E293B",
                    textTransform: "none",
                    borderRadius: "10px",
                    paddingX: 3,
                    "&:hover": {
                      backgroundColor: "#0F172A",
                    },
                  }}
                >
                  Sign Up →
                </Button>
              </>
            ) : (
              <>
                {/* BOOKINGS */}
                <Button
                  component={Link}
                  to="/bookings"
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontSize: "16px",
                  }}
                >
                  My Bookings
                </Button>

                {/* AVATAR */}
                <Tooltip title="Account">
                  <IconButton onClick={handleOpenUserMenu}>
                    <Avatar />
                  </IconButton>
                </Tooltip>

                {/* MENU */}
                <Menu
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem
                    component={Link}
                    to="/profile"
                    onClick={handleCloseUserMenu}
                  >
                    My Profile
                  </MenuItem>

                  <MenuItem
                    component={Link}
                    to="/bookings"
                    onClick={handleCloseUserMenu}
                  >
                    My Bookings
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      handleCloseUserMenu();
                      handleLogout();
                    }}
                  >
                    Logout
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;