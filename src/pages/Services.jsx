import React, { useState } from 'react';
import {
    Box, Typography, Container, Grid, Card, Button,
    Avatar, Chip, Tabs, Tab, Paper, List, ListItem,
    ListItemIcon, ListItemText, CardMedia, Rating,
    Stack, Divider, IconButton, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, CardContent
} from "@mui/material";
import { motion } from "framer-motion";
import {
    TempleBuddhist, Psychology, Groups, RestaurantMenu,
    Hotel, LibraryBooks, Celebration, Mic, MusicNote,
    HistoryEdu, AccessTime, CheckCircle, CalendarToday,
    Phone, Email, ArrowForward, Wifi, AcUnit, Bathtub,
    KingBed, Tv, Security, LocalParking, Close,
    VerifiedUser, People, LocationOn
} from "@mui/icons-material";

const Services = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [bookingDialog, setBookingDialog] = useState(false);

    const serviceCategories = [
        {
            id: 'spiritual',
            title: 'Spiritual Services',
            icon: <TempleBuddhist />,
            color: '#4A6FA5',
            services: [
                { title: 'Daily Darshan', desc: 'Morning & evening aarti', icon: <HistoryEdu /> },
                { title: 'Special Pujas', desc: 'Custom rituals', icon: <TempleBuddhist /> },
                { title: 'Bhajan Sessions', desc: 'Devotional singing', icon: <MusicNote /> },
            ]
        },
        {
            id: 'community',
            title: 'Community Services',
            icon: <Groups />,
            color: '#3A7D34',
            services: [
                { title: 'Free Prasad', desc: 'Daily food distribution', icon: <RestaurantMenu /> },
                { title: 'Discourses', desc: 'Spiritual talks', icon: <Mic /> },
                { title: 'Meditation Classes', desc: 'Guided sessions', icon: <Psychology /> },
            ]
        },
        {
            id: 'accommodation',
            title: 'Accommodation',
            icon: <Hotel />,
            color: '#9D2C2C',
            services: [
                { title: 'Standard Rooms', desc: 'From ₹500/night', icon: <Hotel /> },
                { title: 'Deluxe Rooms', desc: 'Premium facilities', icon: <KingBed /> },
                { title: 'Family Suites', desc: 'Spacious stays', icon: <People /> },
            ]
        },
        {
            id: 'facilities',
            title: 'Other Facilities',
            icon: <LibraryBooks />,
            color: '#F4B400',
            services: [
                { title: 'Spiritual Library', desc: 'Books & scriptures', icon: <LibraryBooks /> },
                { title: 'Community Hall', desc: 'Event space', icon: <Groups /> },
                { title: 'Parking', desc: 'Secure parking', icon: <LocalParking /> },
            ]
        },
    ];

    const rooms = [
        {
            type: "Standard Room",
            price: "₹500 / night",
            description: "Simple, clean accommodation for devotees seeking peace",
            features: ["Single/Double Bed", "Attached Bathroom", "24/7 Hot Water", "Basic Amenities"],
            amenities: [<Wifi />, <Bathtub />, <Tv />],
            rating: 4.2,
            reviews: 45,
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2058"
        },
        {
            type: "Deluxe Room",
            price: "₹1000 / night",
            description: "Comfortable stay with premium facilities for spiritual retreat",
            features: ["King Size Bed", "AC Available", "Private Balcony", "Enhanced Amenities", "Room Service"],
            amenities: [<Wifi />, <AcUnit />, <Bathtub />, <Tv />, <RestaurantMenu />],
            rating: 4.7,
            reviews: 68,
            image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070"
        }
    ];

    const upcomingEvents = [
        { date: '25 Jan', title: 'Makar Sankranti', time: '8:00 AM' },
        { date: '30 Jan', title: 'Weekly Bhajan', time: '7:00 PM' },
        { date: '5 Feb', title: 'Vasant Panchami', time: '6:00 AM' },
    ];

    const handleBookNow = (room) => {
        setBookingDialog(true);
    };

    return (
        <Box sx={{ overflow: "hidden" }}>
            {/* Hero Section */}
            <Box
                sx={{
                    minHeight: "60vh",
                    background: "linear-gradient(rgba(74, 111, 165, 0.9), rgba(244, 180, 0, 0.3)), url('https://images.unsplash.com/photo-1548438294-1f3d9a7308c9?q=80&w=2070')",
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
                            Our Services & Facilities
                        </Typography>
                        <Typography variant="h5" sx={{ mb: 5, opacity: 0.9 }}>
                            Comprehensive services for spiritual growth and comfortable stay
                        </Typography>
                        <Button
                            variant="contained"
                            color="secondary"
                            size="large"
                            endIcon={<ArrowForward />}
                            sx={{ px: 6, py: 2, fontSize: "1.1rem", borderRadius: 50 }}
                        >
                            Explore All Services
                        </Button>
                    </motion.div>
                </Container>
            </Box>

            {/* Services Tabs */}
            <Box sx={{ py: 10, backgroundColor: "#F8F9FA" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 6, color: "#4A6FA5" }}>
                        Our Services
                    </Typography>

                    <Paper sx={{ p: 2, borderRadius: 4, mb: 6, boxShadow: 2 }}>
                        <Tabs
                            value={activeTab}
                            onChange={(e, val) => setActiveTab(val)}
                            centered
                            variant="scrollable"
                            scrollButtons="auto"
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
                                    <Card sx={{ p: 4, borderRadius: 3, height: "100%", boxShadow: 2 }}>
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

            {/* Accommodation Section */}
            <Box sx={{ py: 10, backgroundColor: "#FFF9F0" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 2, color: "#9D2C2C" }}>
                        Devotee Accommodation
                    </Typography>
                    <Typography variant="h5" sx={{ textAlign: "center", mb: 6, color: "text.secondary" }}>
                        Peaceful, clean rooms for your spiritual stay
                    </Typography>

                    <Grid container spacing={4}>
                        {rooms.map((room, index) => (
                            <Grid size={{ xs: 12, md: 6 }} key={index}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card sx={{ borderRadius: 3, overflow: "hidden", boxShadow: 3 }}>
                                        <Box sx={{ position: "relative", height: 250 }}>
                                            <CardMedia
                                                component="img"
                                                height="250"
                                                image={room.image}
                                                alt={room.type}
                                            />
                                            <Chip
                                                label={room.price}
                                                sx={{
                                                    position: "absolute",
                                                    top: 16,
                                                    right: 16,
                                                    backgroundColor: "#F4B400",
                                                    color: "white",
                                                    fontWeight: "bold",
                                                }}
                                            />
                                        </Box>
                                        <CardContent sx={{ p: 4 }}>
                                            <Typography variant="h5" fontWeight="bold" sx={{ mb: 1, color: "#9D2C2C" }}>
                                                {room.type}
                                            </Typography>
                                            <Typography color="text.secondary" sx={{ mb: 3 }}>
                                                {room.description}
                                            </Typography>
                                            <Box sx={{ mb: 3 }}>
                                                <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
                                                    Features:
                                                </Typography>
                                                <Stack spacing={1}>
                                                    {room.features.map((feature, idx) => (
                                                        <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                            <CheckCircle sx={{ color: "#9D2C2C", fontSize: "1rem" }} />
                                                            <Typography variant="body2">{feature}</Typography>
                                                        </Box>
                                                    ))}
                                                </Stack>
                                            </Box>
                                            <Button
                                                variant="contained"
                                                fullWidth
                                                onClick={() => handleBookNow(room)}
                                                sx={{
                                                    backgroundColor: "#9D2C2C",
                                                    py: 1.2,
                                                    fontWeight: "bold"
                                                }}
                                            >
                                                Book Accommodation
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Upcoming Events */}
            <Box sx={{ py: 10, bgcolor: "#4A6FA5", color: "white" }}>
                <Container maxWidth="lg">
                    <Typography variant="h2" sx={{ fontWeight: 800, textAlign: "center", mb: 6 }}>
                        Upcoming Events
                    </Typography>
                    <Grid container spacing={4}>
                        {upcomingEvents.map((event, idx) => (
                            <Grid size={{ xs: 12, md: 4 }} key={idx}>
                                <Card sx={{ p: 3, borderRadius: 3, bgcolor: "rgba(255,255,255,0.1)" }}>
                                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                                        <CalendarToday sx={{ mr: 2 }} />
                                        <Typography variant="h6" fontWeight="bold">{event.date}</Typography>
                                    </Box>
                                    <Typography variant="h5" sx={{ mb: 1 }}>{event.title}</Typography>
                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                        <AccessTime sx={{ mr: 1, fontSize: "small" }} />
                                        <Typography>{event.time}</Typography>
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
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, color: "#4A6FA5" }}>
                        Need Assistance?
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

            {/* Booking Dialog */}
            <Dialog
                open={bookingDialog}
                onClose={() => setBookingDialog(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="h5" fontWeight="bold" color="#4A6FA5">
                        Book Accommodation
                    </Typography>
                    <IconButton onClick={() => setBookingDialog(false)}>
                        <Close />
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <Typography sx={{ mb: 3 }}>
                        Please provide your details for accommodation booking
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Full Name" required />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Email" type="email" required />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Phone Number" required />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Check-in Date" type="date" InputLabelProps={{ shrink: true }} required />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField fullWidth label="Check-out Date" type="date" InputLabelProps={{ shrink: true }} required />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField fullWidth label="Number of Guests" type="number" required />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setBookingDialog(false)}>Cancel</Button>
                    <Button variant="contained" color="primary">Submit Booking Request</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Services;