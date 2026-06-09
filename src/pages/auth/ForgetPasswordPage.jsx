import { useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';



const ForgetPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [showOTPInput, setShowOTPInput] = useState(false);
    const [cooldown, setCooldown] = useState(0);
    const [loader, setLoader] = useState(false);

    const { axiosInstance } = useContext(AuthContext);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const handleSendOTP = async () => {
        if (cooldown > 0) return toast.warn(`Please wait ${cooldown}s before resending`);
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return toast.error("Please enter a valid email");
        }

        try {
            setLoader(true);
            const res = await axiosInstance.post('/api/admin/forgot-password', { email })
            if (res.data.success) {
                setShowOTPInput(true);
                setCooldown(60);
                toast.success(res.data.message);
            } else {
                toast.error(res.data.message);
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data || 'An error occurred');
        } finally {
            setLoader(false)
        }
    };


    const handleResetPassword = async (data) => {
        const { newPassword, confirmPassword, otp } = data;
        if (newPassword !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        try {
            setLoader(true)
            const res = await axiosInstance.post('/api/admin/reset-password', {
                newPassword, otp, email
            })
            if (res.data.success) {
                toast.success(res.data.message);
                // Redirect to login after 1 second
                setTimeout(() => {
                    window.location.href = '/admin/login';
                }, 1000);
            } else {
                res.data?.errors ? toast.error(res.data.errors[0].msg) : toast.error(res.data.message);
            }
        } catch (err) {
            console.log(err)
            toast.error(err?.response?.data?.message || 'An error occurred while resetting password');
        } finally {
            setLoader(false)
        }
    };


    useEffect(() => {
        if (cooldown > 0) {
            const interval = setInterval(() => setCooldown(c => c - 1), 1000);
            return () => clearInterval(interval);
        }
    }, [cooldown]);



    return (
        <div className='py-20'>
            <div className="max-w-80 mx-auto p-6 border rounded-lg text-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>

                {!showOTPInput ? (
                    <div className='flex flex-col gap-4 mt-4'>
                        <input
                            type="email"
                            className="bg-gray-800 rounded px-3 py-2 w-full outline-none"
                            placeholder="Enter email to verify"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button
                            onClick={handleSendOTP}
                            disabled={loader}
                            className={`cursor-pointer bg-orange-600 text-center w-full rounded-sm py-2 hover:opacity-80 transition-all duration-300 ${loader && "bg-opacity-85"
                                } flex justify-center items-center`}
                        >
                            {loader
                                ?
                                <Loader2 className="w-4 animate-spin" />
                                :
                                "Send OTP"
                            }
                        </button>
                    </div>
                ) : (
                    <>
                        <form onSubmit={handleSubmit(handleResetPassword)} className='text-sm space-y-4'>
                            <div className="">
                                <label className="block  mb-2">Enter OTP</label>
                                <input
                                    type="number"
                                    inputMode='numeric'
                                    {...register('otp', {
                                        required: "Please enter OTP",
                                        minLength: { value: 4, message: "OTP must be at least 4 digits" },
                                        maxLength: { value: 6, message: "OTP cannot exceed 6 digits" },
                                    })
                                    }
                                    className="outline-none w-full p-2 bg-gray-800 rounded"
                                />
                                {errors.otp && (
                                    <p className="text-red-500 text-xs mt-1">{errors.otp.message}</p>
                                )}
                            </div>
                            <div className="">
                                <label className="">
                                    New Password
                                    <p className='text-[10px] mt-1 text-slate-200'><span className='text-red-600'>*</span>Password must be at least 8 characters long and contain letters and numbers</p>
                                </label>
                                <input
                                    type="password"
                                    {...register("newPassword", {
                                        required: true,
                                        minLength: { value: 8, message: "Password must be at least 8 characters" },
                                    })
                                    }
                                    className="bg-gray-800 rounded px-3 py-2 w-full outline-none mt-1"
                                />
                                {errors.newPassword && (
                                    <p className="text-red-500 text-xs mt-1">{errors.newPassword.message}</p>
                                )}
                            </div>
                            <div className="">
                                <label className="block  mb-2">Confirm Password</label>
                                <input
                                    type="password"
                                    {...register("confirmPassword", {
                                        required: true,
                                        minLength: { value: 8, message: "Password must be at least 8 characters" },
                                    })
                                    }
                                    className="bg-gray-800 rounded px-3 py-2 w-full outline-none"
                                />
                                {errors.confirmPassword && (
                                    <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
                                )}
                            </div>
                            <button
                                disabled={loader}
                                type="submit"
                                className="text-center w-full bg-orange-600 rounded-sm py-2 hover:bg-opacity-85 transition-all duration-300 flex justify-center items-center cursor-pointer hover:opacity-80"
                            >
                                {loader ? 'Loading...' : 'Reset Password'}
                            </button>
                        </form>
                        <button
                            disabled={cooldown > 0}
                            onClick={handleSendOTP} className='text-xs mt-2 text-indigo-700 cursor-pointer hover:underline'>Resend OTP in {cooldown}s
                        </button>
                        <br />
                        <button className='text-xs mt-2 text-indigo-700 cursor-pointer hover:underline' onClick={() => navigate("/admin/login")}>Back to Login</button>
                    </>
                )}
            </div>
        </div >
    )
}

export default ForgetPasswordPage