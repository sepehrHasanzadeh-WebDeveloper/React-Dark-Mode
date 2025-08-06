import { MdOutlineDarkMode , MdOutlineLightMode } from "react-icons/md";

import './MyNavBar.css'
import { useContext } from "react";
import { ThemeContext } from "../../App";

function MyNavBar () {
 const {theme , setTheme} = useContext(ThemeContext)
    const switchTheme =()=>{
        if (theme == "light"){
            setTheme("dark")
        }else {
            setTheme("light")
        }
    }
    return (
       
        <div className={`navbar ${theme}`}>
            <div onClick={switchTheme} className="icon">
            {theme == "light" ? (<MdOutlineLightMode size={45}/>) : (<MdOutlineDarkMode size={45}/>)}
            </div>
        </div>

    )
}
export default MyNavBar