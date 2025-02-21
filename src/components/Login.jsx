import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductService from '../services/ProductServices'
 
export const Login = (e) => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
 
    const login=(e)=>{
        e.preventDefault()
        const loginObj={username,password}
        console.log("login obj received from form...", loginObj)
 
        ProductService.login(loginObj).then(response => {
            console.log("Response from save product API ", JSON.stringify(response.data))
            console.log("Response from save product API ", JSON.stringify(response.status))
            if(response.status===200)
            navigate('/products')
            else
            navigate('/error')
    }).catch(error=>{console.log(error)
        navigate('/error')
    })}
  return (
    <div>
    {console.log("AddProduct rendered.....")}
    <div className='container'>
        <div className='card col-md-6 offset-md-3 offset-md-3'>
            <h2>Login Page</h2>
            <div className='card-body'>
                <form>
                    {/* username */}
                    <div className='form-group mb-2'>
                        <label className='form-label'>
                            Username
                        </label>
                        <input type='text' placeholder='Enter the username'
                            name='username' className='form-control' value={username}
                            onChange={(e) => { setUsername(e.target.value) }} />
                    </div>
                    {/* password */}
                    <div className='form-group mb-2'>
                        <label className='form-label'>
                            Password
                        </label>
                        <input type='text' placeholder='Enter the price'
                            name='password' className='form-control' value={password}
                            onChange={(e) => { setPassword(e.target.value) }} />
                    </div>
                 
                    {/* save button */}
                    <button className='btn btn-success' onClick={(e) => login(e)}>Login</button>
                </form>
            </div>
 
        </div>
    </div>
</div>
  )
}