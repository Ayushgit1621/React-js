import {useState} from 'react'
import authService from '../appwrite/auth'
import {Link, useNavigate } from 'react-router-dom'
import {login} from '../store/authSlice'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import {Button, Input,Logo} from './index'

function Signup() {
    const navigate= useNavigate()
    const dispatch= useDispatch()
    const [error, setError]= useState()
    const {register, handleSubmit,formState: { errors },}= useForm()

    const signup= async(data)=>{
        console.log("2. SIGNUP FUNCTION RAN:", data);
        setError('')
        try{
            const session=await authService.createAccount(data)
            if(session){
                const userData= await authService.getCurrentUser()
                if(userData) dispatch(login(userData));
                navigate("/")
            }
        }
        catch(error){
            setError(error.message)
        }
    } 
  return (
    
    <div className='flex items-center justify-center'>
        <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
        <div className='mb-2 flex justify-center'>
            <span className='inline-block w-full max-w-[100px]'>
                <Logo width='100%'/>
            </span>
        </div>
        <h2 className='text-center text-2xl font-bold leading-tight'>Sign up to create account</h2>
        <p className='mt-2 text-center text-base text-black/60'>
        Already have an account?&nbsp;
        <Link to="/login" className='font-medium text-primary transition-all duration-200 hover:underline'>Sign In</Link>
        </p>
        {error && <p className='text-red-600 mt-8 text-center'>{error}</p> }
        <form onSubmit={handleSubmit(signup,(formErrors)=>console.log("Validation failed", formErrors))}>
            <div className='space-y-5'>
                <Input
                label="Full name:"
                placeholder="Enter your full name"
                {...register("name",{
                    required:true,
                    validate:{
                        matchPattern:(value)=>/^[A-Za-z\s]+$/.test(value)|| "Enter a valid name"}
                    })}/>
                    {errors.name && <p className='text-red-600 text-sm'>{errors.name.message}</p>}

                    <Input
                    label="Email:"
                    placeholder="Enter your email"
                    type="email"
                    {...register("email",{
                        required:true,
                        validate:{
                            matchPattern:(value)=>/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                "Email address must be a valid address",
                        }
                    })}
                    />
                    {errors.email && <p className='text-red-600 text-sm'>{errors.email.message}</p>}

                    <Input label="Password:" placeholder="Enter your password" 
                    type="password" 
                    {...register("password", { required: true,
                     validate: {
                    matchPattern: (value) =>/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value) ||
                    "Password must be at least 8 characters with uppercase, lowercase, number, and special character",
                }
                })}/>
                {errors.password && <p className='text-red-600 text-sm'>{errors.password.message}</p>}

                <Button type='submit' className='w-full' onClick={() => console.log("0. BUTTON CLICKED")}>Create Account</Button>

            </div>
        </form>
        </div>

    </div>
  )
}

export default Signup