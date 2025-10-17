import { useEffect, useState } from "react";
import { Table, TableHead, TableRow, TableCell, TableBody, IconButton, Stack, CircularProgress, Button } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import { getUsers, deleteUser }  from "../api";
import { Link } from "react-router-dom";

export default function UserTable() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        const res = await getUsers();
        setUsers(res.data);
        setLoading(false);
    };

    useEffect(() => { fetchData(); }, []);

    const handleDelete = async (id) => {
        await deleteUser(id);
        fetchData();
    }; 

    if (loading) return <CircularProgress />;

    return (
        <>
        <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/edit/new"
            sx= {{ mb: 2 }}
            >
                New User
            </Button>
            <Table>
             <TableHead>
                <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Rol</TableCell>
                    <TableCell>Acciones</TableCell>
                </TableRow>
                </TableHead>
                <TableBody>
                {users.map((u) => (
                    <TableRow key={u.id}>
                    <TableCell>{u.id}</TableCell>
                    <TableCell>{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.role}</TableCell>
                    <TableCell>
                        <Stack direction="row" spacing={1}>
                        <IconButton component={Link} to={`/edit/${u.id}`} color="primary">
                            <Edit />
                        </IconButton>
                        <IconButton onClick={() => handleDelete(u.id)} color="error">
                            <Delete />
                        </IconButton>
                        </Stack>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>

        </>
    );
}