import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Drawer,
    Box,
    Stack,
    Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";


const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Experiences", path: "/experiences" },
    { label: "Gallery", path: "/gallery" },
    { label: "Contact", path: "/contact" },
];


/* ===== Animations ===== */
const headerAnim = {
    hidden: { y: -40, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const itemAnim = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: 0.3 + i * 0.1 },
    }),
};

const fairyAnim = {
    hidden: { y: -20, opacity: 0, scale: 0.6 },
    visible: {
        y: -34,
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 200,
            damping: 12,
        },
    },
};


const Header = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    return (
        <>
            {/* ===== APP BAR ===== */}
            <AppBar
                component={motion.div}
                variants={headerAnim}
                initial="hidden"
                animate="visible"
                position="sticky"
                elevation={0}
                color="transparent"
                sx={{
                    background:
                        "linear-gradient(135deg, rgba(26,50,99,0.9), rgba(46,76,140,0.9))",
                    backdropFilter: "blur(14px)",
                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                }}
            >
                <Toolbar
                    sx={{
                        px: { xs: 2, md: 6 },
                        height: { xs: 64, md: 70 },
                        display: "flex",
                        justifyContent: "space-between",
                    }}
                >
                    {/* ===== BRAND ===== */}
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 600,
                                letterSpacing: 1,
                                color: "#fff",
                                lineHeight: 1.2,
                            }}
                        >
                            Pari Lok Hills
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                color: "secondary.light",
                                letterSpacing: 1,
                            }}
                        >
                            Nature • Peace • Stay
                        </Typography>
                    </Box>

                    {/* ===== DESKTOP NAV ===== */}
                    <Stack
                        direction="row"
                        spacing={4}
                        sx={{ display: { xs: "none", md: "flex" } }}
                    >
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;

                            return (
                                <Box
                                    key={item.label}
                                    sx={{ position: "relative", textAlign: "center" }}
                                >
                                    {/* ===== PARI / FAIRY ===== */}
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div
                                                initial={{ y: -20, opacity: 0, scale: 0.6 }}
                                                animate={{
                                                    y: [-34, -38, -34],
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
                                                exit={{ opacity: 0, scale: 0.5 }}
                                                transition={{
                                                    duration: 2,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                }}
                                                style={{
                                                    position: "absolute",
                                                    top: -10,
                                                    left: "50%",
                                                    transform: "translateX(-50%)",
                                                    pointerEvents: "none",
                                                }}
                                            >
                                                <AutoAwesomeIcon
                                                    sx={{
                                                        color: "secondary.main",
                                                        fontSize: 22,
                                                        filter: "drop-shadow(0 0 6px rgba(244,180,0,0.6))",
                                                    }}
                                                />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>


                                    {/* ===== NAV BUTTON ===== */}
                                    <Button
                                        component={Link}
                                        to={item.path}
                                        sx={{
                                            color: isActive ? "secondary.main" : "#fff",
                                            fontWeight: isActive ? 600 : 500,
                                            px: 1,
                                            "&:hover": {
                                                color: "secondary.light",
                                                backgroundColor: "transparent",
                                            },
                                        }}
                                    >
                                        {item.label}
                                    </Button>
                                </Box>
                            );
                        })}
                    </Stack>


                    {/* ===== MOBILE ICON ===== */}
                    <IconButton
                        sx={{ color: "#fff", display: { md: "none" } }}
                        onClick={() => setOpen(true)}
                    >
                        <MenuIcon fontSize="large" />
                    </IconButton>
                </Toolbar>
            </AppBar>

            {/* ===== MOBILE DRAWER ===== */}
            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: {
                        width: 280,
                        background:
                            "linear-gradient(180deg, #1A3263, #2E4C8C)",
                        color: "#fff",
                    },
                }}
            >
                {/* Drawer Header */}
                <Box sx={{ px: 2, py: 2, display: "flex", justifyContent: "space-between" }}>
                    <Typography fontWeight={600}>Menu</Typography>
                    <IconButton sx={{ color: "#fff" }} onClick={() => setOpen(false)}>
                        <CloseIcon />
                    </IconButton>
                </Box>

                <Divider sx={{ borderColor: "rgba(255,255,255,0.15)" }} />

                {/* Drawer Links */}
                <Stack spacing={1} sx={{ mt: 2 }}>
                    {navItems.map((item, i) => (
                        <Button
                            key={item.label}
                            component={motion.div}
                            initial={{ x: 40, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}

                            to={item.path}
                            onClick={() => setOpen(false)}
                            sx={{
                                justifyContent: "flex-start",
                                px: 3,
                                py: 1.5,
                                fontWeight: 500,
                                color:
                                    location.pathname === item.path
                                        ? "secondary.main"
                                        : "#fff",
                                "&:hover": {
                                    backgroundColor: "rgba(255,255,255,0.08)",
                                },
                            }}
                        >
                            {item.label}
                        </Button>
                    ))}
                </Stack>
            </Drawer>
        </>
    );
};

export default Header;
