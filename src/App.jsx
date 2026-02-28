import Sidebar from "./Sidebar"
import React from 'react'
import Header from "./Header"
import './App.css'
import { Skeleton } from "@mui/material"
export const context = React.createContext()

function App() {
  const [isHideSidebar, setIsHideSidebar] = React.useState(false)
  const values = {
    isHideSidebar,
    setIsHideSidebar
  }

  return (
    <context.Provider value={values}>
     <Header/>
     <main className="content">
       <Sidebar/>
       <div className={`${isHideSidebar? 'right-side toggle' : 'right-side'}`}>
        <Skeleton
         variant="rectangular"
        />
        <Skeleton
         variant="rectangular"
        />
        <Skeleton
         variant="rectangular"
        />
        <Skeleton
         variant="rectangular"
        />
       </div>
     </main>
    </context.Provider>
  )
}

export default App
