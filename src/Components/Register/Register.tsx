
import React, { useState } from "react"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

type userProps ={
     username:string,
    email:string,
    password:string,
 
}
export default function Register() {
  const [user,setUser]=useState<userProps>({
    username:'',
    email:'',
    password:'',
  })
  const navigate = useNavigate()

    function Register(e:React.FormEvent<HTMLFormElement>){
      e.preventDefault();
      if(user.username !== '' && user.email !== '' && user.password !== ''){
        navigate("/login")
        localStorage.setItem('registeredUser', JSON.stringify(user));
        
      }
      
      
    }
  return (

  
    <div>
        
    <section className="section-form bg-primary mt-2" style={{width:"70%"}}>
        <h2>Register User</h2>

        <form onSubmit={Register}>
            <input type="text" placeholder="Enter User Name" id="userName" onChange={(e)=>setUser((prev)=>{return {...prev,username:e.target.value}})} required  />
            <input type="email" placeholder="Enter User Email" id="email" onChange={(e)=>setUser((prev)=>{return {...prev,email:e.target.value}})} required  />
            <input type="password" placeholder="Enter User password" id="password" onChange={(e)=>setUser((prev)=>{return {...prev,password:e.target.value}})} required/>
            <input type="submit" value="Sign up" id="signUP"/>

            Have Already Account? <Link to="/login" className="text-light">Login</Link>
        </form>
    </section>
    </div>
  )
}
