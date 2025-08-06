import { useContext } from 'react'
import './Card.css'
import { ThemeContext } from '../../App'

function ProductCard ({ icon , title}){
    const {theme} = useContext(ThemeContext)
    return (
        <>
        <div className={`card ${theme}`}>
            <p className="icone">
               {icon}
            </p>
            <h2>{title}</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero quisquam, nam odit laudantium blanditiis nemo in autem unde exercitationem asperiores sint nisi quia obcaecati, id voluptas placeat, ad molestiae qui.</p>

        </div>
        </>
    )
}
export default ProductCard 