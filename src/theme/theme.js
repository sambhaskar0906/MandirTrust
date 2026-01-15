import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#4A6FA5", // Attractive blue
            light: "#6B8DC3",
            dark: "#2A4A7A",
            contrastText: "#FFFFFF",
        },
        secondary: {
            main: "#F4B400", // Gold
            light: "#FFD54F",
            dark: "#C68400",
            contrastText: "#2C3E50",
        },
        background: {
            default: "#F8F9FA",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#2C3E50",
            secondary: "#5D6D7E",
        },
        success: {
            main: "#3A7D34", // Green
        },
        warning: {
            main: "#FF9800",
        },
        info: {
            main: "#2196F3",
        },
        error: {
            main: "#D32F2F",
        },
    },
    typography: {
        fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
        h1: {
            fontWeight: 700,
            fontSize: "3.5rem",
            lineHeight: 1.2,
        },
        h2: {
            fontWeight: 700,
            fontSize: "2.75rem",
            lineHeight: 1.3,
        },
        h3: {
            fontWeight: 600,
            fontSize: "2.25rem",
        },
        h4: {
            fontWeight: 600,
            fontSize: "1.75rem",
        },
        h5: {
            fontWeight: 600,
            fontSize: "1.5rem",
        },
        h6: {
            fontWeight: 600,
            fontSize: "1.25rem",
        },
        body1: {
            fontSize: "1rem",
            lineHeight: 1.6,
        },
        body2: {
            fontSize: "0.875rem",
            lineHeight: 1.6,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 600,
                    borderRadius: 8,
                    padding: '10px 24px',
                },
                containedPrimary: {
                    background: 'linear-gradient(135deg, #4A6FA5 0%, #6B8DC3 100%)',
                    boxShadow: '0 4px 12px rgba(74, 111, 165, 0.3)',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #2A4A7A 0%, #4A6FA5 100%)',
                        boxShadow: '0 6px 16px rgba(74, 111, 165, 0.4)',
                    },
                },
                containedSecondary: {
                    background: 'linear-gradient(135deg, #F4B400 0%, #FFD54F 100%)',
                    boxShadow: '0 4px 12px rgba(244, 180, 0, 0.3)',
                    color: '#2C3E50',
                    '&:hover': {
                        background: 'linear-gradient(135deg, #C68400 0%, #F4B400 100%)',
                        boxShadow: '0 6px 16px rgba(244, 180, 0, 0.4)',
                    },
                },
                outlinedPrimary: {
                    borderColor: '#4A6FA5',
                    color: '#4A6FA5',
                    '&:hover': {
                        backgroundColor: 'rgba(74, 111, 165, 0.04)',
                        borderColor: '#2A4A7A',
                    },
                },
                outlinedSecondary: {
                    borderColor: '#F4B400',
                    color: '#F4B400',
                    '&:hover': {
                        backgroundColor: 'rgba(244, 180, 0, 0.04)',
                        borderColor: '#C68400',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
                    },
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    background: 'linear-gradient(135deg, #4A6FA5 0%, #2A4A7A 100%)',
                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                },
            },
        },
    },
});

export default theme;