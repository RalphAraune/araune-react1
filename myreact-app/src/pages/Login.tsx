import { useState, useEffect } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { motion } from "framer-motion";
import "../App.css";
import bgImage from "../assets/cr.jpg";
import logo from "../assets/logo.png";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function Login() {
  const navigate = useNavigate();

  /* READ URL PARAMETER */
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode");

  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    if (mode === "signup") {
      setIsSignUp(true);
    } else {
      setIsSignUp(false);
    }
  }, [mode]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => setShowPassword((prev) => !prev);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const endpoint = isSignUp
        ? "http://localhost:3000/users"
        : "http://localhost:3000/users/login";

      const payload = isSignUp
        ? { name, email, password, role: "user" }
        : { email, password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Something went wrong");
        setLoading(false);
        return;
      }

      const user = data.user || data;

      /* SAVE LOGIN DATA */
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(user));

      setSuccess(
        isSignUp
          ? "Account created successfully!"
          : "Logged in successfully!"
      );

      setEmail("");
      setPassword("");
      setName("");

      /* ROLE REDIRECTION */
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }

    } catch (err: any) {
      console.error("ERROR:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    "& label": { color: "#fff" },
    "& label.Mui-focused": { color: "#e8b725" },
    "& .MuiOutlinedInput-root": {
      color: "#fff",
      "& fieldset": {
        borderColor: "#fff",
      },
      "&:hover fieldset": {
        borderColor: "#ffb300",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#e8b725",
      },
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.6)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          width: "80%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          component="form"
          onSubmit={handleSubmit}
          elevation={0}
          sx={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: 420,
            p: 5,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            borderRadius: "16px",
            background: "rgba(20,20,20,0.9)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Box sx={{ mb: 2 }}>
            <Link to="/">
              <motion.img
                src={logo}
                alt="Company Logo"
                style={{ height: "6rem", cursor: "pointer" }}
                whileHover={{ scale: 1.1 }}
              />
            </Link>
          </Box>

          <Typography
            variant="h4"
            textAlign="center"
            fontWeight="bold"
            color="white"
          >
            {isSignUp ? "Create Account" : "Sign In"}
          </Typography>

          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          {isSignUp && (
            <TextField
              label="Full Name"
              fullWidth
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              sx={inputStyle}
            />
          )}

          <TextField
            label="Email Address"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={inputStyle}
          />

          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={inputStyle}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleTogglePassword}
                    sx={{ color: "#fff" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              mt: 1,
              background: "#e8b725",
              color: "#000",
              fontWeight: "bold",
              borderRadius: "30px",
              padding: "12px",
              "&:hover": { background: "#ffb300" },
            }}
          >
            {loading ? (
              <CircularProgress size={24} />
            ) : isSignUp ? (
              "Sign Up"
            ) : (
              "Sign In"
            )}
          </Button>

          <Typography
            sx={{ color: "#fff", cursor: "pointer", mt: 1 }}
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <span style={{ color: "#e8b725", fontWeight: "bold" }}>
                  Sign In
                </span>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <span style={{ color: "#e8b725", fontWeight: "bold" }}>
                  Sign Up
                </span>
              </>
            )}
          </Typography>
        </Paper>
      </motion.div>
    </Box>
  );
}