import { Typography, Grid, Paper } from "@mui/material";

export default function Dashboard() {

 return (
   <div>

     <Typography variant="h4" mb={3}>
       Admin Dashboard
     </Typography>

     <Grid container spacing={3}>

       <Grid item xs={4}>
         <Paper sx={{ p: 3 }}>
           <Typography variant="h6">Total Cars</Typography>
           <Typography variant="h4">24</Typography>
         </Paper>
       </Grid>

       <Grid item xs={4}>
         <Paper sx={{ p: 3 }}>
           <Typography variant="h6">Total Bookings</Typography>
           <Typography variant="h4">58</Typography>
         </Paper>
       </Grid>

       <Grid item xs={4}>
         <Paper sx={{ p: 3 }}>
           <Typography variant="h6">Users</Typography>
           <Typography variant="h4">16</Typography>
         </Paper>
       </Grid>

     </Grid>

   </div>
 );
}