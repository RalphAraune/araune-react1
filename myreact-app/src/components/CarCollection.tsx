import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Grid
} from "@mui/material";

interface Car {
    name: string;
    image: string;
    price: string;
}

const cars: Car[] = [
    {
        name: "BMW X6",
        image: "src/assets/bmw.jpg", // ✅ Fixed image path
        price: "$70/day"
    },
    {
        name: "2019 Ford Fusion",
        image: "src/assets/ford.jpg", // ✅ Fixed image path
        price: "$70/day"
    },
    {
        name: "Hyundai",
        image: "src/assets/f.jpg",
        price: "$90/day"
    },
    {
        name: "Honda Civic",
        image: "src/assets/HONDA.jpg",
        price: "$85/day"
    },
    {
        name: "Tesla Model S",
        image: "src/assets/tesla.jpg",
        price: "$120/day"
    },
];

const CarCollection: React.FC = () => {
    return (
        <Box sx={{ py: 12, background: "#0b0b0b" }}>
            <Container maxWidth="lg">
                <Typography
                    variant="h4"
                    sx={{
                        color: "white",
                        fontWeight: 600,
                        mb: 2,
                        textAlign: 'center'
                    }}
                >
                    Book from our collection
                </Typography>

                <Typography
                    sx={{
                        color: "rgba(255,255,255,0.6)",
                        maxWidth: "500px",
                        mx: 'auto',
                        mb: 8,
                        textAlign: 'center'
                    }}
                >
                    Lorem ipsum dolor sit amet consectetur. Pharetra enim lectus semper
                    tempus euismod.
                </Typography>

                <Grid container spacing={8}>
                    {cars.map((car, index) => (
                        <Grid item xs={12} sm={6} md={3} key={car.name || index}>
                            <Card
                                sx={{
                                    background: "#111",
                                    borderRadius: "24px",
                                    border: "1px solid #2a2a2a",
                                    color: "white",
                                    height: 320,
                                    width: 335,
                                    p: 3,
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    transition: "0.3s all",
                                    cursor: "pointer",
                                    '&:hover': {
                                        transform: "translateY(-6px)",
                                        borderColor: "#FFC107",
                                        boxShadow: '0 20px 40px rgba(255,193,7,0.2)'
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        height: 180,
                                        width: "100%",
                                        borderRadius: "16px",
                                        overflow: "hidden",
                                        mb: 2
                                    }}
                                >
                                    <CardMedia
                                        component="img"
                                        image={car.image}
                                        alt={car.name}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover"
                                        }}
                                    />
                                </Box>

                                <CardContent sx={{ p: 0, flexGrow: 1 }}>
                                    <Typography
                                        sx={{
                                            color: "#FFC107",
                                            fontWeight: 600,
                                            fontSize: "18px",
                                            mb: 1,
                                            lineHeight: 1.2
                                        }}
                                    >
                                        {car.name}
                                    </Typography>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            mt: 'auto'
                                        }}
                                    >
                                        <Typography
                                            variant="h6"
                                            sx={{
                                                color: "white",
                                                fontWeight: 700,
                                                fontSize: '20px'
                                            }}
                                        >
                                            {car.price}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: "rgba(255,255,255,0.7)",
                                                fontSize: '14px'
                                            }}
                                        >
                                            Details →
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                <Box sx={{ textAlign: "center", mt: 8 }}>
                    <Button
                        variant="outlined"
                        sx={{
                            border: "2px solid #FFC107",
                            color: "#FFC107",
                            borderRadius: "30px",
                            px: 4,
                            py: 1.5,
                            fontSize: '16px',
                            fontWeight: 600,
                            textTransform: "none",
                            minWidth: 180,
                            '&:hover': {
                                background: "#FFC107",
                                color: "#000",
                                boxShadow: '0 10px 30px rgba(255,193,7,0.4)'
                            }
                        }}
                    >
                        See All Cars
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default CarCollection;