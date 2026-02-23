import React, { useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import styles from "./home.module.css";
import Services from "../services/Services";
import Pricing from "../pricing/Pricing";
import { useNavigate } from "react-router-dom";

export default function Home() {

    const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <>
      <Navbar />

      <section className={styles.hero}>
        <div className={styles.text}>
          <h1>All Your Home Services in One Place</h1>
          <p>
            Laundry, Drinking Water & Cleaning services delivered to your door.
          </p>
          
          <div className={styles.btngroup}>
            <button className={styles.viewBtn} onClick={()=> navigate("/services")}>View Services</button>
            <button className={styles.subBtn} onClick={()=> navigate("/pricing")}>Subscribe Now</button>
          </div>
          
        </div>
      </section>

    </>
  );
}

