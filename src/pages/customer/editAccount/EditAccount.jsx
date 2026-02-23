import React, { useState } from 'react';
import styles from './editAccount.module.css';

export default function EditAccount() {

  const districts = [
  "Colombo",
  "Gampaha",
  "Kalutara",
  "Kandy",
  "Galle",
  "Matara",
  "Jaffna",
  "Kurunegala",
];

  const [district, setDistrict] = useState("");

  return (
    <>
      <div className={styles.container}>

          <div className={styles.formContainer}>
              <h1>Edit Account Page</h1>
              <p>Here you can edit your account information.</p>

              <div className={styles.form}>
                  <label>Full Name:</label>
                  <input type="text" placeholder="Enter your full name" />
                  <label>Email:</label>
                  <input type="email" placeholder="Enter your email" />
                  <label>Address:</label>
                  <input type="text" placeholder="Enter your address" />

                  <label>District:</label>
                      <select value={district} onChange={(e) => setDistrict(e.target.value)} >
                      <option value="">Select District</option>
                          {districts.map((d) => (
                          <option key={d} value={d}>
                          {d}
                          </option>
                        ))}
                      </select>


                  <label>Contact Numbers:</label>
                  <input type="text" placeholder="Enter your contact numbers" />
                  <label>Alternate Contact Number:</label>
                  <input type="text" placeholder="Enter your alternate contact number" />
                  <label>NIC Number:</label>
                  <input type="text" placeholder="Enter your NIC number" />

                  <label>Change Profile</label>
                  <input type="file" />

                  <button>Save Changes</button>
              </div>
          </div>
      </div>
    </>
  )
}
