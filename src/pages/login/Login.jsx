// import React from 'react'
// import styles from './login.module.css';

// export default function login() {
//   return (
//     <>

//      {/* //<button className={styles.backBtn}>&#8592; </button> */}

//       <div className={styles.container}>

//         <div className={styles.leftbox}></div>

//         <div className={styles.rightbox}>
//         <h2 className={styles.login}>Login</h2>

//           <form className={styles.form}>
//             <label className={styles.email}>Email</label>
//             <input className={styles.input} type="email" />

//             <label className={styles.password}>Password</label>
//             <input className={styles.input} type="password" />

//             <button className={styles.button}>Login</button>
//             <br></br>
//           </form>

//       {/* Links below the form */}
//         <div className={styles.links}>
//           <p className={styles.nulink}>
//             New user?  <a href="/signup" className={styles.link1}>Signup here</a>
//           </p>

//           <p className={styles.fplink}>
//           <br></br>
//           <a href="/forgot-password" className={styles.link2}>Forgot password?</a>
//         </p>
//           </div>
//         </div>
//       </div>
      
//     </>
    
//   )
// }

import React from "react";
import styles from "./login.module.css";
import { Navigate, useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  return (
    <div className={styles.page}>   {/* NEW wrapper */}

      <div className={styles.container}>

        {/* LEFT SIDE */}
        <div className={styles.leftbox}>
          <h1>Welcome Back 👋</h1>
          <p>Login to manage your services easily</p>
          <button className={styles.backBtn} onClick={()=> navigate("/")}> Back To Home </button>
        </div>

        {/* RIGHT SIDE */}
        <div className={styles.rightbox}>
          <h2 className={styles.login}>USER LOGIN</h2>

          <form className={styles.form}>
            <label className={styles.email}>Email</label>
            <input className={styles.input} type="email" />

            <label className={styles.password}>Password</label>
            <input className={styles.input} type="password" />

            <button className={styles.button}>Login</button>
          </form>

          <div className={styles.links}>
            <p className={styles.nulink}>
              New user? <a href="/signup" className={styles.link1} onClick={()=> navigate("/signup")}>Signup here</a>
            </p>

            <p className={styles.fplink}>
              <a href="/forgot-password" className={styles.link2}>
                Forgot password?
              </a>
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}


