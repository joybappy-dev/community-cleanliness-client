import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { GoogleAuthProvider } from "firebase/auth";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const googleProvider = new GoogleAuthProvider();

  // CREATE USER WITH EP
  const createUser = (email, password) => {
    setLoadingUser(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // GOOGLE LOGIN
  const googleLogin = () => {
    setLoadingUser(true);
    return signInWithPopup(auth, googleProvider);
  };

  // SIGNOUT USER
  const signOutUser = () => {
    setLoadingUser(true);
    return signOut(auth);
  };

  // GETTING CURRENT USER INFO
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (curremtUser) => {
      setLoadingUser(true);
      setUser(curremtUser);
      setTimeout(() => {
        setLoadingUser(false);
      }, 3000);
    });
    return () => unsubscribe();
  }, []);

  const authInfo = {
    createUser,
    googleLogin,
    user,
    signOutUser,
    loadingUser,
  };

  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
