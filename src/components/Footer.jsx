import { Box, Typography, Container, Grid, IconButton, Link as MuiLink } from "@mui/material";
import { Facebook, Instagram, YouTube, Phone, Email, LocationOn } from "@mui/icons-material";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <Box
            sx={{
                backgroundColor: "#2A4A7A",
                color: "#fff",
                py: 6,
                mt: 'auto',
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={4}>
                    {/* About Section */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: "#F4B400" }}>
                            Ekankutiya Mandir Trust
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 2, color: "rgba(255,255,255,0.8)" }}>
                            A sacred place for peace, devotion and spiritual growth.
                            Serving the community with divine grace since 1985.
                        </Typography>
                        <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                            <IconButton
                                sx={{
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                    color: "white",
                                    "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" }
                                }}
                            >
                                <Facebook />
                            </IconButton>
                            <IconButton
                                sx={{
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                    color: "white",
                                    "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" }
                                }}
                            >
                                <Instagram />
                            </IconButton>
                            <IconButton
                                sx={{
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                    color: "white",
                                    "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" }
                                }}
                            >
                                <YouTube />
                            </IconButton>
                        </Box>
                    </Grid>

                    {/* Quick Links */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: "#F4B400" }}>
                            Quick Links
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            <MuiLink href="/" color="inherit" sx={{ textDecoration: "none", "&:hover": { color: "#F4B400" } }}>
                                Home
                            </MuiLink>
                            <MuiLink href="/about" color="inherit" sx={{ textDecoration: "none", "&:hover": { color: "#F4B400" } }}>
                                About Us
                            </MuiLink>
                            <MuiLink href="/experience" color="inherit" sx={{ textDecoration: "none", "&:hover": { color: "#F4B400" } }}>
                                Experience
                            </MuiLink>
                            <MuiLink href="/services" color="inherit" sx={{ textDecoration: "none", "&:hover": { color: "#F4B400" } }}>
                                Social Services
                            </MuiLink>
                            <MuiLink href="/contact" color="inherit" sx={{ textDecoration: "none", "&:hover": { color: "#F4B400" } }}>
                                Contact
                            </MuiLink>
                        </Box>
                    </Grid>

                    {/* Contact Info */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: "#F4B400" }}>
                            Contact Us
                        </Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <LocationOn sx={{ color: "#F4B400" }} />
                                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>
                                    Ekankutiya Road, Rishikesh
                                </Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Phone sx={{ color: "#F4B400" }} />
                                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>
                                    +91 0000000000
                                </Typography>
                            </Box>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Email sx={{ color: "#F4B400" }} />
                                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)" }}>
                                    info@ekankutiyamandir.org
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                <Box
                    sx={{
                        mt: 4,
                        pt: 3,
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        textAlign: "center"
                    }}
                >
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}>
                        © {currentYear} Ekankutiya Mandir Trust. All rights reserved.
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", mb: 1 }}>
                        सेवा • श्रद्धा • शांति
                    </Typography>

                    {/* Designed By */}
                    <Typography
                        variant="body2"
                        sx={{
                            mt: 1,
                            color: "rgba(255,255,255,0.6)",
                        }}
                    >
                        Designed by{" "}
                        <Box component="span" sx={{ color: "#F4B400", fontWeight: 600 }}>
                            Abhishek Technology
                        </Box>
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;