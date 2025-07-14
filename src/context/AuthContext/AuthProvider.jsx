import React, { useEffect, useState } from 'react';
import { auth } from '../../Components/Firebase/Firebase.init';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { AuthContext } from './AuthContext';



const AuthProvider = ({children}) => {
    const googleProvider = new GoogleAuthProvider();
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);
    const createUser = (email,password)  =>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password);
    }
    const signIn = (email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth,email,password)
    }
    const logOut = () =>{
        setLoading(true)
        return signOut(auth)
    }
    const signInWithGoogle = ()=>{
        setLoading(true)
        return  signInWithPopup(auth,googleProvider)
    }
    const updateUserProfile = profileInfo =>{
        
        return updateProfile(auth.currentUser,profileInfo)
    }
    useEffect(()=>{
        const unSubscribe =  onAuthStateChanged(auth,currentUser =>{
            setUser(currentUser)
            console.log('user in  the auth stat chang',currentUser)
            setLoading(false)
        });
        return () => {
            unSubscribe();
        }
    },[])
    const authInfo = {
        user,
        setUser,
        loading,
        createUser,
        signIn,
        signInWithGoogle,
        logOut,
        updateUserProfile,
        
    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
        
    );
};

export default AuthProvider;