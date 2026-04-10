import { Box, Container, Typography, Paper } from "@mui/material";
import Grid from "@mui/material/Grid";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import SecurityIcon from "@mui/icons-material/Security";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";

const features = [
    {
        title: "Best Price",
        desc: "Lorem ipsum dolor sit amet consectetur. Pharetra enim lectus semper tempus euismod.",
        icon: <EmojiEventsIcon />,
        highlight: false
    },
    {
        title: "Fast and Safe",
        desc: "Lorem ipsum dolor sit amet consectetur. Pharetra enim lectus semper tempus euismod.",
        icon: <SecurityIcon />,
        highlight: true
    },
    {
        title: "Experienced Drivers",
        desc: "Lorem ipsum dolor sit amet consectetur. Pharetra enim lectus semper tempus euismod.",
        icon: <AirlineSeatReclineNormalIcon />,
        highlight: false
    }
];

const Features = () => {
    return (
        <Box sx={{ py: 8, background: "#0b0b0b", color: "white" }}>
            <Container maxWidth="lg">

                {/* TITLE */}
                <Typography
                    variant="h4"
                    align="center"
                    sx={{ mb: 8, fontWeight: 600, fontFamily: "Playfair Display, serif",}}
                >
                    Why Choose MR RENTAL?
                </Typography>

                {/* FEATURES */}
                <Grid
                    container
                    spacing={4}
                    justifyContent="center"
                    alignItems="stretch"
                >
                    {features.map((item, index) => (
                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={4}
                            key={index}
                            sx={{
                                display: "flex",
                                justifyContent: "center"
                            }}
                        >
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 5,
                                    borderRadius: "22px",
                                    textAlign: "center",
                                    width: "100%",
                                    maxWidth: "340px",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    background: item.highlight ? "#FFC107" : "#111",
                                    color: item.highlight ? "black" : "white",
                                    border: item.highlight ? "none" : "1px solid #222",
                                    transition: "0.3s",
                                    "&:hover": {
                                        transform: "translateY(-6px)",
                                        boxShadow: item.highlight
                                            ? "0 10px 30px rgba(255,193,7,0.4)"
                                            : "0 10px 25px rgba(0,0,0,0.6)"
                                    }
                                }}
                            >

                                {/* ICON */}
                                <Box
                                    sx={{
                                        width: 70,
                                        height: 70,
                                        borderRadius: "50%",
                                        background: item.highlight ? "black" : "#FFC107",
                                        color: item.highlight ? "#FFC107" : "black",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: 32,
                                        mb: 3
                                    }}
                                >
                                    {item.icon}
                                </Box>

                                {/* TITLE */}
                                <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 600, mb: 2 }}
                                >
                                    {item.title}
                                </Typography>

                                {/* DESCRIPTION */}
                                <Typography
                                    sx={{
                                        fontSize: 14,
                                        lineHeight: 1.8,
                                        color: item.highlight
                                            ? "#222"
                                            : "rgba(255,255,255,0.6)"
                                    }}
                                >
                                    {item.desc}
                                </Typography>

                            </Paper>
                        </Grid>
                    ))}
                </Grid>

            </Container>
        </Box>
    );
};

export default Features;