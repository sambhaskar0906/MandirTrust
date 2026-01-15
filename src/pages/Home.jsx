import {
    Box,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

import heroImg from "../assets/hero.jpg";
import mandir1 from "../assets/mandir2.jpg";
import mandir2 from "../assets/mandir5.jpg";
import mandir3 from "../assets/mandir3.jpg";
import room1 from "../assets/room1.jfif";
import room2 from "../assets/room2.jpg";

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1
        }
    }
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5 }
    }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const pulseAnimation = {
    initial: { scale: 1 },
    animate: {
        scale: [1, 1.05, 1],
        transition: {
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
        }
    }
};

const floatAnimation = {
    initial: { y: 0 },
    animate: {
        y: [0, -10, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
        }
    }
};

// Animated Component Wrapper
const AnimatedSection = ({ children, variant = fadeInUp, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variant}
            transition={{ delay }}
        >
            {children}
        </motion.div>
    );
};

const Home = () => {
    return (
        <>
            {/* ================= HERO SECTION ================= */}
            <Box
                component={motion.div}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                sx={{
                    minHeight: { xs: "70vh", md: "90vh" },
                    background: `linear-gradient(rgba(74, 111, 165, 0.3), rgba(42, 74, 122, 0.3)), url(${heroImg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    color: "#fff",
                    px: 2,
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                {/* Floating elements */}
                <motion.div
                    style={{
                        position: "absolute",
                        top: "20%",
                        left: "10%",
                        width: 40,
                        height: 40,
                        backgroundColor: "rgba(244, 180, 0, 0.3)",
                        borderRadius: "50%"
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, 10, 0]
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                />
                <motion.div
                    style={{
                        position: "absolute",
                        bottom: "30%",
                        right: "15%",
                        width: 30,
                        height: 30,
                        backgroundColor: "rgba(74, 111, 165, 0.3)",
                        borderRadius: "50%"
                    }}
                    animate={{
                        y: [0, 15, 0],
                        x: [0, -10, 0]
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: 0.5
                    }}
                />

                <AnimatedSection variant={fadeInUp}>
                    <Box>
                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: "bold",
                                fontSize: { xs: "2rem", md: "3.5rem" },
                                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                                color: "white"
                            }}
                            component={motion.h3}
                            variants={floatAnimation}
                            initial="initial"
                            animate="animate"
                        >
                            Ekankutiya Mandir Trust
                        </Typography>
                        <Typography
                            sx={{
                                mt: 3,
                                maxWidth: 600,
                                mx: "auto",
                                fontSize: "1.1rem",
                                color: "rgba(255,255,255,0.9)"
                            }}
                            component={motion.p}
                            variants={fadeInUp}
                            initial="hidden"
                            animate="visible"
                            transition={{ delay: 0.3 }}
                        >
                            A sacred place for peace, devotion and spiritual stay.
                        </Typography>
                        <motion.div
                            variants={pulseAnimation}
                            initial="initial"
                            animate="animate"
                        >
                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{
                                    mt: 5,
                                    px: 6,
                                    py: 1.5,
                                    fontSize: "1.1rem",
                                    fontWeight: "bold",
                                    borderRadius: 2
                                }}
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Book Experience
                            </Button>
                        </motion.div>
                    </Box>
                </AnimatedSection>
            </Box>

            {/* ================= MANDIR HIGHLIGHT ================= */}
            <Box sx={{ py: 8, px: { xs: 2, md: 8 } }}>
                <AnimatedSection variant={fadeInUp}>
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        textAlign="center"
                        sx={{ mb: 1, color: "primary.main" }}
                    >
                        Mandir Premises
                    </Typography>
                    <Typography
                        textAlign="center"
                        color="text.secondary"
                        sx={{ mb: 4 }}
                    >
                        Experience divine beauty and serenity
                    </Typography>
                </AnimatedSection>

                <AnimatedSection variant={staggerContainer}>
                    <Grid container spacing={3} sx={{ mt: 1 }}>
                        {[mandir1, mandir2, mandir3].map((img, i) => (
                            <Grid size={{ xs: 12, md: 4 }} key={i}>
                                <motion.div
                                    variants={scaleIn}
                                    whileHover={{
                                        scale: 1.03,
                                        transition: { duration: 0.3 }
                                    }}
                                >
                                    <Card
                                        sx={{
                                            overflow: "hidden",
                                            borderRadius: 3,
                                            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                                        }}
                                    >
                                        <Box
                                            component={motion.img}
                                            src={img}
                                            sx={{
                                                width: "100%",
                                                height: 280,
                                                objectFit: "cover",
                                            }}
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.5 }}
                                        />
                                        <CardContent>
                                            <Typography fontWeight="bold" textAlign="center" color="primary.main">
                                                {i === 0 ? "Main Temple" : i === 1 ? "Prayer Hall" : "Garden Area"}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </AnimatedSection>
            </Box>

            {/* ================= TRUST MESSAGE ================= */}
            <Box
                sx={{
                    py: 8,
                    backgroundColor: "#F8F9FA",
                    textAlign: "center",
                    px: { xs: 2, md: 6 },
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                <motion.div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(45deg, transparent 65%, rgba(74, 111, 165, 0.05) 65%, rgba(244, 180, 0, 0.05) 75%, transparent 75%)",
                    }}
                    animate={{
                        x: [0, 100],
                        y: [0, 50]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear"
                    }}
                />

                <AnimatedSection variant={slideInLeft}>
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        sx={{ position: "relative", color: "primary.main" }}
                    >
                        Our Spiritual Mission
                    </Typography>
                </AnimatedSection>

                <AnimatedSection variant={slideInRight} delay={0.2}>
                    <Typography
                        sx={{
                            mt: 3,
                            maxWidth: 800,
                            mx: "auto",
                            fontSize: "1.1rem",
                            lineHeight: 1.8,
                            position: "relative",
                            color: "text.secondary"
                        }}
                    >
                        Ekankutiya Mandir Trust is devoted to spiritual growth, peace and
                        providing a calm environment for devotees and visitors.
                        We aim to preserve ancient traditions while creating a welcoming
                        space for all seeking spiritual solace.
                    </Typography>
                </AnimatedSection>

                <AnimatedSection variant={fadeInUp} delay={0.4}>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            variant="outlined"
                            color="primary"
                            sx={{
                                mt: 4,
                                px: 4,
                                py: 1.5,
                                borderWidth: 2,
                                borderRadius: 2,
                                "&:hover": { borderWidth: 2 }
                            }}
                        >
                            Learn More About Us
                        </Button>
                    </motion.div>
                </AnimatedSection>
            </Box>

            {/* ================= DARSHAN INFO ================= */}
            <Box
                sx={{
                    py: 8,
                    backgroundColor: "#FFF9F0",
                    textAlign: "center",
                    px: 2,
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                <motion.div
                    style={{
                        position: "absolute",
                        width: 200,
                        height: 200,
                        borderRadius: "50%",
                        border: "2px dashed rgba(74, 111, 165, 0.1)",
                        top: "50%",
                        left: "10%"
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />

                <motion.div
                    style={{
                        position: "absolute",
                        width: 150,
                        height: 150,
                        borderRadius: "50%",
                        border: "2px dashed rgba(244, 180, 0, 0.1)",
                        bottom: "20%",
                        right: "10%"
                    }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />

                <AnimatedSection variant={fadeInUp}>
                    <Typography variant="h4" fontWeight="bold" sx={{ position: "relative", color: "primary.main" }}>
                        Darshan Timings
                    </Typography>
                </AnimatedSection>

                <AnimatedSection variant={staggerContainer} delay={0.2}>
                    <Box sx={{ mt: 4, maxWidth: 900, mx: "auto", position: "relative" }}>
                        <Stack
                            direction={{ xs: "column", md: "row" }}
                            spacing={3}
                            justifyContent="center"
                            alignItems="stretch"
                        >
                            {/* Morning Darshan */}
                            <motion.div
                                variants={fadeInUp}
                                whileHover={{ scale: 1.05 }}
                                style={{ width: "100%" }}
                            >
                                <Card
                                    sx={{
                                        py: 3,
                                        px: 3,
                                        borderRadius: 3,
                                        backgroundColor: "white",
                                        boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
                                        width: "100%",
                                        borderTop: "4px solid",
                                        borderColor: "primary.main"
                                    }}
                                >
                                    <Typography variant="h5" color="primary.main" fontWeight="bold">
                                        Morning Darshan
                                    </Typography>
                                    <Typography variant="h6" sx={{ mt: 1, color: "text.primary" }}>
                                        6:00 AM – 12:00 PM
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                                        Aarti at 7:00 AM & 11:30 AM
                                    </Typography>
                                </Card>
                            </motion.div>

                            {/* Evening Darshan */}
                            <motion.div
                                variants={fadeInUp}
                                whileHover={{ scale: 1.05 }}
                                style={{ width: "100%" }}
                            >
                                <Card
                                    sx={{
                                        py: 3,
                                        px: 3,
                                        borderRadius: 3,
                                        backgroundColor: "white",
                                        boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
                                        width: "100%",
                                        borderTop: "4px solid",
                                        borderColor: "secondary.main"
                                    }}
                                >
                                    <Typography variant="h5" color="secondary.main" fontWeight="bold">
                                        Evening Darshan
                                    </Typography>
                                    <Typography variant="h6" sx={{ mt: 1, color: "text.primary" }}>
                                        4:00 PM – 9:00 PM
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                                        Aarti at 6:30 PM & 8:30 PM
                                    </Typography>
                                </Card>
                            </motion.div>
                        </Stack>
                    </Box>
                </AnimatedSection>

                <AnimatedSection variant={fadeInUp} delay={0.4}>
                    <Typography sx={{ mt: 4, fontStyle: "italic", position: "relative", color: "text.secondary" }}>
                        Special Puja arrangements available on request
                    </Typography>
                </AnimatedSection>
            </Box>

            {/* ================= FINAL CTA ================= */}
            <Box
                sx={{
                    py: 10,
                    background: "linear-gradient(135deg, #4A6FA5 0%, #2A4A7A 50%, #F4B400 100%)",
                    color: "#fff",
                    textAlign: "center",
                    px: 2,
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                {/* Animated background elements */}
                <motion.div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                    }}
                    animate={{
                        x: [0, 100, 0],
                        y: [0, 50, 0]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut"
                    }}
                />

                <AnimatedSection variant={fadeInUp}>
                    <Typography
                        variant="h3"
                        fontWeight="bold"
                        sx={{
                            textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                            position: "relative",
                            color: "white"
                        }}
                    >
                        Visit Ekankutiya Mandir Trust
                    </Typography>
                </AnimatedSection>

                <AnimatedSection variant={fadeInUp} delay={0.2}>
                    <Typography
                        sx={{
                            mt: 2,
                            fontSize: "1.2rem",
                            maxWidth: 600,
                            mx: "auto",
                            position: "relative",
                            color: "rgba(255,255,255,0.9)"
                        }}
                    >
                        Experience peace, devotion and spiritual bliss in our sacred space.
                    </Typography>
                </AnimatedSection>

                <AnimatedSection variant={scaleIn} delay={0.4}>
                    <motion.div
                        whileHover={{
                            scale: 1.1,
                            boxShadow: "0 15px 30px rgba(0,0,0,0.3)"
                        }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Button
                            variant="contained"
                            color="secondary"
                            sx={{
                                mt: 5,
                                px: 6,
                                py: 1.8,
                                fontSize: "1.1rem",
                                fontWeight: "bold",
                                borderRadius: 2
                            }}
                        >
                            Plan Your Visit
                        </Button>
                    </motion.div>
                </AnimatedSection>

                <AnimatedSection variant={fadeInUp} delay={0.6}>
                    <Typography sx={{ mt: 4, opacity: 0.9, position: "relative", color: "rgba(255,255,255,0.8)" }}>
                        Open all days • Free entry • Donations welcome
                    </Typography>
                </AnimatedSection>
            </Box>
        </>
    );
};

export default Home;