import React from "react";
import styles from "./services.module.css"; 
import Navbar from "../../components/navbar/Navbar";
import { useNavigate } from "react-router-dom";

export default function Services() {

  const navigate = useNavigate();

  return (

    <>
    <Navbar />

     <section id="Services" className={styles.page}>
      <h2 className={styles.title}>What are our services?</h2>
        <p className={styles.subtitle}>
            We provide convenient and reliable solutions to make your life easier. Choose the service you need!
        </p>


        <div className={styles.serviceCards}>

          <div className={styles.card}>
            <img src="./laundry1.png" alt="laundry image" className={styles.images}/>
            <div className={styles.cardtext}>
                <h3>Laundry</h3>
                <p>Fast laundry service at your door.</p>
                <button onClick={()=> navigate ("/pricing")}>View Plans</button>
            </div>
          </div>

          <div className={styles.card}>
            <img src="./cleaning4.png" alt="cleaning image" className={styles.images}/>
            <div className={styles.cardtext}>
                 <h3>Cleaning</h3>
                <p>Home cleaning services.</p>
                <button onClick={()=> navigate ("/pricing")}>View Plans</button>
            </div>
           
          </div>

          <div className={styles.card}>
            <img src="./waterbottle1.png" alt="waterbottle image" className={styles.images}/>
            <div className={styles.cardtext}>
                <h3>Drinking Water</h3>
                <p>Fresh water delivery service.</p>
                <button onClick={()=> navigate ("/pricing")}>View Plans</button>
            </div>
            
          </div>

        </div>
    </section>
    </>
   
  );
}

