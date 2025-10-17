import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <AppBar position="static" color="secondary" sx={{ mb:3 }}>
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow:1 }}>
                    CRUD Dashboard
                </Typography>
                <Button color="inherit" component={Link} to="/">
                    Users
                </Button>
            </Toolbar>
        </AppBar>
    )
}