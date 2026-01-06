import React from "react";
import {
    Box,
    Typography,
    Container,
    Grid,
    Card,
    CardContent,
    Button,
    Avatar,
    Stack,
    Divider,
    Chip,
    IconButton
} from "@mui/material";
import {
    motion,
    useInView,
    useAnimation,
    AnimatePresence
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import mandir3 from "../assets/mandir3.jpg";
import {
    TempleBuddhist as TempleIcon,
    Groups as GroupsIcon,
    History as HistoryIcon,
    Spa as PeaceIcon,
    LocationOn as LocationIcon,
    VolunteerActivism as VolunteerIcon,
    ArrowForward as ArrowForwardIcon,
    Phone as PhoneIcon,
    Email as EmailIcon,
    Schedule as ScheduleIcon,
    Celebration as CelebrationIcon,
    ArrowDownward as ArrowDownwardIcon,
    WavingHand as WavingHandIcon,
    Favorite as HeartIcon,
    Diversity3 as CommunityIcon
} from "@mui/icons-material";

// Animation Variants
const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1] // Custom easing for smoothness
        }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
            delayChildren: 0.1
        }
    }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -80 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const slideInRight = {
    hidden: { opacity: 0, x: 80 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.7,
            ease: "backOut"
        }
    }
};

const floatAnimation = {
    initial: { y: 0 },
    animate: {
        y: [-10, 10, -10],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

const AnimatedSection = ({ children, variant = fadeInUp, delay = 0, threshold = 0.2 }) => {
    const ref = useRef(null);
    const controls = useAnimation();
    const isInView = useInView(ref, { once: true, amount: threshold });

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [controls, isInView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={variant}
            transition={{ delay }}
            style={{ width: '100%' }}
        >
            {children}
        </motion.div>
    );
};

const About = () => {
    const [heroLoaded, setHeroLoaded] = useState(false);

    const teamMembers = [
        {
            name: "Pandit Ramesh Sharma",
            role: "Head Priest",
            experience: "25+ Years",
            speciality: "Vedic Rituals & Pujas"
        },
        {
            name: "Shrimati Meena Devi",
            role: "Trust Chairperson",
            experience: "18+ Years",
            speciality: "Spiritual Counseling"
        },
        {
            name: "Shri Rajesh Verma",
            role: "Trust Secretary",
            experience: "15+ Years",
            speciality: "Community Outreach"
        },
        {
            name: "Pandit Arun Kumar",
            role: "Head of Rituals",
            experience: "20+ Years",
            speciality: "Yagnas & Havans"
        },
    ];

    const values = [
        {
            icon: <PeaceIcon sx={{ fontSize: 40 }} />,
            title: "Spiritual Peace",
            desc: "A sanctuary for inner peace and meditation",
            color: "#7B1E1E"
        },
        {
            icon: <VolunteerIcon sx={{ fontSize: 40 }} />,
            title: "Selfless Service",
            desc: "Dedicated to seva and community welfare",
            color: "#9D2C2C"
        },
        {
            icon: <CommunityIcon sx={{ fontSize: 40 }} />,
            title: "Unity",
            desc: "Bringing people together in devotion",
            color: "#C44536"
        },
    ];

    const milestones = [
        { year: "1985", event: "Foundation Laid", desc: "Started with a small shrine" },
        { year: "1995", event: "Trust Registered", desc: "Official establishment" },
        { year: "2005", event: "New Temple Built", desc: "Expanded premises" },
        { year: "2015", event: "30th Anniversary", desc: "Major renovations completed" },
        { year: "2023", event: "Digital Initiative", desc: "Online darshan started" },
    ];

    return (
        <Box sx={{ overflow: "hidden" }}>
            {/* ================= ENHANCED HERO SECTION ================= */}
            <Box
                sx={{
                    minHeight: "100vh",
                    background: `
                        linear-gradient(
                            135deg, 
                            rgba(123, 30, 30, 0.95) 0%, 
                            rgba(155, 50, 30, 0.85) 50%, 
                            rgba(244, 180, 0, 0.7) 100%
                        ),
                        url('https://images.unsplash.com/photo-1580137189272-c9379f8864fd?q=80&w=2070&auto=format&fit=crop')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    color: "#fff",
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                {/* Animated Background Elements */}
                <motion.div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.15) 0%, transparent 50%)",
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                />

                {/* Floating Temple Silhouette */}
                <motion.div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        fontSize: "300px",
                        opacity: 0.05,
                        color: "white"
                    }}
                    animate={{
                        y: [-20, 20, -20],
                        rotate: [0, 5, 0]
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                >
                    <TempleIcon fontSize="inherit" />
                </motion.div>

                {/* Decorative Particles */}
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: "absolute",
                            width: Math.random() * 10 + 5,
                            height: Math.random() * 10 + 5,
                            backgroundColor: i % 3 === 0 ? "#F4B400" : "#FFFFFF",
                            borderRadius: "50%",
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            opacity: 0.6
                        }}
                        animate={{
                            y: [0, -100, 0],
                            x: [0, (Math.random() - 0.5) * 50, 0],
                            opacity: [0.3, 0.8, 0.3]
                        }}
                        transition={{
                            duration: Math.random() * 5 + 3,
                            repeat: Infinity,
                            delay: i * 0.2
                        }}
                    />
                ))}

                <Container maxWidth="lg">
                    <Box sx={{ position: "relative", zIndex: 2 }}>
                        {/* Welcome Animation */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                                delay: 0.5
                            }}
                        >
                            <Chip
                                icon={<WavingHandIcon />}
                                label="Welcome to"
                                sx={{
                                    backgroundColor: "rgba(255,255,255,0.15)",
                                    color: "white",
                                    backdropFilter: "blur(10px)",
                                    mb: 4,
                                    px: 2,
                                    py: 3,
                                    fontSize: "1.1rem"
                                }}
                            />
                        </motion.div>

                        {/* Main Title */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.8 }}
                        >
                            <Typography
                                variant="h1"
                                sx={{
                                    fontWeight: 800,
                                    fontSize: { xs: "2.8rem", md: "4.5rem" },
                                    textShadow: "4px 4px 12px rgba(0,0,0,0.4)",
                                    mb: 3,
                                    background: "linear-gradient(135deg, #FFFFFF 0%, #FFE082 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text"
                                }}
                            >
                                Ekankutiya Mandir Trust
                            </Typography>
                        </motion.div>

                        {/* Subtitle */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 1.2 }}
                        >
                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 300,
                                    fontSize: { xs: "1.5rem", md: "2.2rem" },
                                    maxWidth: 800,
                                    mx: "auto",
                                    mb: 5,
                                    color: "rgba(255,255,255,0.9)"
                                }}
                            >
                                Where Divine Grace Meets Spiritual Awakening
                            </Typography>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1.5, delay: 1.5 }}
                        >
                            <Grid container spacing={3} justifyContent="center" sx={{ mb: 6 }}>
                                {[
                                    { number: "35+", label: "Years of Service" },
                                    { number: "50K+", label: "Devotees Served" },
                                    { number: "100+", label: "Annual Events" },
                                    { number: "24/7", label: "Spiritual Support" }
                                ].map((stat, index) => (
                                    <Grid item key={index}>
                                        <motion.div
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <Card
                                                sx={{
                                                    backgroundColor: "rgba(255,255,255,0.1)",
                                                    backdropFilter: "blur(10px)",
                                                    border: "1px solid rgba(255,255,255,0.2)",
                                                    borderRadius: 3,
                                                    px: 4,
                                                    py: 2,
                                                    textAlign: "center",
                                                    minWidth: 150
                                                }}
                                            >
                                                <Typography
                                                    variant="h3"
                                                    sx={{
                                                        fontWeight: "bold",
                                                        color: "#F4B400",
                                                        mb: 1
                                                    }}
                                                >
                                                    {stat.number}
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{ color: "rgba(255,255,255,0.8)" }}
                                                >
                                                    {stat.label}
                                                </Typography>
                                            </Card>
                                        </motion.div>
                                    </Grid>
                                ))}
                            </Grid>
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 2 }}
                        >
                            <Stack direction={{ xs: "column", sm: "row" }} spacing={3} justifyContent="center">
                                <motion.div
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        size="large"
                                        endIcon={<ArrowForwardIcon />}
                                        sx={{
                                            px: 6,
                                            py: 2,
                                            fontSize: "1.2rem",
                                            borderRadius: 50,
                                            background: "linear-gradient(135deg, #F4B400 0%, #FFCA28 100%)",
                                            fontWeight: "bold"
                                        }}
                                    >
                                        Explore Temple
                                    </Button>
                                </motion.div>

                                <motion.div
                                    whileHover={{
                                        scale: 1.05,
                                        borderWidth: 2
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Button
                                        variant="outlined"
                                        size="large"
                                        sx={{
                                            px: 6,
                                            py: 2,
                                            fontSize: "1.2rem",
                                            borderRadius: 50,
                                            borderColor: "white",
                                            color: "white",
                                            "&:hover": {
                                                borderColor: "white",
                                                backgroundColor: "rgba(255,255,255,0.1)"
                                            }
                                        }}
                                    >
                                        Virtual Tour
                                    </Button>
                                </motion.div>
                            </Stack>
                        </motion.div>

                        {/* Scroll Indicator */}
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            style={{ marginTop: 60 }}
                        >
                            <Typography
                                variant="body2"
                                sx={{
                                    color: "rgba(255,255,255,0.7)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 1
                                }}
                            >
                                Scroll to explore
                                <ArrowDownwardIcon fontSize="small" />
                            </Typography>
                        </motion.div>
                    </Box>
                </Container>
            </Box>

            {/* ================= ENHANCED OUR STORY SECTION ================= */}
            <Box sx={{ py: { xs: 10, md: 15 }, backgroundColor: "#FFF9F0" }}>
                <Container maxWidth="lg">
                    <AnimatedSection>
                        <Box sx={{ textAlign: "center", mb: 8 }}>
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                style={{ display: "inline-block" }}
                            >
                                <Chip
                                    icon={<HistoryIcon />}
                                    label="Our Legacy"
                                    sx={{
                                        backgroundColor: "primary.main",
                                        color: "white",
                                        px: 4,
                                        py: 2,
                                        fontSize: "1.1rem",
                                        mb: 3
                                    }}
                                />
                            </motion.div>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: "primary.main",
                                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                                    mb: 3
                                }}
                            >
                                A Journey of Faith & Devotion
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "text.secondary",
                                    maxWidth: 700,
                                    mx: "auto",
                                    mb: 2
                                }}
                            >
                                From humble beginnings to a spiritual sanctuary
                            </Typography>
                        </Box>
                    </AnimatedSection>

                    <Grid container spacing={6} alignItems="center">

                        <Grid size={{ xs: 12 }}>
                            <AnimatedSection variant={slideInRight} delay={0.3}>
                                <Box sx={{ pl: { md: 4 } }}>
                                    <Typography
                                        variant="h3"
                                        sx={{
                                            fontWeight: 700,
                                            color: "primary.main",
                                            mb: 3,
                                            lineHeight: 1.2
                                        }}
                                    >
                                        Building a Spiritual Legacy for Generations
                                    </Typography>

                                    <Typography
                                        variant="body1"
                                        sx={{
                                            mb: 4,
                                            fontSize: "1.15rem",
                                            lineHeight: 1.8,
                                            color: "text.secondary"
                                        }}
                                    >
                                        Founded in 1985 by a group of devoted spiritual seekers,
                                        Ekankutiya Mandir Trust began as a small shrine that
                                        has blossomed into a thriving spiritual center. Our
                                        journey reflects our commitment to preserving ancient
                                        wisdom while serving the modern spiritual seeker.
                                    </Typography>

                                    {/* Milestones Timeline */}
                                    <Box sx={{ mt: 4 }}>
                                        <Grid container spacing={2}>
                                            {milestones.map((milestone, index) => (
                                                <Grid size={{ xs: 6 }} key={index}>
                                                    <motion.div
                                                        whileHover={{ x: 10 }}
                                                    >
                                                        <Card
                                                            sx={{
                                                                p: 2,
                                                                borderRadius: 2,
                                                                backgroundColor: "rgba(123, 30, 30, 0.05)",
                                                                borderLeft: "4px solid",
                                                                borderColor: "primary.main"
                                                            }}
                                                        >
                                                            <Typography
                                                                variant="h6"
                                                                color="primary.main"
                                                                fontWeight="bold"
                                                            >
                                                                {milestone.year}
                                                            </Typography>
                                                            <Typography variant="body2" fontWeight="medium">
                                                                {milestone.event}
                                                            </Typography>
                                                            <Typography variant="caption" color="text.secondary">
                                                                {milestone.desc}
                                                            </Typography>
                                                        </Card>
                                                    </motion.div>
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Box>

                                    <motion.div
                                        whileHover={{ x: 10 }}
                                        style={{ marginTop: 30 }}
                                    >
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            endIcon={<ArrowForwardIcon />}
                                            sx={{
                                                px: 5,
                                                py: 1.5,
                                                borderRadius: 50,
                                                fontSize: "1.1rem"
                                            }}
                                        >
                                            Discover Our History
                                        </Button>
                                    </motion.div>
                                </Box>
                            </AnimatedSection>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ================= ENHANCED VALUES SECTION ================= */}
            <Box sx={{
                py: { xs: 10, md: 15 },
                background: "linear-gradient(135deg, #7B1E1E 0%, #9D2C2C 100%)",
                position: "relative",
                overflow: "hidden"
            }}>
                {/* Background Pattern */}
                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        opacity: 0.05,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                    }}
                />

                <Container maxWidth="lg">
                    <AnimatedSection>
                        <Box sx={{ textAlign: "center", mb: 8 }}>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: "white",
                                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                                    mb: 3
                                }}
                            >
                                Our Guiding Principles
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "rgba(255,255,255,0.9)",
                                    maxWidth: 700,
                                    mx: "auto"
                                }}
                            >
                                Core values that shape our spiritual community
                            </Typography>
                        </Box>
                    </AnimatedSection>

                    <AnimatedSection variant={staggerContainer}>
                        <Grid container spacing={4}>
                            {values.map((value, index) => (
                                <Grid item xs={12} sm={6} lg={3} key={index}>
                                    <motion.div
                                        variants={scaleIn}
                                        whileHover={{
                                            y: -15,
                                            scale: 1.05,
                                            transition: { type: "spring", stiffness: 300 }
                                        }}
                                    >
                                        <Card
                                            sx={{
                                                height: "100%",
                                                textAlign: "center",
                                                p: 4,
                                                borderRadius: 3,
                                                backgroundColor: "rgba(255,255,255,0.95)",
                                                backdropFilter: "blur(10px)",
                                                boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                                                border: "1px solid rgba(255,255,255,0.2)",
                                                position: "relative",
                                                overflow: "hidden"
                                            }}
                                        >
                                            {/* Background accent */}
                                            <Box
                                                sx={{
                                                    position: "absolute",
                                                    top: 0,
                                                    right: 0,
                                                    width: 100,
                                                    height: 100,
                                                    backgroundColor: value.color,
                                                    opacity: 0.1,
                                                    borderRadius: "0 0 0 100%"
                                                }}
                                            />

                                            <motion.div
                                                animate={{
                                                    rotateY: [0, 360],
                                                    scale: [1, 1.1, 1]
                                                }}
                                                transition={{
                                                    duration: 4,
                                                    repeat: Infinity,
                                                    repeatType: "reverse"
                                                }}
                                            >
                                                <Avatar
                                                    sx={{
                                                        width: 100,
                                                        height: 100,
                                                        mx: "auto",
                                                        mb: 3,
                                                        backgroundColor: value.color,
                                                        color: "white",
                                                        boxShadow: `0 10px 20px ${value.color}40`
                                                    }}
                                                >
                                                    {value.icon}
                                                </Avatar>
                                            </motion.div>

                                            <Typography
                                                variant="h5"
                                                fontWeight="bold"
                                                sx={{
                                                    mb: 2,
                                                    color: value.color,
                                                    position: "relative",
                                                    zIndex: 1
                                                }}
                                            >
                                                {value.title}
                                            </Typography>

                                            <Typography
                                                color="text.secondary"
                                                sx={{ position: "relative", zIndex: 1 }}
                                            >
                                                {value.desc}
                                            </Typography>
                                        </Card>
                                    </motion.div>
                                </Grid>
                            ))}
                        </Grid>
                    </AnimatedSection>

                    {/* Quote Section */}
                    <AnimatedSection variant={fadeInUp} delay={0.8}>
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <Box
                                sx={{
                                    mt: 10,
                                    p: 5,
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                    borderRadius: 4,
                                    border: "1px solid rgba(255,255,255,0.2)",
                                    backdropFilter: "blur(10px)",
                                    textAlign: "center",
                                    position: "relative",
                                    overflow: "hidden"
                                }}
                            >

                                <Typography
                                    variant="h4"
                                    sx={{
                                        color: "white",
                                        fontStyle: "italic",
                                        mb: 3,
                                        px: { md: 10 },
                                        position: "relative",
                                        zIndex: 1
                                    }}
                                >
                                    "Service to humanity is the highest form of worship.
                                    Through devotion and selfless action, we find the divine in every soul."
                                </Typography>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        color: "#F4B400",
                                        fontWeight: "bold",
                                        position: "relative",
                                        zIndex: 1
                                    }}
                                >
                                    - Ekankutiya Mandir Trust
                                </Typography>
                            </Box>
                        </motion.div>
                    </AnimatedSection>
                </Container>
            </Box>

            {/* ================= ENHANCED TEAM SECTION ================= */}
            <Box sx={{ py: { xs: 10, md: 15 }, backgroundColor: "#FFF9F0" }}>
                <Container maxWidth="lg">
                    <AnimatedSection>
                        <Box sx={{ textAlign: "center", mb: 8 }}>
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                style={{ display: "inline-block" }}
                            >
                                <Avatar
                                    sx={{
                                        width: 100,
                                        height: 100,
                                        mx: "auto",
                                        mb: 3,
                                        backgroundColor: "primary.main",
                                        boxShadow: "0 15px 30px rgba(123, 30, 30, 0.3)"
                                    }}
                                >
                                    <GroupsIcon sx={{ fontSize: 50 }} />
                                </Avatar>
                            </motion.div>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: "primary.main",
                                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                                    mb: 2
                                }}
                            >
                                Spiritual Leadership
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "text.secondary",
                                    maxWidth: 600,
                                    mx: "auto"
                                }}
                            >
                                Guided by wisdom, dedicated to divine service
                            </Typography>
                        </Box>
                    </AnimatedSection>

                    <AnimatedSection variant={staggerContainer}>
                        <Grid container spacing={4} justifyContent="center">
                            {teamMembers.map((member, index) => (
                                <Grid size={{ xs: 12, md: 3 }} key={index}>
                                    <motion.div
                                        variants={fadeInUp}
                                        whileHover={{
                                            y: -20,
                                            scale: 1.03,
                                            transition: {
                                                type: "spring",
                                                stiffness: 300
                                            }
                                        }}
                                    >
                                        <Card
                                            sx={{
                                                height: "100%",
                                                textAlign: "center",
                                                p: 4,
                                                borderRadius: 3,
                                                backgroundColor: "white",
                                                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                                                position: "relative",
                                                overflow: "hidden",
                                                border: "1px solid rgba(123, 30, 30, 0.1)"
                                            }}
                                        >
                                            {/* Hover effect background */}
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                whileHover={{ scale: 1 }}
                                                transition={{ duration: 0.3 }}
                                                style={{
                                                    position: "absolute",
                                                    top: 0,
                                                    left: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    background: "linear-gradient(135deg, rgba(123,30,30,0.05), rgba(244,180,0,0.05))",
                                                    zIndex: 0
                                                }}
                                            />

                                            <Box sx={{ position: "relative", zIndex: 1 }}>
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    transition={{ type: "spring", stiffness: 200 }}
                                                >
                                                    <Avatar
                                                        sx={{
                                                            width: 140,
                                                            height: 140,
                                                            mx: "auto",
                                                            mb: 3,
                                                            border: "4px solid",
                                                            borderColor: "secondary.main",
                                                            backgroundColor: "primary.main",
                                                            boxShadow: "0 15px 30px rgba(123, 30, 30, 0.3)"
                                                        }}
                                                    >
                                                        <Typography variant="h2" sx={{ color: "white" }}>
                                                            {member.name.split(' ')[0].charAt(0)}
                                                        </Typography>
                                                    </Avatar>
                                                </motion.div>

                                                <Typography
                                                    variant="h5"
                                                    fontWeight="bold"
                                                    sx={{ mb: 1, color: "primary.main" }}
                                                >
                                                    {member.name}
                                                </Typography>

                                                <Chip
                                                    label={member.role}
                                                    size="small"
                                                    sx={{
                                                        backgroundColor: "secondary.main",
                                                        color: "white",
                                                        fontWeight: "bold",
                                                        mb: 1
                                                    }}
                                                />

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ mb: 2 }}
                                                >
                                                    {member.experience} experience
                                                </Typography>

                                                <Divider sx={{ my: 2 }} />

                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontStyle: "italic",
                                                        color: "primary.main",
                                                        mb: 2
                                                    }}
                                                >
                                                    {member.speciality}
                                                </Typography>

                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.9 }}
                                                >
                                                    <IconButton
                                                        sx={{
                                                            backgroundColor: "primary.main",
                                                            color: "white",
                                                            "&:hover": {
                                                                backgroundColor: "primary.dark"
                                                            }
                                                        }}
                                                    >
                                                        <ArrowForwardIcon />
                                                    </IconButton>
                                                </motion.div>
                                            </Box>
                                        </Card>
                                    </motion.div>
                                </Grid>
                            ))}
                        </Grid>
                    </AnimatedSection>

                    {/* Team Stats */}
                    <AnimatedSection variant={fadeInUp} delay={0.5}>
                        <Box
                            sx={{
                                mt: 10,
                                p: 5,
                                backgroundColor: "primary.main",
                                borderRadius: 4,
                                color: "white",
                                textAlign: "center"
                            }}
                        >
                            <Grid container spacing={4}>
                                {[
                                    { icon: <CelebrationIcon />, value: "500+", label: "Annual Ceremonies" },
                                    { icon: <VolunteerIcon />, value: "100+", label: "Active Volunteers" },
                                    { icon: <HeartIcon />, value: "24/7", label: "Spiritual Support" },
                                    { icon: <CommunityIcon />, value: "50K+", label: "Community Members" }
                                ].map((stat, index) => (
                                    <Grid size={{ xs: 12, md: 3 }} key={index}>
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ type: "spring", stiffness: 200 }}
                                        >
                                            <Box>
                                                <Box sx={{ mb: 2 }}>
                                                    {stat.icon}
                                                </Box>
                                                <Typography variant="h3" fontWeight="bold">
                                                    {stat.value}
                                                </Typography>
                                                <Typography variant="body2">
                                                    {stat.label}
                                                </Typography>
                                            </Box>
                                        </motion.div>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </AnimatedSection>
                </Container>
            </Box>

            {/* ================= ENHANCED VISIT SECTION ================= */}
            <Box sx={{
                py: { xs: 10, md: 15 },
                background: "linear-gradient(135deg, #FFF9F0 0%, #FFF3E0 100%)",
                position: "relative",
                overflow: "hidden"
            }}>
                {/* Decorative Pattern */}
                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237B1E1E' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                <Container maxWidth="lg">
                    <AnimatedSection>
                        <Box sx={{ textAlign: "center", mb: 8 }}>
                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: "primary.main",
                                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                                    mb: 3
                                }}
                            >
                                Plan Your Spiritual Journey
                            </Typography>
                            <Typography
                                variant="h5"
                                sx={{
                                    color: "text.secondary",
                                    maxWidth: 700,
                                    mx: "auto"
                                }}
                            >
                                Experience divine bliss at our sacred premises
                            </Typography>
                        </Box>
                    </AnimatedSection>

                    <Grid container spacing={6}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <AnimatedSection variant={slideInLeft}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                >
                                    <Card
                                        sx={{
                                            height: "100%",
                                            p: 5,
                                            borderRadius: 4,
                                            backgroundColor: "white",
                                            boxShadow: "0 30px 60px rgba(123, 30, 30, 0.1)",
                                            position: "relative",
                                            overflow: "hidden"
                                        }}
                                    >
                                        {/* Accent Border */}
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                height: 6,
                                                background: "linear-gradient(90deg, #7B1E1E, #F4B400)"
                                            }}
                                        />

                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontWeight: 700,
                                                color: "primary.main",
                                                mb: 4
                                            }}
                                        >
                                            Visit Us Today
                                        </Typography>

                                        <Stack spacing={4}>
                                            {/* Location */}
                                            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}>
                                                <motion.div
                                                    whileHover={{ rotate: 360 }}
                                                    transition={{ duration: 0.5 }}
                                                >
                                                    <Avatar
                                                        sx={{
                                                            backgroundColor: "primary.main",
                                                            color: "white"
                                                        }}
                                                    >
                                                        <LocationIcon />
                                                    </Avatar>
                                                </motion.div>
                                                <Box>
                                                    <Typography variant="h6" fontWeight="bold" color="primary.main">
                                                        Address
                                                    </Typography>
                                                    <Typography sx={{ mt: 1 }}>
                                                        Ekankutiya Road, Spiritual Nagar<br />
                                                        Near Divine River, Varanasi<br />
                                                        Uttar Pradesh 221001
                                                    </Typography>
                                                </Box>
                                            </Box>

                                            {/* Timings */}
                                            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}>
                                                <motion.div
                                                    animate={{ rotate: [0, 10, 0] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                >
                                                    <Avatar
                                                        sx={{
                                                            backgroundColor: "secondary.main",
                                                            color: "white"
                                                        }}
                                                    >
                                                        <ScheduleIcon />
                                                    </Avatar>
                                                </motion.div>
                                                <Box>
                                                    <Typography variant="h6" fontWeight="bold" color="primary.main">
                                                        Temple Timings
                                                    </Typography>
                                                    <Box sx={{ mt: 1 }}>
                                                        <Typography fontWeight="medium">
                                                            Morning: 6:00 AM – 12:00 PM
                                                        </Typography>
                                                        <Typography fontWeight="medium">
                                                            Evening: 4:00 PM – 9:00 PM
                                                        </Typography>
                                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                                            Special Aarti: 7:00 AM & 6:30 PM
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Box>

                                            {/* Contact */}
                                            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}>
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    transition={{ type: "spring", stiffness: 200 }}
                                                >
                                                    <Avatar
                                                        sx={{
                                                            backgroundColor: "primary.main",
                                                            color: "white"
                                                        }}
                                                    >
                                                        <PhoneIcon />
                                                    </Avatar>
                                                </motion.div>
                                                <Box>
                                                    <Typography variant="h6" fontWeight="bold" color="primary.main">
                                                        Contact Information
                                                    </Typography>
                                                    <Box sx={{ mt: 1 }}>
                                                        <Typography>
                                                            📞 +91 98765 43210
                                                        </Typography>
                                                        <Typography>
                                                            📧 info@ekankutiyamandir.org
                                                        </Typography>
                                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                                            For accommodation & special pujas
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </Stack>

                                        <motion.div
                                            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(123, 30, 30, 0.3)" }}
                                            whileTap={{ scale: 0.95 }}
                                            style={{ marginTop: 30 }}
                                        >
                                            <Button
                                                variant="contained"
                                                color="primary"
                                                fullWidth
                                                size="large"
                                                endIcon={<ArrowForwardIcon />}
                                                sx={{
                                                    py: 2,
                                                    borderRadius: 50,
                                                    fontSize: "1.1rem",
                                                    fontWeight: "bold"
                                                }}
                                            >
                                                Get Directions on Maps
                                            </Button>
                                        </motion.div>
                                    </Card>
                                </motion.div>
                            </AnimatedSection>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <AnimatedSection variant={slideInRight} delay={0.3}>
                                <Box
                                    sx={{
                                        height: "100%",
                                        borderRadius: 4,
                                        overflow: "hidden",
                                        position: "relative",
                                        boxShadow: "0 30px 60px rgba(0,0,0,0.2)"
                                    }}
                                >
                                    <motion.img
                                        src={mandir3}
                                        alt="Temple Visit"
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            minHeight: 500,
                                            objectFit: "cover"
                                        }}
                                        initial={{ scale: 1.1 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 1 }}
                                    />

                                    {/* Overlay Content */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.8, duration: 1 }}
                                        style={{
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
                                            color: "white",
                                            padding: "40px 30px"
                                        }}
                                    >
                                        <Typography variant="h3" fontWeight="bold" sx={{ mb: 2 }}>
                                            Experience Divine Bliss
                                        </Typography>
                                        <Typography variant="h6" sx={{ opacity: 0.9, mb: 3 }}>
                                            Join our spiritual gatherings and community events
                                        </Typography>

                                        <Stack direction="row" spacing={2}>
                                            <Chip
                                                icon={<CelebrationIcon />}
                                                label="Weekly Satsangs"
                                                sx={{
                                                    backgroundColor: "rgba(244, 180, 0, 0.9)",
                                                    color: "white",
                                                    fontWeight: "bold"
                                                }}
                                            />
                                            <Chip
                                                icon={<GroupsIcon />}
                                                label="Community Service"
                                                sx={{
                                                    backgroundColor: "rgba(255,255,255,0.9)",
                                                    color: "primary.main",
                                                    fontWeight: "bold"
                                                }}
                                            />
                                        </Stack>
                                    </motion.div>

                                    {/* Floating Icon */}
                                    <motion.div
                                        animate={{
                                            y: [-10, 10, -10],
                                            rotate: [0, 5, 0]
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                        style={{
                                            position: "absolute",
                                            top: 30,
                                            right: 30,
                                            backgroundColor: "rgba(244, 180, 0, 0.9)",
                                            borderRadius: "50%",
                                            padding: 15,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center"
                                        }}
                                    >
                                        <TempleIcon sx={{ fontSize: 30, color: "white" }} />
                                    </motion.div>
                                </Box>
                            </AnimatedSection>
                        </Grid>
                    </Grid>

                    {/* Additional Info */}
                    <AnimatedSection variant={fadeInUp} delay={0.6}>
                        <Grid container spacing={4} sx={{ mt: 6 }}>
                            {[
                                {
                                    title: "Accommodation",
                                    desc: "Peaceful rooms for devotees with all basic amenities",
                                    icon: "🏨"
                                },
                                {
                                    title: "Free Prasad",
                                    desc: "Daily distribution of blessed food to all visitors",
                                    icon: "🍛"
                                },
                                {
                                    title: "Library",
                                    desc: "Spiritual books and scriptures available for study",
                                    icon: "📚"
                                },
                                {
                                    title: "Parking",
                                    desc: "Safe and secure parking space available",
                                    icon: "🅿️"
                                }
                            ].map((feature, index) => (
                                <Grid size={{ xs: 12, md: 3 }} key={index}>
                                    <motion.div
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <Card
                                            sx={{
                                                p: 3,
                                                textAlign: "center",
                                                borderRadius: 3,
                                                backgroundColor: "white",
                                                border: "1px solid rgba(123, 30, 30, 0.1)",
                                                height: "100%"
                                            }}
                                        >
                                            <Typography variant="h2" sx={{ mb: 2 }}>
                                                {feature.icon}
                                            </Typography>
                                            <Typography variant="h6" fontWeight="bold" color="primary.main" sx={{ mb: 1 }}>
                                                {feature.title}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {feature.desc}
                                            </Typography>
                                        </Card>
                                    </motion.div>
                                </Grid>
                            ))}
                        </Grid>
                    </AnimatedSection>
                </Container>
            </Box>

            {/* ================= ENHANCED CTA SECTION ================= */}
            <Box
                sx={{
                    py: { xs: 10, md: 15 },
                    background: `
                        linear-gradient(135deg, 
                            rgba(244, 180, 0, 0.95) 0%, 
                            rgba(255, 202, 40, 0.9) 50%, 
                            rgba(255, 224, 130, 0.8) 100%
                        ),
                        url('https://images.unsplash.com/photo-1546146830-2cca9512c68e?q=80&w=2080&auto=format&fit=crop')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden"
                }}
            >
                {/* Animated Particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: "absolute",
                            width: Math.random() * 15 + 5,
                            height: Math.random() * 15 + 5,
                            backgroundColor: i % 2 === 0 ? "#7B1E1E" : "#FFFFFF",
                            borderRadius: "50%",
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            opacity: 0.3
                        }}
                        animate={{
                            y: [0, -100, 0],
                            x: [0, (Math.random() - 0.5) * 100, 0],
                            scale: [1, 1.5, 1]
                        }}
                        transition={{
                            duration: Math.random() * 6 + 4,
                            repeat: Infinity,
                            delay: i * 0.3
                        }}
                    />
                ))}

                <Container maxWidth="md">
                    <AnimatedSection>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 200 }}
                        >
                            <Avatar
                                sx={{
                                    width: 120,
                                    height: 120,
                                    mx: "auto",
                                    mb: 4,
                                    backgroundColor: "primary.main",
                                    boxShadow: "0 20px 40px rgba(123, 30, 30, 0.4)"
                                }}
                            >
                                <HeartIcon sx={{ fontSize: 60 }} />
                            </Avatar>
                        </motion.div>

                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                color: "#7B1E1E",
                                fontSize: { xs: "2.5rem", md: "3.5rem" },
                                mb: 3,
                                textShadow: "2px 2px 4px rgba(255,255,255,0.5)"
                            }}
                        >
                            Join Our Spiritual Family
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{
                                color: "rgba(123, 30, 30, 0.9)",
                                mb: 5,
                                maxWidth: 700,
                                mx: "auto",
                                fontWeight: 300
                            }}
                        >
                            Be part of a community dedicated to spiritual growth and divine service
                        </Typography>
                    </AnimatedSection>

                    <AnimatedSection variant={staggerContainer} delay={0.3}>
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={3}
                            justifyContent="center"
                            sx={{ mb: 6 }}
                        >
                            <motion.div
                                variants={scaleIn}
                                whileHover={{
                                    scale: 1.1,
                                    boxShadow: "0 25px 50px rgba(123, 30, 30, 0.4)"
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    variant="contained"
                                    color="primary"
                                    size="large"
                                    startIcon={<VolunteerIcon />}
                                    sx={{
                                        px: 6,
                                        py: 2,
                                        fontSize: "1.2rem",
                                        borderRadius: 50,
                                        fontWeight: "bold",
                                        minWidth: 250
                                    }}
                                >
                                    Volunteer With Us
                                </Button>
                            </motion.div>

                            <motion.div
                                variants={scaleIn}
                                whileHover={{
                                    scale: 1.1,
                                    boxShadow: "0 25px 50px rgba(123, 30, 30, 0.4)"
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    size="large"
                                    startIcon={<HeartIcon />}
                                    sx={{
                                        px: 6,
                                        py: 2,
                                        fontSize: "1.2rem",
                                        borderRadius: 50,
                                        fontWeight: "bold",
                                        borderWidth: 3,
                                        "&:hover": { borderWidth: 3 },
                                        minWidth: 250,
                                        backgroundColor: "rgba(255,255,255,0.9)"
                                    }}
                                >
                                    Make a Donation
                                </Button>
                            </motion.div>
                        </Stack>
                    </AnimatedSection>

                    <AnimatedSection variant={fadeInUp} delay={0.6}>
                        <Typography
                            variant="h6"
                            sx={{
                                color: "#7B1E1E",
                                fontStyle: "italic",
                                mt: 6,
                                maxWidth: 600,
                                mx: "auto"
                            }}
                        >
                            "Your support helps us continue our spiritual mission and serve the community"
                        </Typography>
                    </AnimatedSection>
                </Container>
            </Box>
        </Box>
    );
};

// Custom Quote Icon component
const QuoteIcon = ({ sx }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        sx={{ width: 24, height: 24, ...sx }}
    >
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
    </svg>
);

export default About;