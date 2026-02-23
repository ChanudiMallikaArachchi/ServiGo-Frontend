// import React from 'react'
// import styles from './signup.module.css';

// export default function Signup() {
//   return (

//     <>
//     <div className={styles.page}>

//       <div className={styles.container}>

//         <div className={styles.leftbox}>
//         <h2 className={styles.signup}>CREATE ACCOUNT</h2>

//       <form className={styles.form}>
//         <label className={styles.name}>Username</label>
//         <input className={styles.input} type="text" />

//         <label className={styles.email}>Email</label>
//         <input className={styles.input} type="email" />

//         <label className={styles.password}>Password</label>
//         <input className={styles.input} type="password" />

//         <button className={styles.button}>Submit</button>
        
//         {/* Already have an account */}
//         <p className={styles.text}>
//           Already have an account? <a href="/login" className={styles.link}>Log in</a>
//         </p>

//         <div className={styles.orSeparator}>
//         <span>or</span>
//         </div>


//         {/* Sign up with Google */}
//         <button type="button" className={styles.googleButton}>

//           <img src="/google.png" alt="Google logo" className={styles.googleIcon} />
//           <div className={styles.signgoogle}>Sign up with Google</div>
//         </button>
        
//       </form>
//     </div>

//     <div className={styles.rightbox}> WELCOME TO SERVIGO</div>
//       </div>
//     </div>
     
//     </>
   
//   )
// }


import React from "react";
import styles from "./signup.module.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {

  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        {/* LEFT SIDE: Form */}
        <div className={styles.leftbox}>
          <h2 className={styles.signup}>CREATE ACCOUNT</h2>

          <form className={styles.form}>
            <label className={styles.name}>Username</label>
            <input className={styles.input} type="text" />

            <label className={styles.email}>Email</label>
            <input className={styles.input} type="email" />

            <label className={styles.password}>Password</label>
            <input className={styles.input} type="password" />

            <button className={styles.button}>Submit</button>

            <p className={styles.text}>
              Already have an account? <a href="/login" className={styles.link} onClick={()=>navigate("/login")}>Log in</a>
            </p>

            <div className={styles.orSeparator}>
              <span>or</span>
            </div>

            <button type="button" className={styles.googleButton}>
              <img src="/google.png" alt="Google logo" className={styles.googleIcon} />
              <div className={styles.signgoogle}>Sign up with Google</div>
            </button>
          </form>
        </div>

        {/* RIGHT SIDE: Welcome message */}
        <div className={styles.rightbox}>
          <h1>WELCOME TO SERVIGO</h1>
          <p>Manage your services easily and quickly</p>
          <button className={styles.backBtn} onClick={()=> navigate("/")}> Back To Home </button>
          
        </div>

      </div>
    </div>
  );
}
