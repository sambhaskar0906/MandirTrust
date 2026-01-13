import { Box, Typography } from "@mui/material";

const Footer = () => {
    return (
        <Box
            sx={{
                backgroundColor: "#3b0000",
                color: "#fff",
                textAlign: "center",
                py: 3,
                mt: 4,
                borderTop: "1px solid rgba(255,255,255,0.2)",
            }}
        >
            <Typography fontWeight={500}>
                © {new Date().getFullYear()} Ekankutiya Mandir Trust
            </Typography>

            <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 500 }}>
                सेवा • श्रद्धा • शांति
            </Typography>

            {/* Designed By */}
            <Typography
                variant="body2"
                sx={{
                    mt: 1,
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                }}
            >
                Designed by{" "}
                <Box component="span" sx={{ color: "#FFD700", fontWeight: 700 }}>
                    Abhishek Technology
                </Box>
            </Typography>
        </Box>
    );
};

export default Footer;
