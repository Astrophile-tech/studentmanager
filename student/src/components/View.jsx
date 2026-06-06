import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material"
import axios from "axios"
import { useState } from "react"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"


const View = () => {
    const[student, setStudent]=useState([])

    const navigate = useNavigate();

    useEffect(()=>{
        axios.get('http://localhost:3000/')
        .then((res)=>{
            setStudent(res.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])

    const handleUpdate=(id)=>{
        navigate(`/Add/${id}`)
    }

    let handleDelete= async(id)=>{
       try{
        await axios.delete(`http://localhost:3000/studentremoval/${id}`)
        setStudent(prev=>prev.filter((val)=>val._id!==id))
       }
       catch(err){
        console.log(err)
       }
    }
  return (
    <div>
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell sx={{fontWeight: "bold"}}>Name</TableCell>
                        <TableCell sx={{fontWeight: "bold"}}>Age</TableCell>
                        <TableCell sx={{fontWeight: "bold"}}>Department</TableCell>
                        <TableCell sx={{fontWeight: "bold"}}>Mark</TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {student.map((val)=>(
                    <TableRow key={val._id}>
                        <TableCell>{val.Name}</TableCell>
                        <TableCell>{val.Age}</TableCell>
                        <TableCell>{val.Dept}</TableCell>
                        <TableCell>{val.Mark}</TableCell>
                        <TableCell><Button variant="contained" color="success" onClick={()=>handleUpdate(val._id)}>UPDATE</Button></TableCell>
                        <TableCell><Button variant="contained" color="error" onClick={()=>handleDelete(val._id)}>DELETE</Button></TableCell>
                    </TableRow>
                    ))}
                    
                </TableBody>
            </Table>
        </TableContainer>
    </div>
  )
}

export default View