import React from "react";
import {
    Box, Typography, Container, Grid, Card, CardContent, Button,
    Avatar, Chip, Paper, Stack, Divider, IconButton, CardMedia
} from "@mui/material";
import { motion } from "framer-motion";
import {
    TempleBuddhist, SelfImprovement, MusicNote, Spa,
    Groups, HistoryEdu, RestaurantMenu, LocalFlorist,
    AccessTime, ArrowForward, Star, CheckCircle,
    CalendarToday, LocationOn, WhatsApp
} from "@mui/icons-material";

const Experience = () => {
    const experiences = [
        {
            title: "Morning Aarti Experience",
            time: "6:00 AM Daily",
            duration: "2 Hours",
            description: "Participate in the divine morning rituals with chanting, bell ringing, and sacred fire ceremonies",
            icon: <TempleBuddhist />,
            color: "#4A6FA5",
            features: ["Vedic Chanting", "Sacred Fire Ritual", "Priest Guidance", "Prasad Distribution"]
        },
        {
            title: "Meditation & Yoga Session",
            time: "7:00 AM Daily",
            duration: "1.5 Hours",
            description: "Guided meditation and yoga in the temple garden for spiritual awakening",
            icon: <SelfImprovement />,
            color: "#3A7D34",
            features: ["Expert Guidance", "Breathing Techniques", "Peaceful Environment", "All Levels"]
        },
        {
            title: "Bhajan & Kirtan Evening",
            time: "6:30 PM Daily",
            duration: "2 Hours",
            description: "Devotional singing and chanting sessions that elevate spiritual consciousness",
            icon: <MusicNote />,
            color: "#9D2C2C",
            features: ["Group Chanting", "Traditional Instruments", "Spiritual Songs", "Community Participation"]
        },
        {
            title: "Spiritual Discourse",
            time: "5:00 PM (Weekends)",
            duration: "2 Hours",
            description: "Learn ancient wisdom through discourses on scriptures and spiritual teachings",
            icon: <HistoryEdu />,
            color: "#F4B400",
            features: ["Scripture Reading", "Q&A Session", "Practical Guidance", "Wisdom Sharing"]
        }
    ];

    const specialExperiences = [
        {
            title: "Festival Celebrations",
            description: "Participate in major Hindu festivals with special decorations, rituals, and community feasts",
            image: "https://images.unsplash.com/photo-1580137189272-c9379f8864fd?q=80&w=2070",
            seasons: ["Holi", "Diwali", "Janmashtami", "Navratri"]
        },
        {
            title: "Pilgrimage Guidance",
            description: "Guided tours to nearby sacred sites with spiritual explanations and rituals",
            image: "https://images.unsplash.com/photo-1548438294-1f3d9a7308c9?q=80&w=2070",
            features: ["Expert Guides", "Transport Arranged", "Ritual Assistance", "Historical Context"]
        }
    ];

    return (
        <Box sx={{ overflow: "hidden" }}>
            {/* Hero Section */}
            <Box
                sx={{
                    minHeight: "70vh",
                    background: `
                        linear-gradient(rgba(74, 111, 165, 0.9), rgba(244, 180, 0, 0.3)),
                        url('https://images.unsplash.com/photo-1548438294-1f3d9a7308c9?q=80&w=2070')`,
                    backgroundSize: "cover",
                    display: "flex",
                    alignItems: "center",
                    textAlign: "center",
                    color: "#fff",
                    position: "relative",
                }}
            >
                <Container maxWidth="lg">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: "2.5rem", md: "4rem" }, mb: 3 }}>
                            Spiritual Experiences
                        </Typography>
                        <Typography variant="h5" sx={{ mb: 5, opacity: 0.9 }}>
                            Immerse yourself in divine activities and transformative practices
                        </Typography>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            endIcon={<ArrowForward />}
                            sx={{ px: 6, py: 2, fontSize: "1.1rem", borderRadius: 50 }}
                        >
                            Book Your Experience
                        </Button>
                    </motion.div>
                </Container>
            </Box>

            {/* Daily Experiences */}
            <Box sx={{ py: 10, backgroundColor: "#F8F9FA" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 2, color: "#4A6FA5" }}>
                        Daily Spiritual Activities
                    </Typography>
                    <Typography variant="h5" sx={{ textAlign: "center", mb: 6, color: "text.secondary" }}>
                        Regular programs for spiritual growth and divine connection
                    </Typography>

                    <Grid container spacing={4}>
                        {experiences.map((exp, index) => (
                            <Grid size={{ xs: 12, md: 6 }} key={index}>
                                <motion.div
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card sx={{ p: 4, borderRadius: 3, height: "100%", boxShadow: 3 }}>
                                        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                                            <Avatar sx={{ bgcolor: exp.color, mr: 2, width: 60, height: 60 }}>
                                                {exp.icon}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="h5" fontWeight="bold" color={exp.color}>
                                                    {exp.title}
                                                </Typography>
                                                <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                                                    <Chip icon={<AccessTime />} label={exp.time} size="small" />
                                                    <Chip label={exp.duration} size="small" variant="outlined" />
                                                </Box>
                                            </Box>
                                        </Box>

                                        <Typography color="text.secondary" sx={{ mb: 3 }}>
                                            {exp.description}
                                        </Typography>

                                        <Divider sx={{ my: 2 }} />

                                        <Typography variant="body2" fontWeight="bold" sx={{ mb: 2 }}>
                                            What's Included:
                                        </Typography>
                                        <Stack spacing={1}>
                                            {exp.features.map((feature, idx) => (
                                                <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                    <CheckCircle sx={{ color: exp.color, fontSize: "1rem" }} />
                                                    <Typography variant="body2">{feature}</Typography>
                                                </Box>
                                            ))}
                                        </Stack>

                                        <Button
                                            variant="contained"
                                            sx={{
                                                mt: 3,
                                                bgcolor: exp.color,
                                                "&:hover": { bgcolor: exp.color, opacity: 0.9 }
                                            }}
                                            fullWidth
                                        >
                                            Book This Experience
                                        </Button>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Special Experiences */}
            <Box sx={{ py: 10, backgroundColor: "#FFF9F0" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 2, color: "#9D2C2C" }}>
                        Special Experiences
                    </Typography>
                    <Typography variant="h5" sx={{ textAlign: "center", mb: 6, color: "text.secondary" }}>
                        Unique spiritual journeys for deeper connection
                    </Typography>

                    <Grid container spacing={4}>
                        {specialExperiences.map((exp, index) => (
                            <Grid size={{ xs: 12, md: 6 }} key={index}>
                                <Card sx={{ borderRadius: 3, overflow: "hidden", boxShadow: 3 }}>
                                    <CardMedia
                                        component="img"
                                        height="250"
                                        image={exp.image}
                                        alt={exp.title}
                                    />
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography variant="h5" fontWeight="bold" sx={{ mb: 2, color: "#9D2C2C" }}>
                                            {exp.title}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ mb: 3 }}>
                                            {exp.description}
                                        </Typography>

                                        {exp.seasons ? (
                                            <>
                                                <Typography variant="body2" fontWeight="bold" sx={{ mb: 2 }}>
                                                    Celebrated Seasons:
                                                </Typography>
                                                <Stack direction="row" flexWrap="wrap" gap={1}>
                                                    {exp.seasons.map((season, idx) => (
                                                        <Chip key={idx} label={season} color="primary" />
                                                    ))}
                                                </Stack>
                                            </>
                                        ) : (
                                            <>
                                                <Typography variant="body2" fontWeight="bold" sx={{ mb: 2 }}>
                                                    Key Features:
                                                </Typography>
                                                <Stack spacing={1}>
                                                    {exp.features.map((feature, idx) => (
                                                        <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <Star sx={{ color: "#F4B400", fontSize: "1rem" }} />
                                                            <Typography variant="body2">{feature}</Typography>
                                                        </Box>
                                                    ))}
                                                </Stack>
                                            </>
                                        )}

                                        <Button
                                            variant="outlined"
                                            color="primary"
                                            sx={{ mt: 3 }}
                                            fullWidth
                                        >
                                            Inquire About This Experience
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Booking CTA */}
            <Box sx={{ py: 10, textAlign: "center", bgcolor: "#4A6FA5", color: "white" }}>
                <Container maxWidth="md">
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 3 }}>
                        Ready for Transformation?
                    </Typography>
                    <Typography variant="h5" sx={{ mb: 5, opacity: 0.9 }}>
                        Book your spiritual experience today and begin your journey
                    </Typography>
                    <Grid container spacing={4} justifyContent="center">
                        <Grid item>
                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                startIcon={<CalendarToday />}
                                sx={{ px: 6, py: 2, borderRadius: 50 }}
                            >
                                Book Online
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="outlined"
                                size="large"
                                startIcon={<WhatsApp />}
                                sx={{ px: 6, py: 2, borderRadius: 50, color: "white", borderColor: "white" }}
                            >
                                WhatsApp Booking
                            </Button>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default Experience;