import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#1A3263",
            light: "#2E4C8C",
            dark: "#0F1F3D",
            contrastText: "#FFFFFF",
        },
        secondary: {
            main: "#F4B400",
            light: "#FFD54F",
            dark: "#C68400",
            contrastText: "#1A1A1A",
        },
        success: {
            main: "#6CA651",
        },
        background: {
            default: "#F5F7FA",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#243447",
            secondary: "#6B7C93",
        },
    },

    typography: {
        fontFamily: "'Poppins', 'Inter', 'Roboto', sans-serif",

        h1: {
            fontSize: "2.4rem",   // earlier 3.5
            fontWeight: 600,
            lineHeight: 1.3,
        },
        h2: {
            fontSize: "2rem",
            fontWeight: 600,
        },
        h3: {
            fontSize: "1.6rem",
            fontWeight: 600,
        },
        h4: {
            fontSize: "1.4rem",
            fontWeight: 500,
        },
        h5: {
            fontSize: "1.2rem",
            fontWeight: 500,
        },
        h6: {
            fontSize: "1.05rem",
            fontWeight: 500,
        },

        body1: {
            fontSize: "0.95rem",
            lineHeight: 1.7,
        },
        body2: {
            fontSize: "0.85rem",
            lineHeight: 1.6,
        },

        button: {
            fontSize: "0.9rem",
            fontWeight: 500,
            textTransform: "none",
        },

        caption: {
            fontSize: "0.75rem",
        },
    },


    shape: {
        borderRadius: 14,
    },

    components: {
        /* ===== APP BAR ===== */
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background:
                        "linear-gradient(135deg, #1A3263 0%, #2E4C8C 100%)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 8px 30px rgba(26,50,99,0.35)",
                },
            },
        },

        /* ===== BUTTON ===== */
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: "10px 24px",
                },
                containedPrimary: {
                    background:
                        "linear-gradient(135deg, #1A3263 0%, #2E4C8C 100%)",
                    boxShadow: "0 6px 18px rgba(26,50,99,0.35)",
                    "&:hover": {
                        background:
                            "linear-gradient(135deg, #0F1F3D 0%, #1A3263 100%)",
                    },
                },
                containedSecondary: {
                    background:
                        "linear-gradient(135deg, #F4B400 0%, #FFD54F 100%)",
                    boxShadow: "0 6px 18px rgba(244,180,0,0.35)",
                    color: "#1A1A1A",
                },
            },
        },

        /* ===== CARD ===== */
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 18,
                    boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
                    transition: "0.3s",
                    "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                    },
                },
            },
        },

        /* ===== DRAWER ===== */
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    borderRadius: "20px 0 0 20px",
                },
            },
        },
    },
});

export default theme;
