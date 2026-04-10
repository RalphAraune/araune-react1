import { useEffect, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";


interface User {
 id: number;
 name: string;
 email: string;
 role: string;
}


function UserIndex() {
 const navigate = useNavigate();
 const [user, setUser] = useState<User | null>(null);
 const [loading, setLoading] = useState(true);


 useEffect(() => {
   const storedUser = localStorage.getItem("user");
   if (storedUser) {
     const parsedUser = JSON.parse(storedUser);
     setUser(parsedUser);
   }
   setLoading(false);
 }, []);


 const handleLogout = () => {
   localStorage.removeItem("user");
   sessionStorage.removeItem("accessToken");
   setUser(null);
   navigate("/login"); // use navigate instead of window.location.href
 };


 if (loading) {
   return (
     <Box
       display="flex"
       justifyContent="center"
       alignItems="center"
       minHeight="80vh"
     >
       <Typography variant="h6">Loading...</Typography>
     </Box>
   );
 }


 if (!user) {
   navigate("/login");
   return null;
 }


 return (
   <Box
     display="flex"
     flexDirection="column"
     alignItems="center"
     justifyContent="center"
     minHeight="80vh"
     gap={3}
     textAlign="center"
     px={2}
   >
     <Typography variant="h4">
       Welcome, {user.name}! This is your dashboard.
     </Typography>


     <Button variant="contained" color="error" onClick={handleLogout}>
       Logout
     </Button>
   </Box>
 );
}


export default UserIndex;



