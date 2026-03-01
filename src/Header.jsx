import React from 'react'
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import { Badge, IconButton, ListItemIcon, Menu, MenuItem } from '@mui/material';
import { IoSearch } from "react-icons/io5";
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import { FaRegCircleUser } from "react-icons/fa6";
import userImg from '../src/assets/pp.jpg'
import { MdOutlinePersonAddAlt1 } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { IoMdLogOut } from "react-icons/io";
import MenuIcon from '@mui/icons-material/Menu';
import { Context } from './App';
import Divider from '@mui/material/Divider';


function Header() {
    const myContext = React.useContext(Context)
    const [anchorEl, setAnchorEl] = React.useState(null)
    const open = Boolean(anchorEl)
    const openHandler = (e)=> {
        setAnchorEl(e.currentTarget)
    }
    const closeHandler = ()=> {
        setAnchorEl(null)
    }
  
    
  return (
    <header>
            <div className="col-1">
                <a href="#">
                    Dashboard Sidebar
                </a>
            </div>
            <div className="col-2">
                <IconButton sx={{mr: 1}} onClick={()=> myContext.setIsHideSidebar(!myContext.isHideSidebar)}>
                    {myContext.isHideSidebar? <MenuIcon/> : <MenuOpenIcon/>}
                </IconButton>
                <div className='search-box'>
                  <IoSearch/>
                  <input
                   type='text'
                   placeholder='search here...'
                  />
                </div>
            </div>
            <div className="col-3">
                <IconButton sx={{mr:3}}>
                    <DarkModeOutlinedIcon/>
                </IconButton>
                <IconButton sx={{mr: 3}}>
                    <Badge badgeContent='3' sx={{color:'#eab01b'}}>
                        <EmailOutlinedIcon/>
                    </Badge>
                </IconButton>
                <ListItemButton sx={{ml:'30px'}} onClick={openHandler}>
                    <ListItemAvatar>
                        <Avatar src={userImg}/>
                    </ListItemAvatar>
                    <ListItemText primary='user' secondary='@user' sx={{
                        color:'#5e5d72',
                        '& .MuiListItemText-primary':{
                            fontWeight: 'bold',
                            fontSize:'18px'
                        },
                        '& .MuiListItemText-secondary':{
                            fontSize:'13px'
                        }
                        }}/>
                </ListItemButton>
                <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={closeHandler}
                slotProps={{
                    paper:{
                        sx:{ overflow:'visible',
                             backgroundColor:'#ffc5aa',
                            '&::before':{
                                content: '""',
                                display: 'block',
                                position: 'absolute',
                                top: 0,
                                right: 35,
                                width: 13,
                                height: 13,
                                bgcolor: '#ffc5aa',
                                transform: 'translateY(-50%) rotate(45deg)',
                                zIndex: 4,
                            }
                        }
                    }
                }}
                >
                    <MenuItem onClick={closeHandler}>
                      <ListItemIcon>
                        <MdOutlinePersonAddAlt1/>
                      </ListItemIcon>
                      Add account
                    </MenuItem>
                    <MenuItem onClick={closeHandler}>
                      <ListItemIcon>
                        <IoSettingsOutline/>
                      </ListItemIcon>
                      Settings
                    </MenuItem>
                    <Divider/>
                    <MenuItem onClick={closeHandler}>
                      <ListItemIcon>
                        <IoMdLogOut/>
                      </ListItemIcon>
                      Logout
                    </MenuItem>
                </Menu>
            </div>
    </header>
  )
}

export default Header
