import { Box, Container, Typography, Stack } from "@mui/material";

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        backgroundColor: "black",
      }}
    >
      <Container>
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Typography
            sx={{
              color: "white",
              textAlign: "center",
              opacity: 0.7
            }}
          >
            © 2026 Car Rental System
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;