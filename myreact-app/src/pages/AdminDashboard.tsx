import { useEffect, useState } from "react";
import UserIndex from "./users/Index";
import { useNavigate } from "react-router-dom";
import {
 Box,
 Typography,
 Button,
 Paper,
 Drawer,
 List,
 ListItem,
 ListItemText,
 ListItemButton,
 Dialog,
 DialogTitle,
 DialogContent,
 TextField,
 DialogActions,
 Table,
 TableHead,
 TableRow,
 TableCell,
 TableBody,
} from "@mui/material";

interface User {
 id: number;
 name: string;
 email: string;
 role: string;
}

interface Court {
 id: number;
 name: string;
 location: string;
}

export default function Dashboard() {

 const navigate = useNavigate();

 const [user, setUser] = useState<User | null>(null);
 const [loading, setLoading] = useState(true);

 const [courts, setCourts] = useState<Court[]>([]);
 const [open, setOpen] = useState(false);

 const [courtName, setCourtName] = useState("");
 const [courtLocation, setCourtLocation] = useState("");

/* ================================
   LOAD USER FROM LOCAL STORAGE
================================ */

 useEffect(() => {

   const storedUser = localStorage.getItem("user");
   const token = localStorage.getItem("token");

   if (!storedUser || !token) {
     navigate("/");
     return;
   }

   const parsedUser = JSON.parse(storedUser);

   setUser(parsedUser);
   setLoading(false);

 }, [navigate]);

/* ================================
   LOGOUT FUNCTION
================================ */

 const handleLogout = () => {

   localStorage.removeItem("user");
   localStorage.removeItem("token");
   sessionStorage.clear();

   setUser(null);

   navigate("/");

   window.location.reload();
 };

/* ================================
   ADD COURT
================================ */

 const handleAddCourt = () => {

   if (!courtName.trim() || !courtLocation.trim()) return;

   const newCourt: Court = {
     id: Date.now(),
     name: courtName,
     location: courtLocation,
   };

   setCourts([...courts, newCourt]);

   setCourtName("");
   setCourtLocation("");

   setOpen(false);
 };

/* ================================
   LOADING SCREEN
================================ */

 if (loading) {
   return (
     <Box display="flex" justifyContent="center" mt={10}>
       <Typography variant="h6">Loading...</Typography>
     </Box>
   );
 }

/* ================================
   NON ADMIN USERS
================================ */

 if (user?.role !== "admin") {
   return <UserIndex />;
 }

/* ================================
   ADMIN DASHBOARD
================================ */

 return (
   <Box display="flex">

{/* ================================
   SIDEBAR
================================ */}

     <Drawer variant="permanent" anchor="left">
       <Box sx={{ width: 220 }}>

         <Typography variant="h6" sx={{ p: 2 }}>
           PickleBall Admin
         </Typography>

         <List>

           <ListItem disablePadding>
             <ListItemButton>
               <ListItemText primary="Dashboard" />
             </ListItemButton>
           </ListItem>

           <ListItem disablePadding>
             <ListItemButton>
               <ListItemText primary="Courts" />
             </ListItemButton>
           </ListItem>

           <ListItem disablePadding>
             <ListItemButton onClick={handleLogout}>
               <ListItemText primary="Logout" />
             </ListItemButton>
           </ListItem>

         </List>

       </Box>
     </Drawer>

{/* ================================
   MAIN CONTENT
================================ */}

     <Box flex={1} p={4} ml={25}>

       <Typography variant="h4" mb={2}>
         Welcome, {user.name} 👋
       </Typography>

       <Typography mb={3}>
         Manage your courts below.
       </Typography>

       <Button
         variant="contained"
         onClick={() => setOpen(true)}
         sx={{ mb: 2 }}
       >
         Add Court
       </Button>

{/* ================================
   COURTS TABLE
================================ */}

       <Paper>

         <Table>

           <TableHead>

             <TableRow>
               <TableCell>ID</TableCell>
               <TableCell>Name</TableCell>
               <TableCell>Location</TableCell>
             </TableRow>

           </TableHead>

           <TableBody>

             {courts.length === 0 ? (

               <TableRow>
                 <TableCell colSpan={3} align="center">
                   No courts yet
                 </TableCell>
               </TableRow>

             ) : (

               courts.map((court) => (
                 <TableRow key={court.id}>
                   <TableCell>{court.id}</TableCell>
                   <TableCell>{court.name}</TableCell>
                   <TableCell>{court.location}</TableCell>
                 </TableRow>
               ))

             )}

           </TableBody>

         </Table>

       </Paper>

     </Box>

{/* ================================
   ADD COURT DIALOG
================================ */}

     <Dialog open={open} onClose={() => setOpen(false)}>

       <DialogTitle>Add Court</DialogTitle>

       <DialogContent>

         <TextField
           label="Court Name"
           fullWidth
           margin="dense"
           value={courtName}
           onChange={(e) => setCourtName(e.target.value)}
         />

         <TextField
           label="Location"
           fullWidth
           margin="dense"
           value={courtLocation}
           onChange={(e) => setCourtLocation(e.target.value)}
         />

       </DialogContent>

       <DialogActions>

         <Button onClick={() => setOpen(false)}>
           Cancel
         </Button>

         <Button
           variant="contained"
           onClick={handleAddCourt}
         >
           Save
         </Button>

       </DialogActions>

     </Dialog>

   </Box>
 );
}