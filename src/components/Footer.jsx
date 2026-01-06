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
            }}
        >
            <Typography>
                © {new Date().getFullYear()} Ekankutiya Mandir Trust
            </Typography>
            <Typography variant="body2">
                सेवा • श्रद्धा • शांति
            </Typography>
        </Box>
    );
};

export default Footer;
