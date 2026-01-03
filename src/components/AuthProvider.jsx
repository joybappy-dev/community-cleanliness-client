import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { GoogleAuthProvider } from "firebase/auth";
import LoadingSpinner from "./LoadingSpinner/LoadingSpinner";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const googleProvider = new GoogleAuthProvider();

  // CREATE USER WITH EP
  const createUser = (email, password) => {
    setLoadingUser(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // SignIn USER WITH EP
  const signInUser = (email, password) => {
    setLoadingUser(true);
    return signInWithEmailAndPassword(auth, email, password);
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
      setUser(curremtUser);
      setLoadingUser(false);
    });
    return () => unsubscribe();
  }, []);

  const authInfo = {
    createUser,
    googleLogin,
    user,
    signOutUser,
    loadingUser,
    signInUser,
    setLoadingUser,
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <LoadingSpinner size={50}></LoadingSpinner>
      </div>
    );
  }

  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
