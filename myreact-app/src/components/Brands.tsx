import { Box, Container, Typography, Stack } from "@mui/material";

const Brands: React.FC = () => {
  return (
    <Box sx={{ py: 8, background: "#141421" }}>
      <Container>
        <Typography
          variant="h4"
          textAlign="center"
          sx={{ color: "white", mb: 5 }}
        >
          Big Brand, Better Work
        </Typography>

        <Stack
          direction="row"
          justifyContent="center"
          spacing={6}
          flexWrap="wrap"
        >
          <img src="/brands/ford.png" height={40} />
          <img src="/brands/toyota.png" height={40} />
          <img src="/brands/bmw.png" height={40} />
          <img src="/brands/tesla.png" height={40} />
        </Stack>
      </Container>
    </Box>
  );
};

export default Brands;