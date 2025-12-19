import { Container, Paper } from '@mui/material'
import { useState } from 'react'
import { StundentForm } from './components/StudentsForm'
import { StudentList } from './components/StudentsList'


function App() {
  const [refresh, setRefresh] = useState(0)

  return (
    <Container maxWidth="sm" sx={{mt:4}}>
      <Paper sx={{p:3}}>
        <StundentForm onStudentAdded={()=>setRefresh(refresh + 1)}/>
        <StudentList refresh={refresh}/>
      </Paper>
    </Container>
  )
}

export default App
