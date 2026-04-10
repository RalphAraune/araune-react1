//mana
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Avatar,
} from "@mui/material";

import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import EmojiPeopleIcon from "@mui/icons-material/EmojiPeople";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import FlagIcon from "@mui/icons-material/Flag";

function About() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <Box
        sx={{
          height: { xs: "35vh", sm: "40vh", md: "45vh" },
          background:
            "linear-gradient(to right, rgba(0,0,0,.8), rgba(0,0,0,.5)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            color: "white",
            fontWeight: 700,
            fontSize: "clamp(2rem, 5vw, 3rem)",
          }}
        >
          About MR Rental
        </Typography>
      </Box>

      {/* COMPANY STORY */}
      <Box sx={{ background: "#0f0f0f", py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                sx={{
                  color: "white",
                  fontWeight: 700,
                  mb: 3,
                  fontSize: "clamp(1.5rem, 4vw, 2rem)",
                }}
              >
                Who We Are
              </Typography>

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.9,
                  mb: 2,
                  fontSize: { xs: "14px", md: "16px" },
                }}
              >
                MR Rental is a trusted car rental service dedicated to
                providing reliable and comfortable vehicles for travel,
                business trips, and daily transportation.
              </Typography>

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.9,
                  fontSize: { xs: "14px", md: "16px" },
                }}
              >
                Our goal is to make renting a car simple, affordable, and
                convenient. With a wide range of vehicles from SUVs to sedans
                and pickup trucks, we ensure every customer finds the perfect
                ride for their journey.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* MISSION & VISION */}
      <Box sx={{ background: "#121212", py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Paper
                sx={{
                  p: { xs: 3, md: 4 },
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <FlagIcon sx={{ color: "#FFC107", fontSize: 40 }} />
                  <Typography fontWeight={600} fontSize="1.4rem">
                    Our Mission
                  </Typography>
                </Stack>

                <Typography sx={{ mt: 2, color: "#aaa", lineHeight: 1.8 }}>
                  To provide reliable, affordable, and high-quality car
                  rental services while ensuring safety, comfort, and
                  customer satisfaction.
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper
                sx={{
                  p: { xs: 3, md: 4 },
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <WorkspacePremiumIcon
                    sx={{ color: "#FFC107", fontSize: 40 }}
                  />
                  <Typography fontWeight={600} fontSize="1.4rem">
                    Our Vision
                  </Typography>
                </Stack>

                <Typography sx={{ mt: 2, color: "#aaa", lineHeight: 1.8 }}>
                  To become one of the most trusted and innovative car
                  rental companies in the Philippines, known for excellent
                  service and modern technology.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* COMPANY STATS */}
      <Box sx={{ background: "#0f0f0f", py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            <Grid item xs={12} sm={6} md={4}>
              <Paper
                sx={{
                  p: 4,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <DirectionsCarIcon sx={{ color: "#FFC107", fontSize: 40 }} />
                <Typography variant="h4" mt={1} fontWeight={700}>
                  50+
                </Typography>
                <Typography color="#aaa">Vehicles Available</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Paper
                sx={{
                  p: 4,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <EmojiPeopleIcon sx={{ color: "#FFC107", fontSize: 40 }} />
                <Typography variant="h4" mt={1} fontWeight={700}>
                  1,000+
                </Typography>
                <Typography color="#aaa">Happy Customers</Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} sm={12} md={4}>
              <Paper
                sx={{
                  p: 4,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <WorkspacePremiumIcon sx={{ color: "#FFC107", fontSize: 40 }} />
                <Typography variant="h4" mt={1} fontWeight={700}>
                  5+
                </Typography>
                <Typography color="#aaa">Years Experience</Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* TEAM SECTION */}
      <Box sx={{ background: "#121212", py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Typography
            sx={{
              color: "white",
              textAlign: "center",
              mb: 6,
              fontWeight: 700,
              fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
            }}
          >
            Meet Our Team
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {["John Doe", "Maria Cruz", "David Santos"].map((name, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Paper
                  sx={{
                    p: 4,
                    background: "#1a1a1a",
                    color: "white",
                    textAlign: "center",
                    borderRadius: 3,
                  }}
                >
                  <Avatar
                    src={`https://i.pravatar.cc/150?img=${index + 5}`}
                    sx={{
                      width: 80,
                      height: 80,
                      mx: "auto",
                      mb: 2,
                    }}
                  />

                  <Typography fontWeight={600}>{name}</Typography>
                  <Typography fontSize={14} color="#aaa">
                    Customer Support
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </>
    
  );
  
}
<Footer />

export default About;