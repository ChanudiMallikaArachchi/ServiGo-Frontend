// import React from 'react'
// import styles from "./customServices.module.css";

// export default function CustomServices() {

//     const today = new Date().toISOString().split("T")[0];
//       const [startDate, setStartDate] = useState(today);
    
//       const getEndDate = () => {
//         if (!startDate) return "";
//         const date = new Date(startDate);
//         date.setDate(date.getDate() + plan.durationDays);
//         return date.toISOString().split("T")[0];
//       };

//   return (
//     <>
//     <div className={styles.page}>

//         <form className={styles.form}>

//             <h3>Custom services</h3>

//             <div className={content}>
//                 <p>Services : </p>

//                 <label>Frequency </label>
//                 <input type="text" />

//                 <label>Type </label>
//                 <input type="text" />

//                 <label>Size </label>
//                 <input type="text" />

//                 <label>Duration Days </label>
//                 <input type="text" />

//                 <label>Start Date </label>
//                 <input type="date"
//                     value={startDate}
//                     onChange={(e) => setStartDate(e.target.value)}/>

//                 <label>End Date </label>
//                 {endDate}

//             </div>
//         </form>
//     </div>
//     </>
//   )
// }


import styles from "./customServices.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import customServicesData from "../../data/customServicesData";
import Navbar from "../../components/navbar/Navbar";
import serviceOptions from "../../data/serviceOptions";
import React, { useState, useEffect } from "react";

export default function CustomServices() {

  const navigate = useNavigate();  

  const location = useLocation(); 

  const planKey = location.state?.planKey;
  const plan = customServicesData[planKey];

  const today = new Date().toISOString().split("T")[0];

  const options = serviceOptions[planKey];

  const [startDate, setStartDate] = useState(today);
  const [durationDays, setDurationDays] = useState(1); // Default duration
  
  const [frequency, setFrequency] = useState("");
  const [size, setSize] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    // Set default values when options load
    if (options) {
      setFrequency(options.frequency[0]);
      setSize(options.size[0]);
      setType(options.type[0]);
    }
  }, [options]);

  const getEndDate = () => {
    if (!startDate || !durationDays) return "";
    const date = new Date(startDate);
    date.setDate(date.getDate() + Number(durationDays)); // Add durationDays
    return date.toISOString().split("T")[0];
  };

  const endDate = getEndDate();

  return (

    <>
    
    <Navbar />
    
    <div className={styles.page}>
      <form className={styles.form}>
        <h3>Custom Services</h3>

        <div className={styles.content}>
          <label>Services:</label>
          <input type="text"  value={plan?.serviceName || ""} placeholder="Service name" />

          <label>Frequency:</label>
            <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
             {options.frequency.map((opt) => (
               <option key={opt} value={opt}>{opt}</option>
             ))}
            </select>


          <label>Type:</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {options.type.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <label>Size:</label>
          <select value={size} onChange={(e) => setSize(e.target.value)}>
            {options.size.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          <label>Duration Days:</label>
          <input
            type="number"
            value={durationDays}
            onChange={(e) => setDurationDays(e.target.value)}
          />

          <div className={styles.detailsBox}>
             <label>Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <label>End Date:</label>
          <input type="text" value={endDate} readOnly />
          </div>
          
          <div className={styles.buttons}>
            <button
              type="button"
              onClick={() => navigate("/pricing")}
              className={styles.backBtn}
            >
              Back
            </button>
            <button type="submit" className={styles.submitBtn}>
              Submit
            </button>
          </div>

        </div>
      </form>
    </div>
    </>
    
  );
}
