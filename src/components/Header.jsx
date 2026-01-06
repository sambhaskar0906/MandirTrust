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
    { label: "SERVICES", path: "/services" },
    { label: "ACCOMMODATION", path: "/accommodation" },
    { label: "CONTACT", path: "/contact" },
];

const Header = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    return (
        <>
            <AppBar position="sticky" elevation={0}>
                {/* TOP BAR */}
                <Toolbar
                    sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    {/* LEFT - TRUST NAME */}
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: "bold",
                                letterSpacing: 1,
                            }}
                        >
                            Ekankutiya Mandir Trust
                        </Typography>

                        {/* Divider only on desktop */}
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
                                            : "#fff",
                                    fontWeight: 600,
                                    borderBottom:
                                        location.pathname === item.path
                                            ? "2px solid"
                                            : "none",
                                    borderColor: "secondary.main",
                                    borderRadius: 0,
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
                            backgroundColor: "primary.main",
                            color: "#fff",
                            textAlign: "center",
                            py: 2,
                        }}
                    >
                        <Typography fontWeight="bold">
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
                                py: 1.5,
                                fontWeight: 600,
                                color:
                                    location.pathname === item.path
                                        ? "secondary.main"
                                        : "text.primary",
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
