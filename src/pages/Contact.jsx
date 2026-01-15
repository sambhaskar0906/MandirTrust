import React, { useState } from 'react';
import {
    Box, Typography, Container, Grid, Card, CardContent,
    Button, Avatar, TextField, Paper, Stack, Divider,
    IconButton, Chip, Snackbar, Alert
} from "@mui/material";
import { motion } from "framer-motion";
import {
    LocationOn, Phone, Email, AccessTime, Send,
    WhatsApp, Facebook, Instagram, TempleBuddhist,
    MailOutline, PhoneInTalk, Place, Schedule
} from "@mui/icons-material";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setSnackbar({
            open: true,
            message: 'Your message has been sent successfully! We will contact you soon.',
            severity: 'success'
        });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const contactInfo = [
        {
            icon: <LocationOn sx={{ fontSize: 40 }} />,
            title: 'Visit Us',
            details: ['Ekankutiya Road, Spiritual Nagar', 'Varanasi, Uttar Pradesh 221001'],
            color: '#4A6FA5'
        },
        {
            icon: <Phone sx={{ fontSize: 40 }} />,
            title: 'Call Us',
            details: ['+91 98765 43210', '+91 87654 32109'],
            color: '#3A7D34'
        },
        {
            icon: <Email sx={{ fontSize: 40 }} />,
            title: 'Email Us',
            details: ['info@ekankutiyamandir.org', 'support@ekankutiyamandir.org'],
            color: '#F4B400'
        },
        {
            icon: <AccessTime sx={{ fontSize: 40 }} />,
            title: 'Temple Hours',
            details: ['6:00 AM - 12:00 PM', '4:00 PM - 9:00 PM'],
            color: '#2A4A7A'
        }
    ];

    const socialLinks = [
        { icon: <WhatsApp />, label: 'WhatsApp', color: '#25D366' },
        { icon: <Facebook />, label: 'Facebook', color: '#1877F2' },
        { icon: <Instagram />, label: 'Instagram', color: '#E4405F' }
    ];

    return (
        <Box sx={{ overflow: 'hidden' }}>
            {/* Hero Section */}
            <Box
                sx={{
                    minHeight: '60vh',
                    background: `
                        linear-gradient(rgba(74, 111, 165, 0.9), rgba(244, 180, 0, 0.4)),
                        url('https://images.unsplash.com/photo-1580137189272-c9379f8864fd?q=80&w=2070')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    color: '#fff',
                    position: 'relative'
                }}
            >
                {/* Animated Temple Silhouette */}
                <motion.div
                    animate={{
                        y: [-10, 10, -10],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        position: 'absolute',
                        right: '10%',
                        top: '20%',
                        fontSize: '200px',
                        color: 'rgba(255,255,255,0.1)'
                    }}
                >
                    <TempleBuddhist fontSize="inherit" />
                </motion.div>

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
                                fontSize: { xs: '2.5rem', md: '4rem' },
                                mb: 2,
                                textShadow: '2px 2px 8px rgba(0,0,0,0.3)',
                                color: 'white'
                            }}
                        >
                            Get in Touch
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 300,
                                maxWidth: 600,
                                mb: 4,
                                opacity: 0.9,
                                color: 'rgba(255,255,255,0.9)'
                            }}
                        >
                            Connect with us for spiritual guidance, service bookings, or any inquiries
                        </Typography>
                        <Chip
                            icon={<TempleBuddhist />}
                            label="We're here to serve you"
                            sx={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                fontSize: '1.1rem',
                                py: 2,
                                px: 3,
                                '& .MuiChip-icon': {
                                    color: '#F4B400'
                                }
                            }}
                        />
                    </motion.div>
                </Container>
            </Box>

            {/* Contact Information Cards */}
            <Box sx={{ py: 10, backgroundColor: '#F8F9FA' }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 800,
                            textAlign: 'center',
                            mb: 6,
                            color: '#4A6FA5'
                        }}
                    >
                        Contact Information
                    </Typography>

                    <Grid container spacing={4}>
                        {contactInfo.map((info, index) => (
                            <Grid size={{ xs: 12, md: 3 }} key={index}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <Card
                                        sx={{
                                            height: '100%',
                                            textAlign: 'center',
                                            p: 4,
                                            borderRadius: 3,
                                            backgroundColor: 'white',
                                            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                                            borderTop: `4px solid ${info.color}`,
                                            transition: 'transform 0.3s',
                                            '&:hover': {
                                                transform: 'translateY(-10px)',
                                                boxShadow: '0 20px 40px rgba(0,0,0,0.12)'
                                            }
                                        }}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 80,
                                                height: 80,
                                                mx: 'auto',
                                                mb: 3,
                                                backgroundColor: `${info.color}15`,
                                                color: info.color
                                            }}
                                        >
                                            {info.icon}
                                        </Avatar>
                                        <Typography
                                            variant="h5"
                                            fontWeight="bold"
                                            sx={{ mb: 3, color: info.color }}
                                        >
                                            {info.title}
                                        </Typography>
                                        {info.details.map((detail, idx) => (
                                            <Typography
                                                key={idx}
                                                variant="body1"
                                                sx={{ mb: 1, color: 'text.secondary' }}
                                            >
                                                {detail}
                                            </Typography>
                                        ))}
                                        {info.title === 'Call Us' && (
                                            <Button
                                                variant="contained"
                                                size="small"
                                                sx={{
                                                    mt: 2,
                                                    backgroundColor: info.color,
                                                    '&:hover': {
                                                        backgroundColor: info.color,
                                                        opacity: 0.9
                                                    }
                                                }}
                                            >
                                                Call Now
                                            </Button>
                                        )}
                                    </Card>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Contact Form & Map Section */}
            <Box sx={{ py: 10 }}>
                <Container maxWidth="lg">
                    <Grid container spacing={6}>
                        {/* Contact Form */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <Card
                                    sx={{
                                        p: 4,
                                        borderRadius: 3,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                        border: '1px solid rgba(74, 111, 165, 0.1)',
                                        backgroundColor: 'white'
                                    }}
                                >
                                    <Typography
                                        variant="h3"
                                        sx={{
                                            fontWeight: 700,
                                            mb: 1,
                                            color: '#4A6FA5'
                                        }}
                                    >
                                        Send Us a Message
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                                        Fill out the form below and we'll get back to you as soon as possible
                                    </Typography>

                                    <form onSubmit={handleSubmit}>
                                        <Grid container spacing={3}>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Your Name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    variant="outlined"
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Email Address"
                                                    name="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    variant="outlined"
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Phone Number"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    variant="outlined"
                                                />
                                            </Grid>
                                            <Grid item xs={12} sm={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Subject"
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                    variant="outlined"
                                                />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <TextField
                                                    fullWidth
                                                    label="Your Message"
                                                    name="message"
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    required
                                                    multiline
                                                    rows={4}
                                                    variant="outlined"
                                                />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <motion.div
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    <Button
                                                        type="submit"
                                                        variant="contained"
                                                        color="primary"
                                                        fullWidth
                                                        size="large"
                                                        endIcon={<Send />}
                                                        sx={{
                                                            py: 1.5,
                                                            fontSize: '1.1rem',
                                                            borderRadius: 2,
                                                            background: 'linear-gradient(135deg, #4A6FA5 0%, #6B8DC3 100%)'
                                                        }}
                                                    >
                                                        Send Message
                                                    </Button>
                                                </motion.div>
                                            </Grid>
                                        </Grid>
                                    </form>

                                    <Divider sx={{ my: 4 }} />

                                    {/* Social Media Links */}
                                    <Box>
                                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: '#4A6FA5' }}>
                                            Connect on Social Media
                                        </Typography>
                                        <Stack direction="row" spacing={2}>
                                            {socialLinks.map((social, index) => (
                                                <motion.div
                                                    key={index}
                                                    whileHover={{ scale: 1.1, y: -5 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <IconButton
                                                        sx={{
                                                            backgroundColor: `${social.color}15`,
                                                            color: social.color,
                                                            width: 60,
                                                            height: 60,
                                                            '&:hover': {
                                                                backgroundColor: `${social.color}25`
                                                            }
                                                        }}
                                                    >
                                                        {social.icon}
                                                    </IconButton>
                                                </motion.div>
                                            ))}
                                        </Stack>
                                    </Box>
                                </Card>
                            </motion.div>
                        </Grid>

                        {/* Map & Additional Info */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                            >
                                <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    {/* Map Container */}
                                    <Card
                                        sx={{
                                            flex: 1,
                                            borderRadius: 3,
                                            overflow: 'hidden',
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                            backgroundColor: 'white'
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                height: 300,
                                                backgroundImage: 'url(https://images.unsplash.com/photo-1588666309990-d68f08e3d4c6?q=80&w=2070)',
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center',
                                                position: 'relative'
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    right: 0,
                                                    bottom: 0,
                                                    background: 'linear-gradient(rgba(74, 111, 165, 0.1), rgba(244, 180, 0, 0.1))'
                                                }}
                                            />
                                            <Box
                                                sx={{
                                                    position: 'absolute',
                                                    bottom: 20,
                                                    left: 20,
                                                    backgroundColor: 'white',
                                                    p: 3,
                                                    borderRadius: 2,
                                                    maxWidth: 300,
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                            >
                                                <Typography variant="h6" fontWeight="bold" color="#4A6FA5">
                                                    <Place sx={{ verticalAlign: 'middle', mr: 1 }} />
                                                    Our Location
                                                </Typography>
                                                <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
                                                    Easily accessible from all parts of Varanasi
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <CardContent>
                                            <Button
                                                variant="outlined"
                                                color="primary"
                                                fullWidth
                                                sx={{
                                                    borderRadius: 2,
                                                    borderColor: '#4A6FA5',
                                                    color: '#4A6FA5',
                                                    '&:hover': {
                                                        borderColor: '#2A4A7A',
                                                        backgroundColor: 'rgba(74, 111, 165, 0.04)'
                                                    }
                                                }}
                                            >
                                                Get Directions
                                            </Button>
                                        </CardContent>
                                    </Card>

                                    {/* Quick Contact Card */}
                                    <Card
                                        sx={{
                                            p: 4,
                                            borderRadius: 3,
                                            backgroundColor: '#FFF9F0',
                                            border: '2px solid #F4B400'
                                        }}
                                    >
                                        <Typography variant="h5" fontWeight="bold" sx={{ mb: 3, color: '#4A6FA5' }}>
                                            Quick Contact
                                        </Typography>
                                        <Stack spacing={3}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar sx={{
                                                    bgcolor: '#4A6FA5',
                                                    color: 'white'
                                                }}>
                                                    <PhoneInTalk />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Emergency Contact
                                                    </Typography>
                                                    <Typography variant="h6" fontWeight="bold" color="#4A6FA5">
                                                        +91 98765 43210
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar sx={{
                                                    bgcolor: '#3A7D34',
                                                    color: 'white'
                                                }}>
                                                    <MailOutline />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        For Puja Bookings
                                                    </Typography>
                                                    <Typography variant="h6" fontWeight="bold" color="#3A7D34">
                                                        puja@ekankutiyamandir.org
                                                    </Typography>
                                                </Box>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                <Avatar sx={{
                                                    bgcolor: '#F4B400',
                                                    color: '#2C3E50'
                                                }}>
                                                    <Schedule />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Office Hours
                                                    </Typography>
                                                    <Typography variant="h6" fontWeight="bold" color="#F4B400">
                                                        9:00 AM - 6:00 PM
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Stack>
                                    </Card>
                                </Box>
                            </motion.div>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* FAQ/Help Section */}
            <Box sx={{ py: 10, backgroundColor: '#4A6FA5', color: 'white' }}>
                <Container maxWidth="lg">
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 800,
                            textAlign: 'center',
                            mb: 6,
                            color: 'white'
                        }}
                    >
                        Frequently Asked Questions
                    </Typography>

                    <Grid container spacing={4}>
                        {[
                            {
                                q: 'How can I book a special puja?',
                                a: 'You can book pujas through our website, by phone, or by visiting the temple office.'
                            },
                            {
                                q: 'What are the accommodation charges?',
                                a: 'We offer rooms starting from ₹500 per night. Please contact us for availability.'
                            },
                            {
                                q: 'Is online darshan available?',
                                a: 'Yes, we provide live darshan on our website during temple hours.'
                            },
                            {
                                q: 'How can I make a donation?',
                                a: 'Donations can be made online, via bank transfer, or at the temple.'
                            }
                        ].map((faq, index) => (
                            <Grid size={{ xs: 12, md: 6 }} key={index}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <Paper
                                        sx={{
                                            p: 3,
                                            backgroundColor: 'rgba(255,255,255,0.1)',
                                            borderRadius: 2,
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255,255,255,0.2)'
                                        }}
                                    >
                                        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                                            {faq.q}
                                        </Typography>
                                        <Typography variant="body1" sx={{ opacity: 0.9 }}>
                                            {faq.a}
                                        </Typography>
                                    </Paper>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Final CTA */}
            <Box sx={{ py: 10, textAlign: 'center', backgroundColor: '#F8F9FA' }}>
                <Container maxWidth="md">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                    >
                        <Avatar
                            sx={{
                                width: 100,
                                height: 100,
                                mx: 'auto',
                                mb: 4,
                                backgroundColor: '#F4B400',
                                color: '#2C3E50'
                            }}
                        >
                            <TempleBuddhist sx={{ fontSize: 50 }} />
                        </Avatar>
                        <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, color: '#4A6FA5' }}>
                            Visit Us Today
                        </Typography>
                        <Typography variant="h5" sx={{ mb: 5, color: 'text.secondary' }}>
                            Experience divine peace and spiritual guidance at Ekankutiya Mandir
                        </Typography>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    size="large"
                                    sx={{
                                        px: 6,
                                        py: 2,
                                        borderRadius: 2,
                                        background: 'linear-gradient(135deg, #4A6FA5 0%, #6B8DC3 100%)'
                                    }}
                                >
                                    Plan Your Visit
                                </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    size="large"
                                    sx={{
                                        px: 6,
                                        py: 2,
                                        borderRadius: 2,
                                        borderColor: '#4A6FA5',
                                        color: '#4A6FA5',
                                        '&:hover': {
                                            borderColor: '#2A4A7A',
                                            backgroundColor: 'rgba(74, 111, 165, 0.04)'
                                        }
                                    }}
                                >
                                    Download Brochure
                                </Button>
                            </motion.div>
                        </Stack>
                    </motion.div>
                </Container>
            </Box>

            {/* Snackbar for form submission */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
            >
                <Alert
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Contact;