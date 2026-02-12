import { Link } from 'react-router-dom';

function NavBar() {
    return(
        <nav style={{
            display: flex,
            gap: '1rem',
            padding: '12px',
            background: "#333",
        }}>
         <Link to="/"
         style= {{
             color: "white", textDecoration: "none"}}>Home</Link> 
             <Link to="/sobre"
         style= {{
             color: "white", textDecoration: "none"}}>Sobre</Link> 
        </nav>
       
            
            
        
    )
}

export default NavBar;