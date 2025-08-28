import { Link } from 'react-router-dom';
import logo from '../images/navlogo.jpg';
import { useNavigate } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from 'react';
import { ShoppingContext } from '../Context/context';

export default function Navbar() {
  const storeduser = localStorage.getItem('user');
  const user = storeduser ? JSON.parse(storeduser) : null;
  const navigate = useNavigate();
  const {basket} = useContext(ShoppingContext);

  function Logout(){
    localStorage.removeItem("user");
    navigate('/')

  }

  return (
    <div >
     <header style={{background:"#2563eb",color:"#ffffff"}} >
      <div className="container">
        <div className="header-content d-flex  justify-content-between flex-wrap  align-items-center "
        style={{gap:"15px"}}
        >
            <Link to="/">
            <img
              src={logo}
              alt="Logo"
               style={{ width: "100px"}}
            />
            </Link>
        
              {user ?
              <div style={{fontSize:'25px',fontWeight:"bold"}}>
                <p>Welcome <span style={{color:"gold"}}>{user.username}</span></p>
              </div>
               :""}
   
     
              {
                user ?
                <>
                 <div style={{position:"relative"}}>
              <Link to="/cart"><FaShoppingCart style={{color:"white",fontSize:"40px"}}/></Link>
              <p style={{background:"white",width:"22px",
                height:"20px",borderRadius:"30px",color:"black",
                display:"flex",justifyContent:"center",alignItems:"center",position:"absolute",
                top:"0px",right:"-10px"
                }}>{basket.length}</p>
            </div>
                <button type="button" onClick={Logout}
                className="btn btn-danger" 
                style={{height:"40px"}}
                >Log Out</button>
                </>
                 
                    :
                      <nav className="d-flex justify-content-between align-items-center">
                          <ul id="links" className="mt-3">
                            <li><Link to="/login">Sign In</Link></li>
                            <li><Link to="/register">Sign up</Link></li>
                          </ul>
                      </nav>
                  
              }
    
        </div>
      </div>
    </header>
    </div>
  )
}
