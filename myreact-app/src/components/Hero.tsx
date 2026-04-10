import { Box, Button, Container, Typography, Stack } from "@mui/material";
import heroImage from "../assets/1c.jpg"; // Replace with your car image
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const Hero = () => {
  return (
    <Box
      sx={{
        position: "inherit",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Box
        component="img"
        src={heroImage}
        alt="Premium car rental"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(0,0,0,.7), rgba(0,0,0,.4), transparent)",
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box maxWidth="600px">
          {/* <Box
            sx={{
              display: "inline-block",
              px: 2,
              py: 0.8,
              borderRadius: "20px",
              bgcolor: "#facc15",
              color: "#000",
              fontWeight: 500,
              fontSize: 14,
              mb: 3,
            }}
          >
            🚗 Rent Your Dream Car Today
          </Box> */}

          <Typography
            variant="h2"
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "40px",
              fontWeight: 500,
              mb: 1,
              lineHeight: 1,
              background:
                "linear-gradient(to right, #ffffff, #383838, #ffffff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Rent cars.
            <br />
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Playfair Display, serif",
              fontSize: "100px",
              fontWeight: 900,

              mb: 5,
              lineHeight: 1.2,
              background:
                "linear-gradient(to right, #f3f3f3, #464646, #e7e7e7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Easily
            <br />

          </Typography>

          <Typography
            variant="h6"
            sx={{
              fontFamily: "Playfair Display, serif",
              color: "white",
              mb: 4,
              fontSize: "20px",
              fontWeight: 400,
              lineHeight: 1.6,
            }}
          >
            Premium car rentals with instant booking, flexible pick-up/drop-off,
            and a fleet of luxury vehicles ready for your next adventure.
          </Typography>
          <br />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            {/* <Button
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.8,
                background: "linear-gradient(to right, #c3c3c3, #494949)",
                color: "white",
                "&:hover": {
                  background: "linear-gradient(to right, #282828, #9e9e9e)",
                },
              }}
            >
              Rent Now
            </Button> */}
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 6,
                py: 2,
                borderRadius: "30px",
                fontWeight: 600,
                fontSize: "14px",
                background: "#FFC107" ,
                // "linear-gradient(180deg,#FFD84D,#F4B400)",
                color: "#000",
                boxShadow: "0 6px 0 #b8860b",
                 
                textTransform: "uppercase",
                "&:hover": {
                  background: "linear-gradient(180deg,#FFD84D,#F4B400)",
                  transform: "translateY(2px)",
                  boxShadow: "0 4px 0 #b8860b",
                },
              }}
            >
              Rent Now
            </Button>


            {/* <Button
              variant="outlined"
              size="large"
              sx={{
                px: 4,
                py: 1.8,
                borderColor: "white",
                color: "white",
                backdropFilter: "blur(6px)",
                background: "rgba(255,255,255,0.08)",
                "&:hover": {
                  background: "rgba(255,255,255,0.2)",
                },
              }}
            >
              View Cars
            </Button> */}
          </Stack>
              <br />
          <Stack direction="row" spacing={5} flexWrap="wrap" sx={{ mt: 4 }}>
            {[
              {
                label: "50+ Cars",
                sub: "Luxury & Economy",
              },
              {
                label: "24/7 Service",
                sub: "Pick-up Anytime",
              },
              {
                label: "Instant Booking",
                sub: "Reserve in seconds",
              },
            ].map((item, i) => (
              <Stack key={i} direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    background: "linear-gradient(to right, #343434, #575757)",
                  }}
                >
                  {i === 0 && "🚗"}
                  {i === 1 && "⏰"}
                  {i === 2 && "⚡"}
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: "white",
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    {item.label}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    {item.sub}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;









// import { Box, Button, Container, Typography, Stack } from "@mui/material";


// import heroImage from "../assets/w.jpg";


// const Hero = () => {
//  return (
//    <Box
//      sx={{
//        position: "inherit",
//        minHeight: "100vh",
//        display: "flex",
//        alignItems: "center",
//        overflow: "hidden",
//      }}
//    >
//      <Box
//        component="img"
//        src={heroImage}
//        alt="Pickleball courts"
//        sx={{
//          position: "absolute",
//          inset: 0,
//          width: "100%",
//          height: "100%",
//          objectFit: "cover",
//        }}
//      />


//      <Box
//        sx={{
//          position: "absolute",
//          inset: 0,
//          background:
//            "linear-gradient(to right, rgba(0,0,0,.7), rgba(0,0,0,.4), transparent)",
//        }}
//      />


//      <Container
//        maxWidth="lg"
//        sx={{
//          position: "relative",
//          zIndex: 2,
//        }}
//      >
//        <Box maxWidth="600px">
//          <Box
//            sx={{
//              display: "inline-block",
//              px: 2,
//              py: 0.8,
//              borderRadius: "20px",
//              bgcolor: "#facc15",
//              color: "#000",
//              fontWeight: 500,
//              fontSize: 14,
//              mb: 3,
//            }}
//          >
//            🏓 Book Your Court Today
//          </Box>


//          <Typography
//            variant="h2"
//            sx={{
//              fontWeight: 800,
//              mb: 3,
//              lineHeight: 1.2,
//              background:
//                "linear-gradient(to right, #38bdf8, #3b82f6, #22c55e)",
//              WebkitBackgroundClip: "text",
//              WebkitTextFillColor: "transparent",
//            }}
//          >
//            Your Court.
//            <br />
//            Your Time.
//            <br />
//            Your Game.
//          </Typography>


//          <Typography
//            variant="h6"
//            sx={{
//              color: "white",
//              mb: 4,
//              fontWeight: 400,
//              lineHeight: 1.6,
//            }}
//          >
//            Seamless booking for the ultimate pickleball experience, where
//            premium courts, flexible scheduling, and a welcoming community of
//            players come together for every match you play.
//          </Typography>


//          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
//            <Button
//              variant="contained"
//              size="large"
//              sx={{
//                px: 4,
//                py: 1.8,
//                background: "linear-gradient(to right, #0e96b8, #5acde7)",
//                color: "white",
//                "&:hover": {
//                  background: "linear-gradient(to right, #0c84a0, #4fc3e0)",
//                },
//              }}
//            >
//              Book Now
//            </Button>


//            <Button
//              variant="outlined"
//              size="large"
//              sx={{
//                px: 4,
//                py: 1.8,
//                borderColor: "white",
//                color: "white",
//                backdropFilter: "blur(6px)",
//                background: "rgba(255,255,255,0.08)",
//                "&:hover": {
//                  background: "rgba(255,255,255,0.2)",
//                },
//              }}
//            >
//              View Courts
//            </Button>
//          </Stack>


//          <Stack direction="row" spacing={5} flexWrap="wrap">
//            {[
//              {
//                label: "8 Courts",
//                sub: "Indoor & Outdoor",
//              },
//              {
//                label: "6AM–10PM",
//                sub: "Daily Hours",
//              },
//              {
//                label: "Easy Booking",
//                sub: "Reserve in seconds",
//              },
//            ].map((item, i) => (
//              <Stack key={i} direction="row" spacing={2} alignItems="center">
//                <Box
//                  sx={{
//                    width: 40,
//                    height: 40,
//                    display: "flex",
//                    alignItems: "center",
//                    justifyContent: "center",
//                    borderRadius: 2,
//                    background: "linear-gradient(to right, #0e96b8, #5acde7)",
//                  }}
//                ></Box>


//                <Box>
//                  <Typography
//                    sx={{
//                      color: "white",
//                      fontWeight: 600,
//                      fontSize: 14,
//                    }}
//                  >
//                    {item.label}
//                  </Typography>
//                  <Typography
//                    sx={{
//                      fontSize: 12,
//                      color: "rgba(255,255,255,0.7)",
//                    }}
//                  >
//                    {item.sub}
//                  </Typography>
//                </Box>
//              </Stack>
//            ))}
//          </Stack>
//        </Box>
//      </Container>
//    </Box>
//  );
// };


// export default Hero;



