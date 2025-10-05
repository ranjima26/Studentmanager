
import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Stack,
  TextField,
  Select,
  MenuItem,
  Box,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  FormControl,
  InputLabel,
} from '@mui/material';

function Steps() {

  const [userInput, setUserInput] = useState({
    studentName: "",
    grade: "",
    attendance: "",
    assignmentHistory: ""
  })

  const [records, setRecords] = useState(()=>{
     const saved = localStorage.getItem("studentRecords");
    return saved ? JSON.parse(saved) : [];
  })

  const [editIndex, setEditIndex] = useState(null)

  const [gradeFilter, setGradeFilter] = useState("")
  

  useEffect(() => {
    localStorage.setItem("studentRecords", JSON.stringify(records));
  }, [records]);

  const buttonalert = () => {
    if (!userInput.studentName || !userInput.grade || !userInput.attendance || !userInput.assignmentHistory) {
      alert(`please fill all the input fields!!.`)
      return;
    }
    if (editIndex !== null) {
      const updateRecords = [...records]
      updateRecords[editIndex] = userInput
      setRecords(updateRecords)
      setEditIndex(null)

    } else {
      setRecords([...records, userInput])
    }

    setUserInput({
      studentName: "",
      grade: "",
      attendance: "",
      assignmentHistory: ""

    })
  }


  const handleEdit = (index) => {
    setUserInput(records[index])
    setEditIndex(index)
  }

  const handleDelete = (index) => {
    const updateRecords = records.filter((student, i) => i !== index)
    setRecords(updateRecords)
    if (editIndex === index) {
      setUserInput({
        studentName: "",
        grade: "",
        attendance: "",
        assignmentHistory: ""

      })
      setEditIndex(null)
    }
  }

  const filteredRecords = gradeFilter ? records.filter((records) => records.grade === gradeFilter) : records;




  return (
    <Box
      sx={{
        textAlign: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        mt: 4 
      }}
    >
      <Container maxWidth="sm">
        <Typography variant="h4" align="center" gutterBottom>
          Track Your Progress
        </Typography>

        <Paper sx={{ p: 3 }}>
          <form>
            <Stack spacing={2}>
              <TextField value={userInput.studentName} onChange={(e) => setUserInput({ ...userInput, studentName: e.target.value })} name="studentName" label="Student Name" fullWidth />
              <FormControl>
                <InputLabel>Enter Grade</InputLabel>
                <Select value={userInput.grade} onChange={(e) => setUserInput({ ...userInput, grade: e.target.value })} name="grade" >
                  <MenuItem value="">Select Grade</MenuItem>
                  <MenuItem value="A">A</MenuItem>
                  <MenuItem value="B">B</MenuItem>
                  <MenuItem value="C">C</MenuItem>
                  <MenuItem value="D">D</MenuItem>
                </Select>
              </FormControl>
              <TextField
                value={userInput.attendance}
                onChange={(e) => setUserInput({ ...userInput, attendance: Number(e.target.value) })}
                label="Attendance (%)"
                name="attendance"
                type="number"
                fullWidth
              />
              <TextField
                label="Assignment History"
                name="assignmentHistory"
                value={userInput.assignmentHistory}
                onChange={(e) => setUserInput({ ...userInput, assignmentHistory: e.target.value })}
                multiline
                rows={4}
                fullWidth
              />
              <Button onClick={buttonalert} type='button' variant="contained" sx={{ backgroundColor: '#c1fac0ff', color: '#0e842eff', padding: '8px 24px', }}>Submit</Button>
            </Stack>
          </form>
        </Paper>


        <Paper sx={{ p: 2, mt: 5}}>
          <Typography variant="h6" gutterBottom>
            Student Records
          </Typography>

          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Filter by Grade</InputLabel>
            <Select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)} label="filter by Grade" >
              <MenuItem value="">All Grade</MenuItem>
              <MenuItem value="A">A</MenuItem>
              <MenuItem value="B">B</MenuItem>
              <MenuItem value="C">C</MenuItem>
              <MenuItem value="D">D</MenuItem>
            </Select>
          </FormControl>


       
        
              <Table >
                <TableHead>
                  <TableRow>
                    <TableCell>Sl No</TableCell>
                    <TableCell>Student Name</TableCell>
                    <TableCell>Grade</TableCell>
                    <TableCell>Attendance</TableCell>
                    <TableCell>Assignment History</TableCell>
                    <TableCell>Actions</TableCell>
    
    
                  </TableRow>
    
                </TableHead>
                <TableBody>
                  {filteredRecords.map((records, index) => (
                    <TableRow key={index}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{records.studentName}</TableCell>
                      <TableCell>{records.grade}</TableCell>
                      <TableCell>{records.attendance}</TableCell>
                      <TableCell>{records.assignmentHistory}</TableCell>
                      <TableCell>
    
                        <Button onClick={() => handleEdit(index)} variant="contained" sx={{ backgroundColor: '#feee0dff' }} >
                          Edit
                        </Button>
                        <Button onClick={() => handleDelete(index)} variant="contained" sx={{ mt: 2, backgroundColor: '#ed1831ff' }}>
                          Delete
                        </Button>
                      </TableCell>
    
    
                    </TableRow>
    
                  ))}
    
    
    
                </TableBody>
    
    
              </Table>
    
    
          
       
        </Paper>
      </Container>
    </Box>
  );
}

export default Steps;