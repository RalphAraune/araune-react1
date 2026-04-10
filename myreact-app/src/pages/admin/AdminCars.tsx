import { useEffect, useState } from "react";
import axios from "axios";

import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Stack,
  CircularProgress
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

interface Car {
  id: number;
  brand: string;
  model: string;
  category: string;
  pricePerDay: number;
  image: string;
  available: boolean;
}

export default function AdminCars() {

  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const [open, setOpen] = useState(false);

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState<number | "">("");

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  /* FETCH CARS */

  const fetchCars = async () => {
    try {

      const res = await axios.get("http://localhost:3000/cars");

      setCars(res.data);
      setLoading(false);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  /* IMAGE SELECT */

  const handleImage = (e: any) => {

    const file = e.target.files[0];

    if (file) {

      setImage(file);
      setPreview(URL.createObjectURL(file));

    }
  };

  /* ADD CAR */

  const addCar = async () => {

    if (!brand || !model || !price) {
      alert("Please fill required fields");
      return;
    }

    try {

      setAdding(true);

      const formData = new FormData();

      formData.append("brand", brand);
      formData.append("model", model);
      formData.append("category", category);
      formData.append("pricePerDay", String(price));
      formData.append("available", "true");

      if (image) {
        formData.append("image", image);
      }

      const res = await axios.post(
        "http://localhost:3000/cars",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      /* instantly update list */

      setCars((prev) => [...prev, res.data]);

      alert("Car Added Successfully!");

      /* reset form */

      setBrand("");
      setModel("");
      setCategory("");
      setPrice("");
      setImage(null);
      setPreview("");

      setOpen(false);

      setAdding(false);

    } catch (error) {

      console.error(error);
      setAdding(false);

    }
  };

  return (

    <Box sx={{ color: "#fff" }}>

      {/* HEADER */}

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
        flexWrap="wrap"
        gap={2}
      >

        <Typography variant="h4" fontWeight={700}>
          Cars Dashboard
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            background: "#FFC107",
            color: "#000",
            fontWeight: 700,
            px: 3,
            "&:hover": {
              background: "#ffd54f"
            }
          }}
        >
          Add Car
        </Button>

      </Stack>

      {/* CAR LIST */}

      {loading ? (

        <Box textAlign="center" mt={5}>
          <CircularProgress />
        </Box>

      ) : (

        <Grid container spacing={3}>

          {cars.map((car) => (

            <Grid item xs={12} sm={6} md={4} key={car.id}>

              <Card
                sx={{
                  background: "#111",
                  borderRadius: 3,
                  color: "#fff",
                  overflow: "hidden",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "scale(1.03)"
                  }
                }}
              >

                <CardMedia
                  component="img"
                  height="180"
                  image={`http://localhost:3000/${car.image}`}
                />

                <CardContent>

                  <Typography variant="h6" fontWeight={600}>
                    {car.brand} {car.model}
                  </Typography>

                  <Typography color="gray">
                    {car.category}
                  </Typography>

                  <Typography mt={1} fontWeight={600}>
                    ₱{car.pricePerDay} / day
                  </Typography>

                  <Chip
                    label={car.available ? "Available" : "Booked"}
                    sx={{
                      mt: 2,
                      background: car.available
                        ? "#4CAF50"
                        : "#F44336",
                      color: "#fff"
                    }}
                  />

                </CardContent>

              </Card>

            </Grid>

          ))}

        </Grid>

      )}

      {/* ADD CAR MODAL */}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >

        <DialogTitle>Add New Car</DialogTitle>

        <DialogContent>

          <Stack spacing={2} mt={2}>

            <TextField
              label="Brand"
              fullWidth
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            />

            <TextField
              label="Model"
              fullWidth
              value={model}
              onChange={(e) => setModel(e.target.value)}
            />

            <TextField
              label="Category"
              fullWidth
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <TextField
              label="Price / Day"
              type="number"
              fullWidth
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />

            {/* IMAGE UPLOAD */}

            <Button
              variant="outlined"
              component="label"
            >
              Upload Car Image
              <input
                hidden
                type="file"
                accept="image/*"
                onChange={handleImage}
              />
            </Button>

            {/* IMAGE PREVIEW */}

            {preview && (

              <img
                src={preview}
                style={{
                  width: "100%",
                  borderRadius: "10px"
                }}
              />

            )}

            {/* ADD BUTTON */}

            <Button
              variant="contained"
              onClick={addCar}
              disabled={adding}
              sx={{
                background: "#FFC107",
                color: "#000",
                fontWeight: 700,
                "&:hover": {
                  background: "#ffd54f"
                }
              }}
            >
              {adding ? "Adding..." : "Add Car"}
            </Button>

          </Stack>

        </DialogContent>

      </Dialog>

    </Box>
  );
}