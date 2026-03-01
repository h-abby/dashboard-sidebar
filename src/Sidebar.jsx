import React from 'react'
import Button from '@mui/material/Button'
import { MdDashboard } from "react-icons/md";
import { IoChevronForward } from "react-icons/io5";
import {Link} from 'react-router'
import { FaProductHunt } from "react-icons/fa";
import { FaCartArrowDown } from "react-icons/fa6";
import { MdMessage } from "react-icons/md";
import { IoNotifications } from "react-icons/io5";
import { IoSettingsSharp } from "react-icons/io5";
import { Context } from './App';



function Sidebar() {
  const myContext = React.useContext(Context)
  const [isProdOpen, setIsProdOpen] = React.useState(false);

  const rotateClickHandler = (e)=> {
    const button = e.target.closest('.MuiButtonBase-root');
    if (!button) return

    button.classList.toggle('rotate')
  }
  const activeBtnHandler = (e)=> {
    const activeButton = e.target.closest('.MuiButtonBase-root');
    const btns = document.querySelectorAll('.MuiButtonBase-root');

    if (!activeButton || !btns) return 

    for (let btn of btns) {
      btn.classList.remove('active');
      activeButton.classList.add('active')
    }
  }

  return (
    <div className={`${myContext.isHideSidebar? 'sidebar-wrapper hide' : 'sidebar-wrapper'}`}>
        <div className="sidebar">
            <ul>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                    <Link to='/'>
                      <Button 
                       startIcon={<MdDashboard/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Dashboard
                       </Button>
                    </Link>
                </li>
                  <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<IoNotifications/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Notifications
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                   <Link to='/'>
                      <Button                        
                       startIcon={<FaCartArrowDown/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Orders
                       </Button>
                   </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<MdMessage/>} 
                       endIcon={<IoChevronForward/>}
                      className='msgs'
                       >
                        Messages
                        <span className='msgs-count'>3</span>
                       </Button>
                   </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e); setIsProdOpen(!isProdOpen);activeBtnHandler(e)}}>
                      <Button                        
                       startIcon={<FaProductHunt/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Products
                       </Button>
                       <div className={`${isProdOpen?'submenu-wrapper open' :'submenu-wrapper'}`}>
                        <ul className="submenu">
                          <li>
                            <a href="#">Products List</a>
                          </li>
                          <li>
                            <a href="#">Products View</a>
                          </li>
                          <li>
                            <a href="#">Product Upload</a>
                          </li>
                        </ul>
                       </div>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<IoSettingsSharp/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Settings
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<FaCartArrowDown/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Orders
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<MdMessage/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Messages
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<IoNotifications/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Notifications
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<IoSettingsSharp/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Settings
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<MdMessage/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Messages
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<IoNotifications/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Notifications
                       </Button>
                  </Link>
                </li>
                <li onClick={(e)=>{rotateClickHandler(e);activeBtnHandler(e)}}>
                  <Link to='/'>
                      <Button                        
                       startIcon={<IoSettingsSharp/>} 
                       endIcon={<IoChevronForward/>}
                       >
                        Settings
                       </Button>
                  </Link>
                </li>
              
             
            </ul>
        </div>
    </div>
  )
}

export default Sidebar