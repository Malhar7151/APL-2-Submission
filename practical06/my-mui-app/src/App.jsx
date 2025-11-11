import { AppBar, Toolbar, Typography, Button, Grid, Card, CardContent, Container } from "@mui/material";

export default function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            React+Vite+MUI
          </Typography>
          <Button color="inherit">React</Button>
          <Button color="inherit">Vite</Button>
          <Button color="inherit">MUI</Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ mt: 5 }}>
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#1976d2" }}
        >
          Welcome to MUI App
        </Typography>

        <Typography variant="body1" align="center" sx={{ mb: 5 }}>
          Explore various components of MUI library
        </Typography>

        <Grid container spacing={3}>
          {/* About College */}
          <Grid item xs={12} md={4}>
            <Card sx={{ backgroundColor: "#e3f2fd", height: "100%" }}>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  About MUI
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  MUI is a React library which consist of number of styling components
                </Typography>
                <Button variant="contained">Learn More</Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Departments */}
          <Grid item xs={12} md={4}>
            <Card sx={{ backgroundColor: "#fff3e0", height: "100%" }}>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Components
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  AppBar, Toolbar, Typography, Button, Grid, Card, CardContent, Container.
                </Typography>
                <Button variant="contained" color="secondary">View All</Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Campus Life */}
          <Grid item xs={12} md={4}>
            <Card sx={{ backgroundColor: "#f1f8e9", height: "100%" }}>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Other Components 
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Avatar, Table,Tooltip, Alert, Dialog, Snackbar, App Bar, Tabs, and Breadcrumbs.
                </Typography>
                <Button variant="contained" color="success">Explore</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Achievements Section */}
        <Typography variant="h4" align="center" sx={{ mt: 7, mb: 3, fontWeight: "bold" }}>
          Our Achievements
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ backgroundColor: "#ede7f6" }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Top Placements
                </Typography>
                <Typography variant="body2">
                  Over 200+ students placed in top companies like TCS, Infosys, and Wipro every year.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card sx={{ backgroundColor: "#ffebee" }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Awards & Recognition
                </Typography>
                <Typography variant="body2">
                  Recognized as a Centre of Excellence for Innovation and ranked among the top 10 colleges in the region.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}
