import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Drawer,
    Box,
    Divider,
    Stack,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
    { label: "HOME", path: "/" },
    { label: "ABOUT", path: "/about" },
    { label: "EXPERIENCE", path: "/experience" },
    { label: "SOCIAL SERVICES", path: "/services" },
    { label: "CONTACT", path: "/contact" },
];

const Header = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    return (
        <>
            <AppBar position="sticky" elevation={0}>
                <Toolbar
                    sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        px: { xs: 2, md: 4 },
                    }}
                >
                    {/* LEFT - TRUST NAME */}
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: "bold",
                                letterSpacing: 1,
                                color: "white",
                            }}
                        >
                            Ekankutiya Mandir Trust
                        </Typography>

                        <Divider
                            sx={{
                                width: 90,
                                mt: 0.5,
                                borderColor: "secondary.main",
                                borderBottomWidth: 3,
                                display: { xs: "none", md: "block" },
                            }}
                        />
                    </Box>

                    {/* RIGHT - DESKTOP MENU */}
                    <Stack
                        direction="row"
                        spacing={3}
                        sx={{ display: { xs: "none", md: "flex" } }}
                    >
                        {navItems.map((item) => (
                            <Button
                                key={item.label}
                                component={Link}
                                to={item.path}
                                sx={{
                                    color:
                                        location.pathname === item.path
                                            ? "secondary.main"
                                            : "rgba(255,255,255,0.9)",
                                    fontWeight: 600,
                                    borderBottom:
                                        location.pathname === item.path
                                            ? "2px solid"
                                            : "none",
                                    borderColor: "secondary.main",
                                    borderRadius: 0,
                                    "&:hover": {
                                        color: "secondary.light",
                                    },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}
                    </Stack>

                    {/* MOBILE MENU ICON */}
                    <IconButton
                        color="inherit"
                        sx={{ display: { md: "none" } }}
                        onClick={() => setOpen(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* MOBILE DRAWER */}
            <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
                <Box sx={{ width: 260 }}>
                    <Box
                        sx={{
                            background: 'linear-gradient(135deg, #4A6FA5 0%, #2A4A7A 100%)',
                            color: "#fff",
                            textAlign: "center",
                            py: 3,
                            px: 2,
                        }}
                    >
                        <Typography fontWeight="bold" variant="h6">
                            Ekankutiya Mandir Trust
                        </Typography>
                    </Box>

                    {navItems.map((item) => (
                        <Button
                            key={item.label}
                            component={Link}
                            to={item.path}
                            fullWidth
                            onClick={() => setOpen(false)}
                            sx={{
                                justifyContent: "flex-start",
                                px: 3,
                                py: 2,
                                fontWeight: 600,
                                color:
                                    location.pathname === item.path
                                        ? "secondary.main"
                                        : "text.primary",
                                borderLeft: location.pathname === item.path
                                    ? "4px solid"
                                    : "none",
                                borderColor: "secondary.main",
                                backgroundColor: location.pathname === item.path
                                    ? "rgba(244, 180, 0, 0.05)"
                                    : "transparent",
                            }}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Box>
            </Drawer>
        </>
    );
};

export default Header;