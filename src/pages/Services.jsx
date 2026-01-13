import React, { useState } from 'react';
import {
    Box, Typography, Container, Grid, Card, Button,
    Avatar, Chip, Tabs, Tab, Paper, List, ListItem,
    ListItemIcon, ListItemText
} from "@mui/material";
import { motion } from "framer-motion";
import {
    TempleBuddhist, Psychology, Groups, RestaurantMenu,
    Hotel, LibraryBooks, Celebration, Mic, MusicNote,
    HistoryEdu, AccessTime, CheckCircle, CalendarToday,
    Phone, Email, ArrowForward
} from "@mui/icons-material";

const Services = () => {
    const [activeTab, setActiveTab] = useState(0);

    const serviceCategories = [
        {
            id: 'spiritual',
            title: 'Spiritual Services',
            icon: <TempleBuddhist />,
            color: '#7B1E1E',
            services: [
                { title: 'Daily Darshan', desc: 'Morning & evening aarti', icon: <HistoryEdu /> },
                { title: 'Special Pujas', desc: 'Custom rituals', icon: <TempleBuddhist /> },
                { title: 'Bhajan Sessions', desc: 'Devotional singing', icon: <MusicNote /> },
            ]
        },
        {
            id: 'community',
            title: 'Community',
            icon: <Groups />,
            color: '#9D2C2C',
            services: [
                { title: 'Free Prasad', desc: 'Daily food distribution', icon: <RestaurantMenu /> },
                { title: 'Discourses', desc: 'Spiritual talks', icon: <Mic /> },
                { title: 'Meditation', desc: 'Guided sessions', icon: <Psychology /> },
            ]
        },
        {
            id: 'facilities',
            title: 'Facilities',
            icon: <Hotel />,
            color: '#C44536',
            services: [
                { title: 'Accommodation', desc: 'Devotee rooms', icon: <Hotel /> },
                { title: 'Library', desc: 'Spiritual books', icon: <LibraryBooks /> },
                { title: 'Community Hall', desc: 'Event space', icon: <Groups /> },
            ]
        },
    ];

    const upcomingEvents = [
        { date: '25 Jan', title: 'Makar Sankranti', time: '8:00 AM' },
        { date: '30 Jan', title: 'Weekly Bhajan', time: '7:00 PM' },
        { date: '5 Feb', title: 'Vasant Panchami', time: '6:00 AM' },
    ];

    return (
        <Box sx={{ overflow: "hidden" }}>
            {/* Hero Section */}
            <Box
                sx={{
                    minHeight: "70vh",
                    background: "linear-gradient(rgba(123, 30, 30, 0.9), rgba(244, 180, 0, 0.3)), url('https://images.unsplash.com/photo-1548438294-1f3d9a7308c9?q=80&w=2070')",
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
                            Divine Services
                        </Typography>
                        <Typography variant="h5" sx={{ mb: 5, opacity: 0.9 }}>
                            Spiritual services for peace, devotion, and growth
                        </Typography>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            endIcon={<ArrowForward />}
                            sx={{ px: 6, py: 2, fontSize: "1.1rem", borderRadius: 50 }}
                        >
                            Explore Services
                        </Button>
                    </motion.div>
                </Container>
            </Box>

            {/* Services Tabs */}
            <Box sx={{ py: 10, backgroundColor: "#FFF9F0" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 6, color: "#7B1E1E" }}>
                        Our Services
                    </Typography>

                    <Paper sx={{ p: 2, borderRadius: 4, mb: 6 }}>
                        <Tabs
                            value={activeTab}
                            onChange={(e, val) => setActiveTab(val)}
                            centered
                        >
                            {serviceCategories.map((cat, idx) => (
                                <Tab key={idx} label={cat.title} icon={cat.icon} />
                            ))}
                        </Tabs>
                    </Paper>

                    <Grid container spacing={4}>
                        {serviceCategories[activeTab].services.map((service, idx) => (
                            <Grid size={{ xs: 12, md: 4 }} key={idx}>
                                <motion.div
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card sx={{ p: 4, borderRadius: 3, height: "100%" }}>
                                        <Avatar sx={{ bgcolor: serviceCategories[activeTab].color, mb: 3 }}>
                                            {service.icon}
                                        </Avatar>
                                        <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
                                            {service.title}
                                        </Typography>
                                        <Typography color="text.secondary" sx={{ mb: 3 }}>
                                            {service.desc}
                                        </Typography>
                                        <Button
                                            variant="contained"
                                            sx={{ bgcolor: serviceCategories[activeTab].color }}
                                        >
                                            Book Now
                                        </Button>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Upcoming Events */}
            <Box sx={{ py: 10, bgcolor: "primary.main", color: "white" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 6 }}>
                        Upcoming Events
                    </Typography>
                    <Grid container spacing={4}>
                        {upcomingEvents.map((event, idx) => (
                            <Grid size={{ xs: 12, md: 4 }} key={idx}>
                                <Card sx={{ p: 3, borderRadius: 3, bgcolor: "rgba(255,255,255,0.1)" }}>
                                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                                        <CalendarToday sx={{ mr: 2, color: '#fff' }} />
                                        <Typography variant="h6" fontWeight="bold" color='#fff'>{event.date}</Typography>
                                    </Box>
                                    <Typography variant="h5" sx={{ mb: 1, color: '#fff' }}>{event.title}</Typography>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <AccessTime sx={{ mr: 1, fontSize: "small", color: '#fff' }} />
                                        <Typography color='#fff'>{event.time}</Typography>
                                    </Box>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Contact CTA */}
            <Box sx={{ py: 10, textAlign: "center" }}>
                <Container maxWidth="md">
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, color: "#7B1E1E" }}>
                        Book Your Service
                    </Typography>
                    <Typography variant="h5" sx={{ mb: 5, color: "text.secondary" }}>
                        Contact us for spiritual guidance and service bookings
                    </Typography>
                    <Grid container spacing={4} justifyContent="center">
                        <Grid item>
                            <Button
                                variant="contained"
                                color="primary"
                                size="large"
                                startIcon={<Phone />}
                                sx={{ px: 6, py: 2, borderRadius: 50 }}
                            >
                                Call Now
                            </Button>
                        </Grid>
                        <Grid item>
                            <Button
                                variant="outlined"
                                color="primary"
                                size="large"
                                startIcon={<Email />}
                                sx={{ px: 6, py: 2, borderRadius: 50 }}
                            >
                                Email Us
                            </Button>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default Services;