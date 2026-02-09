import { useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa"; 
import {useState,useEffect} from "react"
import "../css/login.css"
import { auth, provider, signInWithPopup, signOut } from "../firebase/firebase"; // adjust path


export const Login=()=>{
  const[image,setimage]=useState("");
  const[word,setword]=useState("");
  


    const navigate=useNavigate();
   
    const user = JSON.parse(localStorage.getItem("user"));

const slides =["Keeping track.", "Start planning today.", "Manage your time.", "Plan your day with Dummy.","Take small steps.", "Organise your life.", "Your ai planner."]
 let i=0;
  useEffect(() => {
    let i=0;
  const id = setInterval(() => {
    if(i==slides.length){
      i=0;

    }
    setword(slides[i]);

    i++;
   
  }, 6000);

  
}, []);

const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      localStorage.setItem("user", JSON.stringify({
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
      }));
      window.location.href = "/home"; // go to dashboard after login
    } catch (error) {
      console.error("Google login error:", error);
    }
  };


if (!user) {
    return(
    <section className="home">
      <section className="intro">
        <h2 className="welome">Welcome</h2>
        <h1>{word}</h1>
        <p>Dummy is an assistant planner. Have a conversation with it and tell it what to do. Just speak and your days get organised automatically. Set tasks, reminders and routines with your voice. Focus on doing, not palnning. </p>
        <img src="https://iconscout.com/3d-icon/pet-shop-3d-icon_9965432" alt="gif"/>
      </section>
      <section className="signin">
        <h1 className="title">My Dummy Planner</h1>
        
        <button className="special" onClick={handleGoogleSignIn}><FaGoogle /> Sign in with Google</button>
        </section>
    </section>
    );
    
  
} else {
  navigate("/home");
}


};