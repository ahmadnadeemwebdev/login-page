import React from 'react'
import { useState } from 'react'

const AuthFoam = () => {
  const[islogin,setIslogin] = useState(true)
  return (
  <div className='container'>
<div className="foam-container">
  <div className="foam-toggle">
    <button className={islogin ? 'active' : "" } onClick={()=> setIslogin(true)} >Login</button>
        <button className={!islogin ? 'active' : ""  } onClick={()=> setIslogin(false)} >Sign up</button>

  </div>
  {islogin ? <>
  <div className="foam">
    <h2>Login Foam</h2>
    <input type="text"placeholder='Email' />
        <input type="text"placeholder='Password'
         />
<a href="#">Forget Password?</a>
<button>Login</button>
<p>Not amember? <a href="#" onClick={()=> setIslogin(false)} >Signup</a></p>
  </div>
  </>:<>
    <div className="foam">

   <h2>Signup Foam</h2>
    <input type="text"placeholder='Email' />
        <input type="text"placeholder='Password' />
        <input type="text"placeholder='Confirm Password' />
<button>Sign up</button>

</div>
        
  </>}
</div>
  </div>
  )
}

export default AuthFoam