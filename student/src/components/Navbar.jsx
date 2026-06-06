
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        
      <AppBar position="static">
        <Toolbar>
          
          <Link to='/Add'>
            <Button variant='contained' color='success'>ADD</Button> 
          </Link>&nbsp;&nbsp; 
          <Link to='/View'>
            <Button variant='contained' color='success'>VIEW</Button>  
          </Link>&nbsp;&nbsp;
          <Typography variant="" component="div" sx={{ flexGrow: 1, fontFamily: "Times New Roman" , fontWeight: "bold", fontSize: "30px", fontStyle: "" }}>
            STUDENT MANAGEMENT SYSTEM
          </Typography>
          <Button variant="contained" color="secondary">Login</Button>
        </Toolbar>
      </AppBar>
    
    </div>
  )
}

export default Navbar