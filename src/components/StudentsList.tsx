import { useEffect, useState } from "react"
import type { Student } from "../types/Student"
import { getStudents } from "../services/studentService"
import { List, ListItem, ListItemText, Paper, Typography } from "@mui/material"

interface Props{
    refresh : number
}

export function StudentList({refresh}:Props){
    const [students, setStudents] = useState<Student[]>([])

    useEffect(()=>{
        getStudents()
        .then(setStudents)
    }, [refresh])

    return(
        <Paper sx={{p:2}}>
            <Typography variant="h6" gutterBottom>
                Lista de Estudantes
            </Typography>

            <List>
                {students.map(student =>(
                    <ListItem key={student.id}>
                        <ListItemText
                           primary={student.nome}
                           secondary= {`Idade: ${student.idade} | Morada: ${student.morada}`}
                            />
                    </ListItem>
                )

                )}
            </List>
        </Paper>
    )
}