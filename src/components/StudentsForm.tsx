import { useState } from "react";
import type { Student } from "../types/Student";
import { createStudent } from "../services/studentService";
import { Box, Button, TextField, Typography } from "@mui/material";


interface Props{
    onStudentAdded: () => void
}

export function StundentForm({onStudentAdded}: Props){
    const [form, setForm] = useState<Student>({
        nome:"",
        idade: 0,
        morada:""
    })
 
    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ){
  setForm({...form, [e.target.name]: e.target.value})
    }

    async function handleSubmit(e: React.FocusEvent){
        e.preventDefault()
        await createStudent(form)
        onStudentAdded()
        setForm({
        nome:"",
        idade: 0,
        morada:""
    })
    }

    return(
        <Box component="form" onSubmit={handleSubmit} sx={{mb:4}}>
            <Typography variant="h6" gutterBottom>
                Cadastro de Estudante
            </Typography>

        <TextField
          label= "Nome"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          fullWidth
          required
        />

        <TextField
          label= "Idade"
          name="idade"
          value={form.idade}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          label= "Morada"
          name="morada"
          value={form.morada}
          onChange={handleChange}
          fullWidth
          required
        />

        <Button type="submit" variant="contained" sx={{mt:2}}>
            Cadastrar
        </Button>
        </Box>

    )


}

