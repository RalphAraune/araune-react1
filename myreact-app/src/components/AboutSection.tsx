
import { Box, Container, Typography, Grid, Button } from "@mui/material";
import carImage from "../assets/accccc.png";

const AboutSection = () => {
  return (
    <Box
     id="about"
      sx={{
        py: 8,
        background: "#0b0b0b",
        color: "white",
      }}
    >
      <Container maxWidth="lg">

        <Grid
          container
          spacing={12}
          alignItems="flex-start"
        >

          {/* LEFT SIDE - CAR IMAGE */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              display: "flex",
              alignItems: "flex-start"
            }}
          >
            <Box
              component="img"
              src={carImage}
              alt="car"
              sx={{
                width: "100%",
                maxWidth: "600px"
              }}
            />
          </Grid>
              
          {/* RIGHT SIDE - TEXT */}
          <Grid
            item
            xs={12}
            md={9}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              pt: 6
            }}
          >
            <Typography
              variant="h4"
              sx={{
                mb: 2,
                fontWeight: 600
              }}
            >
              About us
            </Typography>

            <Typography
              sx={{
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.8,
                mb: 3,
                maxWidth: "500px"
              }}
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Adipisicing egestas interdum semper at nisl turpis.
              Vulputate et semper pellentesque a sed risus.
            </Typography>

            <Button
              variant="contained"
              sx={{
                background: "#FFC107",
                color: "black",
                borderRadius: "25px",
                px: 4,
                fontWeight: 600,
                width: "fit-content",
                "&:hover": {
                  background: "#e6ac00"
                }
              }}
            >
              See More
            </Button>
          </Grid>

        </Grid>

      </Container>
    </Box>
  );
};

export default AboutSection;