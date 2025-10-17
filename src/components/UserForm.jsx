import { useState, useEffect } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { getUser, createUser, updateUser } from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function UserForm() {
    const [form, setForm] = useState({ name: "", email: "", role: "" });
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id && id !=="new"){
            getUser(id).then((res) => setForm(res.data));
        }
    }, [id]);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (id === "new") await createUser(form);
        else await updateUser(id, form);
        navigate("/");
    }

    return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ maxWidth: 400, margin: "auto" }}>
        <TextField label="Nombre" name="name" value={form.name} onChange={handleChange} required />
        <TextField label="Email" name="email" value={form.email} onChange={handleChange} required />
        <TextField label="Rol" name="role" value={form.role} onChange={handleChange} required />
        <Button type="submit" variant="contained" color="primary">
          {id === "new" ? "Crear" : "Actualizar"}
        </Button>
      </Stack>
    </form>
  );
}

