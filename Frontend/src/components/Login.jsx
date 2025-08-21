import React from 'react'
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = data => {
        console.log("Login Data:", data);
        // Close modal after login
        document.getElementById("my_modal_3").close();
    };

    const handleCloseModal = () => {
        document.getElementById("my_modal_3").close();
    };

    return (
        <>
            <div>
                <dialog id="my_modal_3" className="modal text-black">
                    <div className="modal-box">
                        {/* ❌ button to close modal */}
                        <button
                            onClick={handleCloseModal}
                            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        >
                            ✕
                        </button>

                        <h3 className="font-bold text-lg">Login</h3>

                        <form onSubmit={handleSubmit(onSubmit)} className='mt-4'>

                            {/* Email */}
                            <div className='mt-4'>
                                <span>Email</span>
                                <br />
                                <input
                                    type="email"
                                    placeholder='Enter Your email'
                                    className='w-80 border rounded-md outline-none mt-2 px-2 py-1'
                                    {...register("email", { required: true })}
                                />
                                <br />
                                {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
                            </div>

                            {/* Password */}
                            <div className='mt-4'>
                                <span>Password</span>
                                <br />
                                <input
                                    type="password"
                                    placeholder='Enter Your password'
                                    className='w-80 border rounded-md outline-none mt-2 px-2 py-1'
                                    {...register("password", { required: true })}
                                />
                                <br />
                                {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
                            </div>

                            {/* Buttons */}
                            <div className='flex justify-around mt-4'>
                                <button
                                    type="submit"
                                    className='border bg-pink-500 text-white px-2 py-1 rounded-md hover:bg-pink-700 duration-300'
                                >
                                    Login
                                </button>

                                <p>
                                    Not registered?
                                    <Link to="/Signup" className='underline text-blue-500 cursor-pointer'> Signup</Link>
                                </p>
                            </div>

                        </form>
                    </div>
                </dialog>
            </div>
        </>
    );
}

export default Login;
