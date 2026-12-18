
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import type { MouseEvent } from "react";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import { selectButton } from "../styles/sectionStyles";

function Header() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const open = Boolean(anchorEl);

  const handleOpenMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const menuItems = [
    { label: "INICIO", id: "home" },
    { label: "SOBRE MI", id: "about" },
    { label: "PROYECTOS", id: "projects" },
    { label: "CONTACTO", id: "contact" },
  ];

  const handleNavigation = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  handleCloseMenu();
};
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "rgba(10,10,10,0.75)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Toolbar
        sx={{
          width: "100%",
          maxWidth: 1400,
          minHeight: 70,
          px: { xs: 2, md: 6 },
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Menú escritorio */}
        <Box
           sx={{
            display: { xs: "none", md: "flex" },
            gap: 1,
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          {menuItems.map((item) => (
          <Button
            key={item.id}
            color="inherit"
            sx={selectButton}
            onClick={() => handleNavigation(item.id)}
          >
            {item.label}
          </Button>
        ))}
        </Box>

        {/* Menú hamburguesa - móvil y tablet */}
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            ml: "auto",
          }}
        >
          <IconButton
            color="inherit"
            onClick={handleOpenMenu}
            aria-label="Abrir menú"
            aria-controls={open ? "mobile-menu" : undefined}
            aria-expanded={open ? "true" : undefined}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </IconButton>

          <Menu
            id="mobile-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleCloseMenu}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  minWidth: 180,
                  backgroundColor: "rgba(10,10,10,0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "white",
                },
              },
            }}
          >
            {menuItems.map((item) => (
            <MenuItem
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              sx={{
                fontSize: 13,
                letterSpacing: 1,
                "&:hover": {
                  backgroundColor: "rgba(56,189,248,0.12)",
                  color: "#38BDF8",
                },
              }}
            >
              {item.label}
            </MenuItem>
          ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
