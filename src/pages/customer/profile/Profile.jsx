import React, { use } from 'react'
import styles from './profile.module.css';
import { useNavigate } from 'react-router-dom';

export default function Profile() {

    const navigate = useNavigate();

  return (
    <>

    <div className={styles.profileContainer}>
        <h1>Customer Profile Page</h1>
        <p>
         Manage your profile information, including contact number and email address.
        </p>

        <div className={styles.profileGrid}>
        <div className={styles.leftSide}>
        <img src="./profile.svg" alt="Profile Image" />

        <p>John Doe</p>
        <p>john.doe@example.com</p>

        <button onClick={()=> navigate("/editaccount")}>Edit Profile</button>
        <button>My Subscription</button>
        <button>History</button>
        <button onClick={()=> navigate ("/services")}>View Services</button>
        </div>

        <div className={styles.rightSide}>
        <div className={styles.profileDetails}>
            <div className={styles.infoBox}><p>Full Name :</p></div>
            <div className={styles.infoBox}><p>Email :</p></div>
            <div className={styles.infoBox}><p>Address :</p></div>
            <div className={styles.infoBox}><p>District :</p></div>
            <div className={styles.infoBox}><p>Contact Number :</p></div>
            <div className={styles.infoBox}><p>Alternate Contact Number :</p></div>
            <div className={styles.infoBox}><p>NIC Numbers :</p></div>
        </div>

        <div className={styles.actionButtons}>
            <button className={styles.logoutBtn}>Log Out</button>
        </div>
        </div>
        </div>
    </div>

      
      {/* <div className={styles.profileContainer}>
        <h1>Customer Profile Page</h1>
        <p>Manage Your Profile Information , including contact number and email address where you can be contacted.</p>

        <div className={styles.leftSide}>
            <img src="./profile.svg" alt="Profile Image" />

            <p>John Doe</p>
            <p>john.doe@example.com</p>

            <button>Personal Information</button>
            <button>My Subscription</button>
            <button>History</button>
            <button>View Services</button>

        </div>

        <div className={styles.rightSide}>

            <div className={styles.profileDetails}>
                <div className={styles.infoBox}><p>Full Name : </p></div>
                <div className={styles.infoBox}><p>Email : </p></div>
                <div className={styles.infoBox}><p>Address : </p></div>
                <div className={styles.infoBox}><p>District : </p></div>
                <div className={styles.infoBox}><p>Contact Numbers : </p></div>
                <div className={styles.infoBox}><p>NIC Numbers :</p></div>
            </div>

            <button>Log Out</button>
            <button>Edit Profile</button>
        </div>
      </div> */}
    </>
  )
}



