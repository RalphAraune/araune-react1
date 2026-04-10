import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

type Car = {
  id: number;
  brand: string;
  model: string;
  image: string;
  pricePerDay: number;
};

const Cars = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await axios.get("http://localhost:3000/cars");
      setCars(res.data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>Available Cars</h1>

        {loading && <p>Loading cars...</p>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {cars.map((car) => (
            <div
              key={car.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#fff",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={car.image}
                alt={car.model}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <h3 style={{ marginTop: "10px" }}>
                {car.brand} {car.model}
              </h3>

              <p style={{ fontWeight: "bold", color: "#444" }}>
                ₱{car.pricePerDay} / day
              </p>

              <button
                style={{
                  marginTop: "10px",
                  padding: "10px 20px",
                  borderRadius: "20px",
                  border: "none",
                  background: "#FFC107",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Rent Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Cars;