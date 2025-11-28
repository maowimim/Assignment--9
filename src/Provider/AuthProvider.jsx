import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { createContext } from 'react';
import auth  from "../firebase/firebase.config" ;

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
const googleProvider = new GoogleAuthProvider

const AuthProvider = ({children}) => {

     const [loading,setLoading] = useState(true);
     const [user,setUser] = useState(null);
   console.log(user)
    const registerWithEmailPassword = (email,pass) =>{
        return createUserWithEmailAndPassword(auth,email,pass)
    }


     const userLogin =(email,password)=>{
         return signInWithEmailAndPassword(auth,email,password)
     }
    const userlogout=()=>{
      return signOut(auth)
    }

    const handleGoogleSignin =()=>{
      return signInWithPopup(auth,)
    }

    useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
        setLoading(false)
      
    })
     return ()=> {
      unsubscribe()
     }
},[])

    const authdata = {
         registerWithEmailPassword,
         setUser,
         user,
         userLogin,
         userlogout,
         loading,
         handleGoogleSignin
    }

  return (<AuthContext value ={authdata}>
    {children}
  </AuthContext>
  );
};

export default AuthProvider;
