import React, { useState } from "react";
import {
    Box, Grid, Card, CardContent, Typography, Button,
    Container, Avatar, Chip, Stack, Dialog, DialogTitle,
    DialogContent, DialogActions, TextField, IconButton,
    Rating, Divider, Paper, List, ListItem, ListItemIcon,
    ListItemText, CardMedia, Tab, Tabs
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import {
    Hotel, Wifi, AcUnit, Restaurant, Bathtub,
    KingBed, Tv, Security, LocalParking, Phone,
    Email, Close, CheckCircle, Star, People,
    CalendarToday, ArrowForward, LocationOn,
    AccessTime, WhatsApp, VerifiedUser
} from "@mui/icons-material";

const Accommodation = () => {
    const [bookingDialog, setBookingDialog] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [activeTab, setActiveTab] = useState(0);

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
            amenities: [<Wifi />, <AcUnit />, <Bathtub />, <Tv />, <Restaurant />],
            rating: 4.7,
            reviews: 68,
            image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070"
        },
        {
            type: "Family Suite",
            price: "₹1500 / night",
            description: "Spacious accommodation for families and groups",
            features: ["2 Bedrooms", "Living Area", "Kitchenette", "Garden View", "Priority Service"],
            amenities: [<Wifi />, <AcUnit />, <Bathtub />, <Tv />, <Restaurant />, <LocalParking />],
            rating: 4.8,
            reviews: 32,
            image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2074"
        },
        {
            type: "Premium Suite",
            price: "₹2500 / night",
            description: "Luxury accommodation with spiritual ambiance",
            features: ["Master Bedroom + Living", "Private Meditation Space", "Premium Bathroom", "Garden Access", "24/7 Butler"],
            amenities: [<Wifi />, <AcUnit />, <Bathtub />, <Tv />, <Restaurant />, <Security />],
            rating: 4.9,
            reviews: 28,
            image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070"
        }
    ];

    const policies = [
        "Check-in: 12:00 PM | Check-out: 10:00 AM",
        "Advance booking recommended",
        "Photo ID proof required at check-in",
        "Vegetarian food only in premises",
        "No smoking/alcohol allowed",
        "Quiet hours: 10:00 PM to 6:00 AM"
    ];

    const handleBookNow = (room) => {
        setSelectedRoom(room);
        setBookingDialog(true);
    };

    const handleBookingSubmit = (e) => {
        e.preventDefault();
        // Handle booking submission
        alert(`Booking request submitted for ${selectedRoom.type}`);
        setBookingDialog(false);
    };

    return (
        <Box sx={{ overflow: "hidden" }}>
            {/* Hero Section */}
            <Box
                sx={{
                    minHeight: "60vh",
                    background: `
                        linear-gradient(rgba(123, 30, 30, 0.85), rgba(244, 180, 0, 0.3)),
                        url('https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2074')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    alignItems: "center",
                    color: "#fff",
                    position: "relative"
                }}
            >
                <Container maxWidth="lg">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: "2.5rem", md: "4rem" },
                                mb: 2,
                                textShadow: "2px 2px 8px rgba(0,0,0,0.3)"
                            }}
                        >
                            Devotee Accommodation
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 300,
                                maxWidth: 600,
                                mb: 4,
                                opacity: 0.9
                            }}
                        >
                            Peaceful, clean rooms for your spiritual stay
                        </Typography>
                        <Chip
                            icon={<Hotel />}
                            label="Experience Divine Peace"
                            sx={{
                                backgroundColor: "rgba(255,255,255,0.2)",
                                color: "white",
                                fontSize: "1.1rem",
                                py: 2,
                                px: 3
                            }}
                        />
                    </motion.div>
                </Container>
            </Box>

            {/* Rooms Grid */}
            <Box sx={{ py: 10, backgroundColor: "#FFF9F0" }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 800,
                            textAlign: "center",
                            mb: 2,
                            color: "#7B1E1E"
                        }}
                    >
                        Choose Your Accommodation
                    </Typography>
                    <Typography
                        variant="h5"
                        sx={{
                            textAlign: "center",
                            mb: 6,
                            color: "text.secondary"
                        }}
                    >
                        Comfortable stays designed for spiritual seekers
                    </Typography>

                    <Grid container spacing={4}>
                        {rooms.map((room, index) => (
                            <Grid size={{ xs: 12, md: 3 }} key={index}>
                                <motion.div
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <Card
                                        sx={{
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                            borderRadius: 3,
                                            overflow: "hidden",
                                            boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
                                            transition: "transform 0.3s",
                                            "&:hover": {
                                                transform: "translateY(-10px)",
                                                boxShadow: "0 25px 50px rgba(123, 30, 30, 0.15)"
                                            }
                                        }}
                                    >
                                        {/* Room Image */}
                                        <Box sx={{ position: "relative", height: 200 }}>
                                            <CardMedia
                                                component="img"
                                                height="200"
                                                image={room.image}
                                                alt={room.type}
                                            />
                                            {/* Price Tag */}
                                            <Chip
                                                label={room.price}
                                                sx={{
                                                    position: "absolute",
                                                    top: 16,
                                                    right: 16,
                                                    backgroundColor: "#F4B400",
                                                    color: "white",
                                                    fontWeight: "bold",
                                                    fontSize: "0.9rem"
                                                }}
                                            />
                                            {/* Rating */}
                                            <Box
                                                sx={{
                                                    position: "absolute",
                                                    bottom: 16,
                                                    left: 16,
                                                    backgroundColor: "rgba(255,255,255,0.9)",
                                                    px: 2,
                                                    py: 0.5,
                                                    borderRadius: 2,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 0.5
                                                }}
                                            >
                                                <Star sx={{ color: "#F4B400", fontSize: "1rem" }} />
                                                <Typography variant="body2" fontWeight="bold">
                                                    {room.rating} ({room.reviews})
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                            {/* Room Type */}
                                            <Typography
                                                variant="h5"
                                                fontWeight="bold"
                                                sx={{ mb: 1, color: "#7B1E1E" }}
                                            >
                                                {room.type}
                                            </Typography>

                                            {/* Description */}
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ mb: 3 }}
                                            >
                                                {room.description}
                                            </Typography>

                                            {/* Features */}
                                            <List dense sx={{ mb: 3 }}>
                                                {room.features.map((feature, idx) => (
                                                    <ListItem key={idx} disableGutters sx={{ py: 0.5 }}>
                                                        <ListItemIcon sx={{ minWidth: 30 }}>
                                                            <CheckCircle sx={{ color: "#7B1E1E", fontSize: "1rem" }} />
                                                        </ListItemIcon>
                                                        <ListItemText
                                                            primary={feature}
                                                            primaryTypographyProps={{ variant: 'body2' }}
                                                        />
                                                    </ListItem>
                                                ))}
                                            </List>

                                            {/* Amenities */}
                                            <Box sx={{ mb: 3 }}>
                                                <Typography variant="body2" fontWeight="medium" sx={{ mb: 1 }}>
                                                    Amenities:
                                                </Typography>
                                                <Stack direction="row" spacing={1}>
                                                    {room.amenities.map((icon, idx) => (
                                                        <Avatar
                                                            key={idx}
                                                            sx={{
                                                                width: 35,
                                                                height: 35,
                                                                backgroundColor: "rgba(123, 30, 30, 0.1)",
                                                                color: "#7B1E1E"
                                                            }}
                                                        >
                                                            {icon}
                                                        </Avatar>
                                                    ))}
                                                </Stack>
                                            </Box>

                                            {/* Book Button */}
                                            <motion.div
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <Button
                                                    variant="contained"
                                                    fullWidth
                                                    onClick={() => handleBookNow(room)}
                                                    sx={{
                                                        backgroundColor: "#7B1E1E",
                                                        "&:hover": { backgroundColor: "#9D2C2C" },
                                                        py: 1.2,
                                                        borderRadius: 2,
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    Book Now
                                                </Button>
                                            </motion.div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Info Section */}
            <Box sx={{ py: 10, backgroundColor: "#7B1E1E", color: "white" }}>
                <Container maxWidth="lg">
                    <Grid container spacing={6} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <Typography variant="h2" sx={{ fontWeight: 800, mb: 4 }}>
                                    Why Stay With Us?
                                </Typography>
                                <Stack spacing={3}>
                                    {[
                                        {
                                            icon: <VerifiedUser />,
                                            title: "Secure & Peaceful",
                                            desc: "24/7 security in serene spiritual environment"
                                        },
                                        {
                                            icon: <LocationOn />,
                                            title: "Prime Location",
                                            desc: "Adjacent to main temple, easy access to all rituals"
                                        },
                                        {
                                            icon: <People />,
                                            title: "Spiritual Community",
                                            desc: "Connect with fellow devotees and spiritual seekers"
                                        },
                                        {
                                            icon: <Restaurant />,
                                            title: "Satvik Food",
                                            desc: "Pure vegetarian meals available on request"
                                        }
                                    ].map((item, idx) => (
                                        <Box key={idx} sx={{ display: "flex", gap: 3 }}>
                                            <Avatar sx={{ backgroundColor: "#F4B400" }}>
                                                {item.icon}
                                            </Avatar>
                                            <Box>
                                                <Typography variant="h6" fontWeight="bold">
                                                    {item.title}
                                                </Typography>
                                                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                                    {item.desc}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    ))}
                                </Stack>
                            </motion.div>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <Paper
                                    sx={{
                                        p: 4,
                                        backgroundColor: "rgba(255,255,255,0.1)",
                                        backdropFilter: "blur(10px)",
                                        borderRadius: 3
                                    }}
                                >
                                    <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, color: '#fff' }}>
                                        Stay Policies
                                    </Typography>
                                    <List>
                                        {policies.map((policy, idx) => (
                                            <ListItem key={idx} disableGutters sx={{ py: 1 }}>
                                                <ListItemIcon sx={{ minWidth: 36 }}>
                                                    <CheckCircle sx={{ color: "#F4B400" }} />
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={policy}
                                                    primaryTypographyProps={{ variant: 'body2', color: '#fff' }}
                                                />
                                            </ListItem>
                                        ))}
                                    </List>
                                </Paper>
                            </motion.div>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Contact & Booking Section */}
            <Box sx={{ py: 10 }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 800,
                            textAlign: "center",
                            mb: 2,
                            color: "#7B1E1E"
                        }}
                    >
                        Need Assistance?
                    </Typography>
                    <Typography
                        variant="h5"
                        sx={{
                            textAlign: "center",
                            mb: 6,
                            color: "text.secondary"
                        }}
                    >
                        Our team is here to help you with your stay
                    </Typography>

                    <Grid container spacing={4}>
                        {[
                            {
                                icon: <Phone />,
                                title: "Call for Booking",
                                contact: "+91 98765 43210",
                                action: "Call Now",
                                color: "#7B1E1E"
                            },
                            {
                                icon: <WhatsApp />,
                                title: "WhatsApp Booking",
                                contact: "+91 87654 32109",
                                action: "Message on WhatsApp",
                                color: "#25D366"
                            },
                            {
                                icon: <Email />,
                                title: "Email Inquiry",
                                contact: "accommodation@ekankutiyamandir.org",
                                action: "Send Email",
                                color: "#9D2C2C"
                            },
                            {
                                icon: <LocationOn />,
                                title: "Visit Office",
                                contact: "Temple Premises, Room No. 5",
                                action: "Get Directions",
                                color: "#F4B400"
                            }
                        ].map((contact, idx) => (
                            <Grid size={{ xs: 12, md: 3 }} key={idx}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Card
                                        sx={{
                                            textAlign: "center",
                                            p: 4,
                                            borderRadius: 3,
                                            borderTop: `4px solid ${contact.color}`,
                                            height: "100%"
                                        }}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 70,
                                                height: 70,
                                                mx: "auto",
                                                mb: 3,
                                                backgroundColor: `${contact.color}15`,
                                                color: contact.color
                                            }}
                                        >
                                            {contact.icon}
                                        </Avatar>
                                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                                            {contact.title}
                                        </Typography>
                                        <Typography variant="body1" sx={{ mb: 3, color: "text.secondary" }}>
                                            {contact.contact}
                                        </Typography>
                                        <Button
                                            variant="outlined"
                                            sx={{
                                                borderColor: contact.color,
                                                color: contact.color,
                                                "&:hover": {
                                                    borderColor: contact.color,
                                                    backgroundColor: `${contact.color}10`
                                                }
                                            }}
                                        >
                                            {contact.action}
                                        </Button>
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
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
                {selectedRoom && (
                    <>
                        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Typography variant="h5" fontWeight="bold" color="#7B1E1E">
                                Book {selectedRoom.type}
                            </Typography>
                            <IconButton onClick={() => setBookingDialog(false)}>
                                <Close />
                            </IconButton>
                        </DialogTitle>
                        <form onSubmit={handleBookingSubmit}>
                            <DialogContent>
                                <Grid container spacing={3}>
                                    <Grid item xs={12}>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                                            <Avatar sx={{ backgroundColor: "#7B1E1E" }}>
                                                <Hotel />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="h6" fontWeight="bold">
                                                    {selectedRoom.type}
                                                </Typography>
                                                <Typography variant="body1" color="#F4B400" fontWeight="bold">
                                                    {selectedRoom.price}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Full Name"
                                            required
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Phone Number"
                                            required
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Email Address"
                                            type="email"
                                            required
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Check-in Date"
                                            type="date"
                                            required
                                            InputLabelProps={{ shrink: true }}
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            fullWidth
                                            label="Check-out Date"
                                            type="date"
                                            required
                                            InputLabelProps={{ shrink: true }}
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Number of Guests"
                                            type="number"
                                            required
                                            variant="outlined"
                                        />
                                    </Grid>
                                    <Grid item xs={12}>
                                        <TextField
                                            fullWidth
                                            label="Special Requests"
                                            multiline
                                            rows={3}
                                            variant="outlined"
                                        />
                                    </Grid>
                                </Grid>
                            </DialogContent>
                            <DialogActions sx={{ p: 3, pt: 0 }}>
                                <Button
                                    onClick={() => setBookingDialog(false)}
                                    sx={{ color: "text.secondary" }}
                                >
                                    Cancel
                                </Button>
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        sx={{
                                            backgroundColor: "#7B1E1E",
                                            "&:hover": { backgroundColor: "#9D2C2C" },
                                            px: 4
                                        }}
                                    >
                                        Confirm Booking
                                    </Button>
                                </motion.div>
                            </DialogActions>
                        </form>
                    </>
                )}
            </Dialog>
        </Box>
    );
};

export default Accommodation;