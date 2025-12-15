import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import logo from '../assets/logo.png'; // Ensure the logo path is correct
import { Link } from 'react-router-dom';
import NewButton from './Button.jsx'; // Import the NewButton component
const pages = ['Home', 'About', 'Contact'];
function Navbar({ login, setLogin }) {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handleLogout = () => {  
    localStorage.clear('data')
    setLogin(false);
  }


  return (
    <AppBar className=' ' style={{ backgroundColor: 'rgb(96, 195, 210)', display: 'flex', justifyContent: 'center' }} position="static">
      <Container style={{ boxShadow: '0px  0px 50px  rgb(96, 165, 250)' }} className=' bg-black shadow-blue-400 text-gray-50' maxWidth="xl">
        <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }} disableGutters>
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <img className='' width={130} src={logo} alt="" />
          </Typography>

          <Box className='bg-blue-400' sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="medium"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="purple"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              backgroundColor='white'
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >

              <MenuItem onClick={handleCloseNavMenu}>
                <Link to="/"><NewButton name="Home" /></Link>
              {login &&  <Link to="/getorder"><NewButton name="Orders" /></Link>}
                <Link to="/portfolio"><NewButton name="Portfolio" /></Link>
                

              </MenuItem>

            </Menu>
          </Box>
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#app-bar-with-responsive-menu"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <img className='' width={150} src={logo} alt="" />
          </Typography>
          <Box sx={{ flexGrow: 0.5, display: { xs: 'none', md: 'flex' } }}>

            <Link to="/"><NewButton name="Home" /></Link>
          {login &&  <Link to="/getorder"><NewButton name="Orders" /></Link>}
            <Link to="/portfolio"><NewButton name="Portfolio" /></Link>
            


          </Box>
          {!login&&<Box sx={{ flexGrow: 0.1 }}>
            <Typography sx={{ textAlign: 'center' }}>
              <Link to="/login" >
                <NewButton name='login' />
              </Link>
            </Typography>
          </Box>}

          {login && <Box sx={{ flexGrow: 0.1 }}>
            <Typography sx={{ textAlign: 'center' }}>
              <button onClick={handleLogout} className='bg-blue-400  hover:text-white font-bold p-1 rounded-lg'>Logout</button>
            </Typography>
          </Box>}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default Navbar;
