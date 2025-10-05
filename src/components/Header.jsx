import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';

function Header() {
  return (
    <>

      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{bgcolor:'green'}}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <img src="https://www.vidyalayaschoolsoftware.com/webassets/images/call_action.svg" alt="" style={{width:"50px"}} />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              StudentManager
            </Typography>
            <Button color="inherit" >About Us</Button>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  )
}

export default Header