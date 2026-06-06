import { Button, TextField } from '@mui/material'
import axios from 'axios'
import { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'


const Add = () => {

  const navigate=useNavigate();
  const {id} = useParams();

  const [form, setForm] = useState({
    Name: '',
    Age: 0,
    Dept: '',
    Mark: 0
  })

  //Load data if edit mode
  useEffect(()=>{
    if(id){
      axios.get(`http://localhost:3000/singlestudent/${id}`)
      .then((res)=>{
        setForm(res.data)
      })
      .catch((err)=>{
        console.log(err)
      })
    }
  },[id])

  let valueUpdate=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const submitInfo=()=>{
    if(id){
      //Update mode
      axios.put(`http://localhost:3000/studentupdation/${id}`,form)
      .then(()=>{
        navigate('/View')
      })
      .catch((err)=> console.log(err))
    }else{
      //Create Mode
          axios.post('http://localhost:3000/newstudent',form)
          .then(()=>{
              navigate('/View')
          })
          .catch((err)=>{
            console.log(err)
    })
  }
  }

  
  return (
    <div>
        <h3>{id ? "Update Student":"Enter Your Details"}</h3>
        <TextField label="Name" variant="outlined" type='text' focused name="Name" value={form.Name} onChange={valueUpdate}/><br /><br />
        <TextField label="Age" variant="outlined" type='number' focused name="Age" value={form.Age} onChange={valueUpdate}/><br /><br />
        <TextField label="Department" variant="outlined" type='text' focused name="Dept" value={form.Dept} onChange={valueUpdate}/><br /><br />
        <TextField label="Mark" variant="outlined" type='number' focused name="Mark" value={form.Mark} onChange={valueUpdate}/><br /><br />
        <Button variant='contained' color='success' onClick={submitInfo}>{id ? "UPDATE" : "SUBMIT"}</Button>
    </div>
  )
}

export default Add