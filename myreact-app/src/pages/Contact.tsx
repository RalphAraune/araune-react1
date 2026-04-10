//mana
import Navbar from "../components/Navbar";
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Paper,
  Stack,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";

function Contact() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <Box
        sx={{
          height: { xs: "30vh", md: "40vh" },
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
            fontSize: "clamp(1.8rem,4vw,3rem)",
          }}
        >
          Contact Our Team
        </Typography>
      </Box>

      {/* CONTACT CARDS */}
      <Box sx={{ background: "#0f0f0f", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>

            {/* PHONE */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                sx={{
                  p: 3,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
                  },
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <PhoneIcon sx={{ color: "#FFC107" }} />
                  <Box>
                    <Typography fontWeight={600}>Phone</Typography>
                    <Typography fontSize={14}>+63 912 345 6789</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>

            {/* EMAIL */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                sx={{
                  p: 3,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
                  },
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <EmailIcon sx={{ color: "#FFC107" }} />
                  <Box>
                    <Typography fontWeight={600}>Email</Typography>
                    <Typography fontSize={14}>
                      support@carrental.com
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>

            {/* LOCATION */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                sx={{
                  p: 3,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
                  },
                }}
              >
                <Stack direction="row" spacing={2} alignItems="center">
                  <LocationOnIcon sx={{ color: "#FFC107" }} />
                  <Box>
                    <Typography fontWeight={600}>Location</Typography>
                    <Typography fontSize={14}>
                      Quezon City, Philippines
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>

            {/* SOCIAL */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                sx={{
                  p: 3,
                  background: "#1a1a1a",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <Typography mb={2} fontWeight={600}>
                  Follow Us
                </Typography>

                <Stack direction="row" spacing={2}>
                  <FacebookIcon sx={{ color: "#FFC107", cursor: "pointer" }} />
                  <InstagramIcon sx={{ color: "#FFC107", cursor: "pointer" }} />
                  <TwitterIcon sx={{ color: "#FFC107", cursor: "pointer" }} />
                </Stack>
              </Paper>
            </Grid>

          </Grid>
        </Container>
      </Box>

      {/* CONTACT FORM */}
      <Box sx={{ background: "#0f0f0f", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="md">
          <Paper
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 4,
              background: "#1a1a1a",
            }}
          >
            <Typography
              sx={{
                mb: 4,
                color: "white",
                fontWeight: 600,
                textAlign: "center",
                fontSize: "clamp(1.4rem,3vw,1.8rem)",
              }}
            >
              Send Us A Message
            </Typography>

            <Grid container spacing={3}>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Full Name"
                  fullWidth
                  sx={{
                    input: { color: "white" },
                    label: { color: "#aaa" },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  label="Email"
                  fullWidth
                  sx={{
                    input: { color: "white" },
                    label: { color: "#aaa" },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Subject"
                  fullWidth
                  sx={{
                    input: { color: "white" },
                    label: { color: "#aaa" },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Message"
                  multiline
                  rows={4}
                  fullWidth
                  sx={{
                    textarea: { color: "white" },
                    label: { color: "#aaa" },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    background: "#FFC107",
                    color: "#000",
                    fontWeight: 600,
                    borderRadius: "30px",
                    py: 1.5,
                    "&:hover": {
                      background: "#ffd54f",
                    },
                  }}
                >
                  Send Message
                </Button>
              </Grid>

            </Grid>
          </Paper>
        </Container>
      </Box>

      {/* MAP */}
      <Box sx={{ height: { xs: 300, md: 400 } }}>
        <iframe
          title="map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          src="https://maps.google.com/maps?q=Tagbilaran%20City&t=&z=13&ie=UTF8&iwloc=&output=embed"
        />
      </Box>
    </>
  );
}

export default Contact;