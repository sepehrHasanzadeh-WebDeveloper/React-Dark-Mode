
import './App.css'
import MyNavBar from './Components/MyNavbar/MyNavBar'
import { createContext, useState } from 'react'
import Cards from './Components/ProductCard/Cards'
export const ThemeContext = createContext()

function App() {
  const [theme , setTheme] = useState("light")

  return (
 <ThemeContext.Provider value={{theme , setTheme}}>
    <div className={`appContainer ${theme}`}>
     <MyNavBar />
    <Cards  />
   </div>
 </ThemeContext.Provider>
   
  )
}

export default App
