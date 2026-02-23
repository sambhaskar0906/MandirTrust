import {
    Box,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    Stack,
    Divider,
    Container,
    Paper,
    Chip,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { styled } from "@mui/material/styles";
import heroVideo from "../assets/Video/herovideo.mp4";
import storyImg from "../assets/hero.jpg";

// Placeholder image URLs (replace with your actual images later)
const natureImg = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
const meditationImg = "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
const creativeImg = "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
const locationImg = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
const featuresImg = "https://images.unsplash.com/photo-1521334884684-d80222895322?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
const himalayasImg = "https://images.unsplash.com/photo-1508166466924-7c6c56df18f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";
const forestImg = "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80";

// Styled components for better visual appeal
const FloatingCard = styled(Card)(({ theme }) => ({
    position: "relative",
    overflow: "visible",
    "&::before": {
        content: '""',
        position: "absolute",
        top: -10,
        left: -10,
        right: -10,
        bottom: -10,
        background: `linear-gradient(135deg, ${theme.palette.primary.light}20, ${theme.palette.secondary.light}20)`,
        borderRadius: 24,
        zIndex: -1,
    },
}));

const GradientText = styled(Typography)(({ theme }) => ({
    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
}));

const Home = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    return (
        <>
            {/* ================= HERO WITH VIDEO ================= */}
            <Box
                sx={{
                    position: "relative",
                    height: { xs: "80vh", md: "90vh" },
                    overflow: "hidden",
                }}
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: "brightness(0.85)",
                    }}
                >
                    <source src={heroVideo} type="video/mp4" />
                </video>

                {/* Gradient Overlay */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.3) 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Container maxWidth="lg">
                        <Stack
                            spacing={2}
                            alignItems="center"
                            textAlign="center"
                            sx={{
                                position: "relative",
                                zIndex: 2,
                            }}
                        >
                            <Box>
                                <Chip
                                    label="A Sanctuary in the Himalayas"
                                    sx={{
                                        bgcolor: "rgba(255,255,255,0.15)",
                                        backdropFilter: "blur(10px)",
                                        color: "white",
                                        fontSize: "0.9rem",
                                        fontWeight: 500,
                                    }}
                                />
                            </Box>

                            <Typography
                                variant="h1"
                                sx={{
                                    color: theme.palette.secondary.light,
                                    fontWeight: 800,
                                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                                    letterSpacing: "-0.5px",
                                    textShadow: "0 4px 12px rgba(0,0,0,0.3)",
                                }}
                            >
                                PARILOK HILLS
                            </Typography>

                            <Typography
                                variant="body1"
                                sx={{
                                    color: '#fff',
                                    fontWeight: 300,
                                    fontSize: { xs: "1rem", md: "1.5rem" },
                                    maxWidth: 800,
                                }}
                            >
                                Where Earth Meets the Realm of Angels
                            </Typography>

                            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={4}>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    sx={{
                                        px: 6,
                                        py: 1.5,
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                    }}
                                >
                                    Book Your Stay
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    sx={{
                                        px: 6,
                                        py: 1.5,
                                        borderColor: "white",
                                        color: "white",
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                        "&:hover": {
                                            borderColor: theme.palette.secondary.light,
                                            backgroundColor: "rgba(255,255,255,0.1)",
                                        }
                                    }}
                                >
                                    Explore Experience
                                </Button>
                            </Stack>
                        </Stack>
                    </Container>
                </Box>

                {/* Scroll Indicator */}
                <Box
                    sx={{
                        position: "absolute",
                        bottom: 40,
                        left: "50%",
                        transform: "translateX(-50%)",
                        animation: "bounce 2s infinite",
                        "@keyframes bounce": {
                            "0%, 100%": { transform: "translateX(-50%) translateY(0)" },
                            "50%": { transform: "translateX(-50%) translateY(-10px)" },
                        },
                    }}
                >
                    <Box
                        sx={{
                            width: 30,
                            height: 50,
                            border: "2px solid rgba(255,255,255,0.5)",
                            borderRadius: 15,
                            display: "flex",
                            justifyContent: "center",
                            pt: 1,
                        }}
                    >
                        <Box
                            sx={{
                                width: 4,
                                height: 10,
                                bgcolor: "white",
                                borderRadius: 2,
                            }}
                        />
                    </Box>
                </Box>
            </Box>

            {/* ================= STORY SECTION ================= */}
            <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
                <Grid container spacing={6} alignItems="center">
                    {/* Image with decorative elements */}
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Box sx={{ position: "relative" }}>
                            <Box
                                component="img"
                                src={storyImg || himalayasImg}
                                alt="Parilok Story"
                                sx={{
                                    width: "100%",
                                    height: { xs: 300, md: 500 },
                                    objectFit: "cover",
                                    borderRadius: 4,
                                    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                                }}
                            />
                            {/* Decorative elements */}
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: -20,
                                    right: -20,
                                    width: 100,
                                    height: 100,
                                    background: `linear-gradient(135deg, ${theme.palette.primary.light}20, ${theme.palette.secondary.light}20)`,
                                    borderRadius: 4,
                                    zIndex: -1,
                                }}
                            />
                            <Chip
                                label="Sacred Land"
                                sx={{
                                    position: "absolute",
                                    bottom: 20,
                                    left: 20,
                                    bgcolor: "rgba(255,255,255,0.9)",
                                    backdropFilter: "blur(10px)",
                                    fontWeight: 600,
                                }}
                            />
                        </Box>
                    </Grid>

                    {/* Content */}
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Stack spacing={4}>
                            <Box>
                                <Chip
                                    label="The Story"
                                    color="primary"
                                    sx={{ mb: 2, fontWeight: 600 }}
                                />
                                <GradientText
                                    variant="h2"
                                    sx={{
                                        fontWeight: 800,
                                        fontSize: { xs: "2rem", md: "2.75rem" },
                                        mb: 2,
                                    }}
                                >
                                    Welcome to Parilok
                                </GradientText>
                            </Box>

                            <Typography variant="body1" sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
                                Hidden in the sacred folds of <strong>Khet Parvat, Tehri Garhwal</strong>,
                                Parilok is not just a destination — it is an experience of stillness,
                                creativity, and transcendence.
                            </Typography>

                            <Paper
                                elevation={0}
                                sx={{
                                    p: 3,
                                    bgcolor: "primary.light",
                                    borderLeft: `4px solid ${theme.palette.secondary.main}`,
                                    borderRadius: 2,
                                }}
                            >
                                <Typography variant="body1" sx={{ color: "white", fontStyle: "italic" }}>
                                    "Local folklore speaks of a place where celestial beings once descended,
                                    where silence carries wisdom and the mountains listen."
                                </Typography>
                            </Paper>

                            <Box>
                                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, color: "primary.dark" }}>
                                    This is a land where:
                                </Typography>

                                <Grid container spacing={2}>
                                    {[
                                        {
                                            text: "Thoughts slow down",
                                            icon: "🧘",
                                            color: theme.palette.primary.main
                                        },
                                        {
                                            text: "Creativity awakens",
                                            icon: "🎨",
                                            color: theme.palette.secondary.main
                                        },
                                        {
                                            text: "Silence becomes a guide",
                                            icon: "🌟",
                                            color: theme.palette.info.main
                                        },
                                    ].map((item, index) => (
                                        <Grid size={{ xs: 12, sm: 12, md: 4 }} key={index}>
                                            <FloatingCard>
                                                <CardContent sx={{ textAlign: "center", p: 3 }}>
                                                    <Typography variant="h3" sx={{ mb: 1 }}>
                                                        {item.icon}
                                                    </Typography>
                                                    <Typography
                                                        variant="body1"
                                                        sx={{
                                                            fontWeight: 600,
                                                            color: item.color
                                                        }}
                                                    >
                                                        {item.text}
                                                    </Typography>
                                                </CardContent>
                                            </FloatingCard>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>

                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                sx={{
                                    alignSelf: "flex-start",
                                    mt: 2,
                                    px: 4,
                                    py: 1.5,
                                }}
                            >
                                Discover the Experience →
                            </Button>
                        </Stack>
                    </Grid>
                </Grid>
            </Container>

            {/* ================= WHY PARILOK ================= */}
            <Box sx={{
                bgcolor: "background.default",
                py: { xs: 8, md: 12 },
                position: "relative",
                overflow: "hidden",
            }}>
                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "100%",
                        background: "radial-gradient(circle at 20% 50%, rgba(74, 111, 165, 0.05) 0%, transparent 50%)",
                    }}
                />

                <Container maxWidth="lg">
                    <Stack spacing={6} alignItems="center" textAlign="center">
                        <Box>
                            <Chip
                                label="Our Philosophy"
                                color="secondary"
                                sx={{ mb: 2, fontWeight: 600 }}
                            />
                            <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, color: "primary.dark" }}>
                                A Retreat for Mind, Soul & Art
                            </Typography>
                            <Typography variant="h5" sx={{ color: "text.secondary", maxWidth: 800 }}>
                                Parilok is envisioned as a slow-living, conscious retreat destination
                            </Typography>
                        </Box>

                        <Grid container spacing={4}>
                            {[
                                {
                                    title: "For Artists & Creatives",
                                    description: "Find inspiration in nature's canvas",
                                    icon: "🎨",
                                    image: creativeImg,
                                    color: theme.palette.primary.main
                                },
                                {
                                    title: "For Spiritual Seekers",
                                    description: "Meditate in sacred silence",
                                    icon: "🧘",
                                    image: meditationImg,
                                    color: theme.palette.secondary.main
                                },
                                {
                                    title: "For Nature Lovers",
                                    description: "Connect with pristine wilderness",
                                    icon: "🌿",
                                    image: natureImg,
                                    color: theme.palette.success.main
                                },
                                {
                                    title: "For Peace Seekers",
                                    description: "Escape the noise, find tranquility",
                                    icon: "🕊️",
                                    image: featuresImg,
                                    color: theme.palette.info.main
                                },
                            ].map((item, index) => (
                                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                                    <Card sx={{ height: "100%", position: "relative", overflow: "hidden" }}>
                                        <Box
                                            component="img"
                                            src={item.image}
                                            alt={item.title}
                                            sx={{
                                                width: "100%",
                                                height: 200,
                                                objectFit: "cover",
                                                filter: "brightness(0.7)",
                                            }}
                                        />
                                        <Box
                                            sx={{
                                                position: "absolute",
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                p: 3,
                                                background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
                                            }}
                                        >
                                            <Typography variant="h4" sx={{ mb: 1, color: "white" }}>
                                                {item.icon}
                                            </Typography>
                                            <Typography variant="h6" sx={{ color: "white", fontWeight: 600 }}>
                                                {item.title}
                                            </Typography>
                                            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
                                                {item.description}
                                            </Typography>
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Stack>
                </Container>
            </Box>

            {/* ================= EXPERIENCE HIGHLIGHTS ================= */}
            <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
                <Grid container spacing={6} alignItems="center">
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Stack spacing={4}>
                            <Box>
                                <Chip
                                    label="The Experience"
                                    sx={{
                                        mb: 2,
                                        bgcolor: theme.palette.info.light,
                                        color: theme.palette.info.dark,
                                        fontWeight: 600
                                    }}
                                />
                                <Typography variant="h2" sx={{ fontWeight: 800, mb: 3, color: "primary.dark" }}>
                                    Not a resort. A pause from the world.
                                </Typography>
                            </Box>

                            <List>
                                {[
                                    {
                                        icon: "🌄",
                                        title: "Meditate",
                                        desc: "Wake up to mist-covered mountains and practice mindfulness in natural silence."
                                    },
                                    {
                                        icon: "🎨",
                                        title: "Create",
                                        desc: "Let the landscape fuel your writing, painting, music, or ideas without distractions."
                                    },
                                    {
                                        icon: "📵",
                                        title: "Disconnect",
                                        desc: "Limited connectivity, no crowds, no chaos — just you and nature."
                                    },
                                    {
                                        icon: "👥",
                                        title: "Belong",
                                        desc: "Stay among like-minded souls who respect silence, art, and nature."
                                    },
                                ].map((item, index) => (
                                    <ListItem key={index} sx={{ px: 0, py: 2 }}>
                                        <ListItemIcon sx={{ minWidth: 50 }}>
                                            <Box
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: "50%",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    bgcolor: "primary.light",
                                                }}
                                            >
                                                <Typography variant="h5">
                                                    {item.icon}
                                                </Typography>
                                            </Box>
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={
                                                <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.dark" }}>
                                                    {item.title}
                                                </Typography>
                                            }
                                            secondary={
                                                <Typography variant="body1" color="text.secondary">
                                                    {item.desc}
                                                </Typography>
                                            }
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Stack>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Box sx={{ position: "relative" }}>
                            <Box
                                component="img"
                                src={locationImg}
                                alt="Parilok Location"
                                sx={{
                                    width: "100%",
                                    height: { xs: 300, md: 500 },
                                    objectFit: "cover",
                                    borderRadius: 4,
                                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                                }}
                            />
                            <Paper
                                sx={{
                                    position: "absolute",
                                    bottom: -20,
                                    right: -20,
                                    p: 3,
                                    maxWidth: 300,
                                    bgcolor: "white",
                                    borderRadius: 2,
                                    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                                }}
                            >
                                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: "primary.dark" }}>
                                    📍 Location
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Khet Parvat, Tehri District, Uttarakhand
                                </Typography>
                                <Typography variant="caption" display="block" sx={{ mt: 1, color: "text.secondary" }}>
                                    Nestled away from commercial tourism, accessible yet secluded
                                </Typography>
                            </Paper>
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            {/* ================= CTA SECTION ================= */}
            <Box
                sx={{
                    py: { xs: 8, md: 10 },
                    background: `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
                    color: "white",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "url('/pattern.svg')",
                        opacity: 0.1,
                    }}
                />

                <Container maxWidth="md">
                    <Stack spacing={4} alignItems="center" textAlign="center" position="relative" zIndex={1}>
                        <Typography variant="h2" sx={{ fontWeight: 800 }}>
                            Parilok Is For You If...
                        </Typography>

                        <Grid container spacing={2} sx={{ mb: 4 }}>
                            {[
                                "You believe silence is powerful",
                                "You create better away from crowds",
                                "You respect nature more than luxury",
                                "You seek experiences, not checklists",
                            ].map((item, index) => (
                                <Grid size={{ xs: 12, sm: 6 }} key={index}>
                                    <Paper
                                        sx={{
                                            p: 2,
                                            bgcolor: "rgba(255,255,255,0.1)",
                                            backdropFilter: "blur(10px)",
                                            border: "1px solid rgba(255,255,255,0.2)",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2,
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 8,
                                                height: 8,
                                                borderRadius: "50%",
                                                bgcolor: theme.palette.secondary.main,
                                            }}
                                        />
                                        <Typography variant="body1" sx={{ color: "white" }}>
                                            {item}
                                        </Typography>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>

                        <Typography variant="h3" sx={{ fontWeight: 300, fontStyle: "italic", mb: 2 }}>
                            "Not a Place You Visit. A Place You Remember."
                        </Typography>

                        <Stack direction={{ xs: "column", sm: "row" }} spacing={3}>
                            <Button
                                variant="contained"
                                color="secondary"
                                size="large"
                                sx={{
                                    px: 6,
                                    py: 1.5,
                                    fontSize: "1rem",
                                    fontWeight: 600,
                                }}
                            >
                                Book Your Spiritual Retreat
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                sx={{
                                    px: 6,
                                    py: 1.5,
                                    borderColor: "white",
                                    color: "white",
                                    fontSize: "1rem",
                                    fontWeight: 600,
                                    "&:hover": {
                                        borderColor: theme.palette.secondary.light,
                                        backgroundColor: "rgba(255,255,255,0.1)",
                                    }
                                }}
                            >
                                View Gallery
                            </Button>
                        </Stack>
                    </Stack>
                </Container>
            </Box>
        </>
    );
};

export default Home;