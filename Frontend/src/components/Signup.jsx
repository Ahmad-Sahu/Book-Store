import React from 'react'
import { Link } from 'react-router-dom'
import Login from "./Login"
//import Signup from "./Signup"
import { useForm } from "react-hook-form";


function Signup() {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = data => {
        console.log("Login Data:", data);
    };
    return (
        <>
            <div>
                <div className="flex h-screen items-center justify-center text-black  ">
                    <div className=" modal-box border-[2px] shadow-md px-4 py-8 rounded-md bg-white">
                        <form onSubmit={handleSubmit(onSubmit)} method="dialog">
                            {/* if there is a button in form, it will close the modal */}
                            <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>

                            <h3 className="font-bold text-lg">Signup</h3>
                            {/* Name input for Signup Modal */}
                            <div className='mt-4'>
                                <span>Name</span>
                                <br />
                                <input type="text" placeholder='Enter Your fullname' className='w-80 border rounded-md outline-none mt-2 px-2 py-1' 
                                {...register("text", { required: true })}
                                />
                                <br />
                                {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
                            </div>
                            {/* Email input for Login Modal */}
                            <div className='mt-4'>
                                <span>Email</span>
                                <br />
                                <input type="email" placeholder='Enter Your email' className='w-80 border rounded-md outline-none mt-2 px-2 py-1' 
                                {...register("email", { required: true })}
                                />
                                <br />
                                {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                            </div>
                            {/* Password input for Login Modal */}
                            <div className='mt-4'>
                                <span>Password</span>
                                <br />
                                <input type="password" placeholder='Enter Your password' className='w-80 border rounded-md outline-none mt-2 px-2 py-1' 
                                {...register("password", { required: true })}
                                />
                                <br />
                                {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                            </div>
                            {/* Login Button for Login Modal */}
                            <div className='flex justify-around mt-4'>
                                <button className='border  bg-pink-500 text-white px-2 py-1 rounded-md hover:bg-pink-700 duration-300'>
                                    Signup
                                </button>

                                <p className='text-md'>Have account?
                                    <button className='underline text-blue-500 cursor-pointer'
                                        onClick={() =>
                                            document.getElementById("my_modal_3").showModal()}>
                                        Login
                                    </button>
                                    <Login />
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Signup