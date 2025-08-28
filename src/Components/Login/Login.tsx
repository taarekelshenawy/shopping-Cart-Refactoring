import { useState } from "react"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [userinfo,setUserinfo]=useState({
    username:'',
    password:'',
  })
  const navigate = useNavigate()
const storedUser = localStorage.getItem('registeredUser');
const user = storedUser ? JSON.parse(storedUser) : null;


  function Login(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(user){
      if(user.username === userinfo.username && user.password === userinfo.password){
        localStorage.setItem('user',JSON.stringify(user))
        navigate('/')
      }else{
        alert('not vaild')
      }
    }

  }
  return (
    <>
    <div className="section-form bg-primary" style={{width:"70%"}}>
        <h2 className="text-white">Login User</h2>
            <form onSubmit={Login}>
            <input type="text" placeholder="Enter User Name" id="userName"
             onChange={(e)=>setUserinfo((prev)=>{return {...prev,username:e.target.value}})}/>
            <input type="password" placeholder="Enter User password" id="password"
             onChange={(e)=>setUserinfo((prev)=>{return {...prev,password:e.target.value}})}/>
            <input type="submit" value="Sign In" id="signIn"/>

            Sign up Now? <Link to="/register" className="text-light">Register</Link>
     

            </form>
          
    </div>






      </>
  
  )
}
