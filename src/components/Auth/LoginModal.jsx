import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button, Divider, TextInput,NumberInput } from '@mantine/core';
import { Link } from 'react-router-dom';
import GoogleIcon from '@mui/icons-material/Google';
import { postData } from '../../config/api/utilities';

const LoginModal = ({ close }) => {
    const { loginWithGoogle, sendOtp, verifyOtp } = useAuth();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [signUpDetails, setSignUpDetails] = useState({
        required: false,
        name: '',
        phone: '',
        email: '',
        image_url: '',
        token: '',
        provider: ''
    });
    const [showOTPScreen, setShowOTPScreen] = useState(false);
    const [otp, setOtp] = useState('');
    const [verificationId, setVerificationId] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);

    const addNotification = (type, text) => {
        const id = Date.now();
        setNotifications((prev) => [...prev, { id, type, text }]);
        setTimeout(() => {
            setNotifications((prev) => prev.filter((notif) => notif.id !== id));
        }, 10000);
    };

    const handleSignIn = async () => {
        setShowOTPScreen(false);
        setSignUpDetails(pr => ({
            ...pr,
            required: false,
        }));
    }

    const handleSignUp = async () => {
        setLoading(true);
        try {
            const resp = await postData('/user/add/new', {
                signature_id: 'CAREBUS',
                name: signUpDetails.name,
                email: signUpDetails.email,
                phone: signUpDetails.phone,
                image_url: signUpDetails.image_url,
                token: '',
                provider: signUpDetails.provider,
            });

            if (resp) {
                setPhoneNumber(signUpDetails.phone);
                setVerificationId(resp.otphash);
                setShowOTPScreen(true);
                addNotification('success', 'An OTP is sent to your mobile number (' + signUpDetails.phone + ').');
            } else {
                addNotification('error', 'Something went wrong !');
            }
        } catch (error) {
            addNotification('error', error.response.data.message);
        } finally {
            setLoading(false);
        }
    }

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const resp = await sendOtp(phoneNumber);
            if (resp.success) {
                setVerificationId(resp.otphash);
                setShowOTPScreen(true);
                addNotification('success', 'An OTP is sent to your mobile number (' + signUpDetails.phone + ').');
            } else {
                addNotification('error', resp.message);
            }

        } catch (error) {
            addNotification('error', 'Error sending OTP');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const resp = await verifyOtp(verificationId, otp, phoneNumber);
            if (resp.success) {
                addNotification('success', resp.message);
                setShowOTPScreen(false);
                close();
            } else {
                addNotification('error', resp.message);
            }
        } catch (error) {
            addNotification('error', "Error verifying OTP");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            const resp = await loginWithGoogle();
            if (resp.signupRequired) {
                setSignUpDetails({
                    required: true,
                    name: resp.displayName,
                    phone: '',
                    email: resp.email,
                    image_url: resp.photoURL,
                    token: resp.accessToken,
                    provider: resp.providerId
                });
            } else {
                addNotification('success', `Login successful!`);
                setTimeout(close, 1000);
            }
        } catch (error) {
            addNotification('error', 'Google authentication failed !')
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
      console.log(otp);
    }, [otp])
    
    return (
        <div className='w-full min-h-[100px]'>
            <div className="flex min-h-[400px] relative">
                <div className="min-w-[250px] bg-red-400 hidden md:block "></div>
                <div className="bg-white p-8 w-full flex flex-col justify-center items-center">
                    {showOTPScreen ? (
                        <div className="flex flex-col gap-2 justify-center">
                            <h2 className="font-bold text-red-500">
                                Sign in to avail exciting discounts and cashbacks!!
                            </h2>
                            <p className="text-[8px] px-4 font-semibold text-green-900 bg-green-300">
                                To continue, please enter OTP sent to verify mobile number
                            </p>

                            <div className="mt-4">
                                <h4 className="uppercase text-sm">Mobile Number</h4>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs font-semibold">{phoneNumber}</span>
                                    <span
                                        onClick={() => setShowOTPScreen(false)}
                                        className="text-sm font-semibold text-blue-800">Change</span>
                                </div>
                            </div>

                            <NumberInput
                                onChange={setOtp}
                                value={otp}
                                hideControls
                                clampBehavior="strict"
                                min={0}
                                max={9999}
                                classNames={{
                                    input: "w-full text-center px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500",
                                }}
                            />

                            <div className="w-full flex flex-col mt-4 gap-3">
                                <Button
                                    color='red'
                                    fullWidth
                                    onClick={handleVerifyOtp}
                                    disabled={loading}
                                    loading={loading}
                                >
                                    Verify OTP
                                </Button>
                                {/* resend OTP */}
                                <div className="">
                                    <span>Not received OTP yet?</span>
                                    <button
                                        className="w-full text-slate-800 py-2 rounded-md bg-white hover:bg-slate-100"
                                        onClick={() => setShowOTPScreen(false)}
                                        disabled={loading}
                                    >
                                        Resend OTP
                                    </button>
                                </div>
                                {/* Other Ways to Sign in */}
                                <button
                                    className="w-full text-white py-2 rounded-md bg-slate-700 hover:bg-slate-900"
                                    onClick={() => setShowOTPScreen(false)}
                                    disabled={loading}
                                >
                                    Other Ways to Sign in
                                </button>
                            </div>
                        </div>
                    ) : signUpDetails.required ? (
                        <div className="flex flex-col gap-4 justify-center">
                            <div className="flex gap-2">
                                <img className='w-12 h-12 rounded-full' src={signUpDetails.image_url} alt={signUpDetails.name} referrerPolicy="no-referrer" />
                                <div className="flex flex-col gap-0">
                                    <h3 className="font-semibold text-slate-600">{signUpDetails.name}</h3>
                                    <p className="text-xs text-slate-500">{signUpDetails.email}</p>
                                </div>
                            </div>
                            <p className="text-xs font-bold text-red-500">
                                Sign up with phone number required
                            </p>
                            <TextInput
                                placeholder="Enter your mobile number"
                                onChange={(e) => {
                                    setSignUpDetails(prev => ({
                                        ...prev,
                                        phone: e.target.value
                                    }));
                                    setPhoneNumber(e.target.value);
                                }}
                                value={signUpDetails.phone}
                                classNames={{
                                    input: "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500",
                                }}
                            />
                            <Button
                                fullWidth
                                color='red'
                                className="w-full"
                                onClick={handleSignUp}
                                disabled={loading}
                                loading={loading}
                            >
                                Sign Up
                            </Button>
                            <Divider labelPosition="center" className="my-6" />
                            <Button
                                fullWidth
                                color='gray'
                                onClick={handleSignIn}
                                className=""
                                disabled={loading}
                            >
                                Back to SignIn
                            </Button>
                        </div>
                    ) : (
                        <div>
                            <p className="text-xs font-bold text-red-500">
                                Unlock exclusive discounts and cashback
                            </p>
                            <h2 className="text-4xl font-bold text-red-500 mb-10">
                                Sign in now!
                            </h2>

                            {/* Mobile Number Input */}
                            <TextInput
                                placeholder="Enter your mobile number"
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                value={phoneNumber}
                                classNames={{
                                    input: "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500",
                                }}
                            />

                            <Button
                                color='red'
                                fullWidth
                                className='my-4'
                                onClick={handleSendOtp}
                                disabled={loading}
                                loading={loading}
                            >
                                Send OTP
                            </Button>

                            {/* Divider with OR */}
                            <Divider label="OR" labelPosition="center" className="my-6" />
                            <Button
                                fullWidth
                                color='gray'
                                onClick={handleGoogleLogin}
                                leftSection={<GoogleIcon />}
                                className=""
                                disabled={loading}
                            >
                                Sign in with Google
                            </Button>


                            <div className="w-full mt-6 text-xs">
                                <p>
                                    By signing up, you agree to our{" "}
                                    <span>
                                        <Link to="#" className="font-bold text-blue-500">
                                            Terms & Conditions
                                        </Link>
                                    </span>{" "}
                                    and{" "}
                                    <span>
                                        <Link to="#" className="font-bold text-blue-500">
                                            Privacy Policy
                                        </Link>
                                    </span>
                                </p>
                            </div>
                        </div>
                    )}

                    {notifications.length ? (
                        <div className="w-full flex flex-col gap-2">
                            {notifications.map((notif) => (
                                <span
                                    key={notif.id}
                                    className={`px-4 py-2 text-[10px] ${notif.type == 'success' ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}
                                >
                                    {notif.text}
                                </span>
                            ))}
                        </div>
                    ) : null}

                </div>
            </div>

        </div>
    );
};

export default LoginModal;