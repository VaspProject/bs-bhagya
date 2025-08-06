import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getAuth,
  signOut,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import app from '../firebase';
import { postData } from '../config/api/utilities';
import { useDisclosure } from '@mantine/hooks';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
}

export const AuthProvider = ({ children }) => {
  const auth = getAuth(app);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [opened, { open, close }] = useDisclosure(false);

  // Login with Google
  const loginWithGoogle = async () => {

    const provider = new GoogleAuthProvider()

    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user) {
        let dbuser = await checkByEmail(result.user.email);
        if (dbuser) {
          setUser({
            name: dbuser.name,
            email: dbuser.email,
            phone: dbuser.phone,
            image: dbuser.image_url,
            token: dbuser.token,
          });
          localStorage.setItem('token', dbuser.token);
          return {
            name: dbuser.name,
            email: dbuser.email,
            phone: dbuser.phone,
            image: dbuser.image_url,
            token: dbuser.token,
            signupRequired: false
          };
        } else {

          if (result.user.phoneNumber) {
            let newUserResponse = await addNewUser({
              signature_id: 'CAREBUS',
              name: result.user.displayName,
              email: result.user.email,
              phone: result.user.phoneNumber,
              image_url: result.user.photoURL,
              token: result.user.accessToken,
              provider: result.providerId,
            });

            if (newUserResponse) {
              let newUser = newUserResponse.user;
              return {
                displayName: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                photoURL: newUser.image_url,
                accessToken: newUser.token,
                signupRequired: true
              };
            }
          }
        }
      }
      return { ...result.user, signupRequired: true };
    } catch (error) {
      console.error("Error logging in with Google:", error);
    }
  };

  // Sends an OTP to the specified phone number and returns the verification ID
  const sendOtp = async (phoneNumber) => {
    let signId = "CAREBUS";
    try {
      const response = await postData('otp/send', {
        phone: phoneNumber,
        signature_id: signId,
      });
      return response;
    } catch (error) {
      console.error("Error sending OTP:", error);
      throw error;
    }
  };

  const verifyOtp = async (verificationId, otp, phoneNumber) => {
    const hashedOtp = await hashOTP(otp);

    if (hashedOtp !== verificationId) {
      throw new Error('Invalid OTP');
    }

    try {
      const response = await postData('otphash/verify', {
        phone: phoneNumber,
        encrypted: hashedOtp,
      });

      if (response.success && response.user) {
        setUser({
          name: response.user.name,
          email: response.user.email,
          phone: response.user.phone,
          image: response.user.image_url,
          token: response.token,
        });
        localStorage.setItem('token', response.token);
      }

      return response;
    } catch (error) {
      console.error("Error verifying OTP:", error);
      throw error;
    }
  };

  // Arrow function for hashing OTP using Web Crypto API
  const hashOTP = async (otp) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(otp);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');
  };


  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem('token');
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const checkByEmail = async (email) => {
    try {
      const response = await postData('/user/email/verify', {
        email: email,
      });
      if (response.success && response.user) {
        return response.user;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  }

  const addNewUser = async (data) => {
    try {
      const response = await postData('/user/add/new', data);
      if (response.success && response.user) {
        return response;
      } else {
        return null;
      }
    } catch (error) {
      console.error("Error adding User:", error);
      return null;
    }
  }

  const restoreSession = async (token) => {
    try {
      const response = await postData('/auth/session', { token });
      if (response.success && response.user) {
        setUser({
          name: response.user.name,
          email: response.user.email,
          phone: response.user.phone,
          image: response.user.image_url,
          token: token,
        });
      } else {
        logout();
      }
    } catch (error) {
      console.error("Error restoring session:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      restoreSession(token);
    } else {
      setLoading(false);
    }
  }, []);


  return (
    <AuthContext.Provider
      value={{
        auth,
        user,
        loading,
        setUser,
        logout,
        loginWithGoogle,
        sendOtp,
        verifyOtp,
        openLoginModal: open,
        closeLoginModal: close,
        isLoginModalOpen: opened
      }}
    >
      {children}
    </AuthContext.Provider>
  );
  
};

//  