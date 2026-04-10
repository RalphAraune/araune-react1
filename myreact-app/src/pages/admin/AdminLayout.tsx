import { Outlet, useNavigate } from "react-router-dom";
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography
} from "@mui/material";

export default function AdminLayout() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate("/");
    window.location.reload();
  };

  return (
    <Box display="flex" sx={{ background: "#0A0A0A", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          "& .MuiDrawer-paper": {
            width: 230,
            background: "#000",
            color: "#fff",
            borderRight: "1px solid #222"
          }
        }}
      >

        <Box>

          {/* Logo */}
          <Typography
            variant="h6"
            sx={{
              p: 3,
              fontWeight: 700,
              letterSpacing: 2
            }}
          >
            MR RENTAL
          </Typography>

          <List>

            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/admin")}
                sx={{
                  "&:hover": { background: "#111" }
                }}
              >
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/admin/cars")}
                sx={{
                  "&:hover": { background: "#111" }
                }}
              >
                <ListItemText primary="Cars" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/admin/bookings")}
                sx={{
                  "&:hover": { background: "#111" }
                }}
              >
                <ListItemText primary="Bookings" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/admin/users")}
                sx={{
                  "&:hover": { background: "#111" }
                }}
              >
                <ListItemText primary="Users" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                onClick={() => navigate("/admin/settings")}
                sx={{
                  "&:hover": { background: "#111" }
                }}
              >
                <ListItemText primary="Settings" />
              </ListItemButton>
            </ListItem>

            {/* LOGOUT BUTTON */}
            <ListItem disablePadding sx={{ mt: 2 }}>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  background: "#FFC107",
                  color: "#000",
                  fontWeight: 600,
                  mx: 2,
                  borderRadius: "8px",
                  "&:hover": {
                    background: "#ffd54f"
                  }
                }}
              >
                <ListItemText
                  primary="Logout"
                  primaryTypographyProps={{
                    textAlign: "center",
                    fontWeight: 600
                  }}
                />
              </ListItemButton>
            </ListItem>

          </List>

        </Box>

      </Drawer>

      {/* PAGE CONTENT */}
      <Box
        flex={1}
        p={4}
        ml="230px"
        sx={{
          color: "#fff",
          background: "#0A0A0A"
        }}
      >
        <Outlet />
      </Box>

    </Box>
  );
}