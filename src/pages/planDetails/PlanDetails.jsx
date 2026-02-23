// import styles from "./planDetails.module.css";
// import { useNavigate } from 'react-router-dom';
// import plansData from '../../data/plansData';
// import React, { useState } from "react";

// export default function PlanDetails() {

//     const navigate = useNavigate();

//     const plan1 = plansData.laundry_weekly;
//     const today = new Date().toISOString().split("T")[0];

//     const [startDate, setStartDate] = useState(today);

//   return (
//     <>
    
//     <div className={styles.page}>
//         <div className={styles.header}>
//             <h2>Plan Details</h2>
//             <p>Review your selected service and subscription plan before confirming</p>
//         </div>

//        <div className={styles.detailsBox}>
//             <h3>Service details</h3>

//             <p className={styles.pText}>Service : {plan1.serviceId} </p>
//             <p className={styles.pText}>Frequency : {plan1.frequency} </p>
//         </div> 

//        <div className={styles.detailsBox}>
//             <h3>Plan Details</h3>

//             <p className={styles.pText}>Plan : {plan1.planId} </p>
//             <p className={styles.pText}>Duration : {plan1.durationDays} </p>
//             <p className={styles.pText}>Total Services : {plan1.servicesPerPeriod} </p>
//         </div> 

//        <div className={styles.detailsBox}>
//             <h3>Pricing</h3>

//             <p className={styles.pText}>Price Per Service : {plan1.price} </p>
//             <p className={styles.pText}>Total Price : Rs. </p>
//         </div> 
        
//        <div className={styles.detailsBox}>
//             <h3>Shedule</h3>

//             <p className={styles.pText}>Start Date :  <input type="date" 
//             value={startDate} onChange={(e) => setStartDate(e.target.value)} /> </p>
//             <p className={styles.pText}>End Date : {plan1.endDate} </p>
//         </div> 

//         <div className={styles.buttons}>
//             <button onClick={()=> navigate ("/pricing")}>Back To Plans</button>
//             <button>Subscribe</button>
//         </div>

//     </div>
    

//     </>
//   )
// }

// -----------------------------------------------------------------------------


// import React, { useState } from "react";
// import styles from "./planDetails.module.css";
// import { useNavigate } from "react-router-dom";
// import plansData from "../../data/plansData";
// import { useLocation } from "react-router-dom";

// export default function PlanDetails() {
//   const navigate = useNavigate();
  
//   const location = useLocation();
//   const planKey = location.state?.planKey;

//   const plan = plansData[planKey];

//   if (!plan) {
//     return <p>Plan not found</p>;
//   }

//   const today = new Date().toISOString().split("T")[0];

//   const [startDate, setStartDate] = useState(today);

//   const getEndDate = () => {
//     if (!startDate) return "";
//     const date = new Date(startDate);
//     date.setDate(date.getDate() + plan.durationDays); 
//     return date.toISOString().split("T")[0];
//   };

//   const endDate = getEndDate();

//   return (
//     <div className={styles.page}>
//       <div className={styles.header}>
//         <h2>Plan Details</h2>
//         <p>Review your selected service and subscription plan before confirming</p>
//       </div>

//       <div className={styles.detailsBox}>
//         <h3>Service Details</h3>
//         <p className={styles.pText}>Service: {plan.serviceName}</p>
//         <p className={styles.pText}>Plan ID: {plan.planId}</p>
//       </div>

//       <div className={styles.detailsBox}>
//         <h3>Plan Details</h3>
//         <p className={styles.pText}>Duration (Days): {plan.durationDays}</p>
//         <p className={styles.pText}>Total Services: {plan.servicesPerPeriod}</p>
//       </div>

//       <div className={styles.detailsBox}>
//         <h3>Pricing</h3>
//         <p className={styles.pText}>Price: Rs. {plan.price}</p>
//       </div>

//       <div className={styles.detailsBox}>
//         <h3>Schedule</h3>
//         <p className={styles.pText}>
//           Start Date:{" "}
//           <input
//             type="date"
//             value={startDate}
//             onChange={(e) => setStartDate(e.target.value)}
//           />
//         </p>
//         <p className={styles.pText}>End Date: {endDate}</p>
//       </div>

//       <div className={styles.buttons}>
//         <button onClick={() => navigate("/pricing")}>Back To Plans</button>
//         <button>Subscribe</button>
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import styles from "./planDetails.module.css";
import { useNavigate, useLocation } from "react-router-dom";
import plansData from "../../data/plansData";
import Navbar from "../../components/navbar/Navbar";

export default function PlanDetails() {
  const navigate = useNavigate();
  const location = useLocation(); 

  const planKey = location.state?.planKey;
  const plan = plansData[planKey];

  if (!plan) {
    return <p style={{ color: "white" }}>Plan not found</p>;
  }

  const today = new Date().toISOString().split("T")[0];
  const [startDate, setStartDate] = useState(today);

  const getEndDate = () => {
    if (!startDate) return "";
    const date = new Date(startDate);
    date.setDate(date.getDate() + plan.durationDays);
    return date.toISOString().split("T")[0];
  };

  const endDate = getEndDate();

  return (
    
    <>
    
    <Navbar/> 
    
    <div className={styles.page}>
      <div className={styles.header}>
        <h2>Plan Details</h2>
        <p>Review your selected service and subscription plan before confirming</p>
      </div>

      <div className={styles.detailsBox}>
        <h3>Service Details</h3>
        <p className={styles.pText}>Service : {plan.serviceName}</p>
        <p className={styles.pText}>Plan ID : {plan.planId}</p>
      </div>

      <div className={styles.detailsBox}>
        <h3>Plan Details</h3>
        <p className={styles.pText}>Duration (Days): {plan.durationDays}</p>
        <p className={styles.pText}>More Details</p>
        <p className={styles.pText0}> {plan.details.size} </p>
        <p className={styles.pText0}> {plan.details.type} </p>
        <p className={styles.pText0}> {plan.details.frequency} </p>
      </div>

      <div className={styles.detailsBox}>
        <h3>Pricing</h3>
        <p className={styles.pText}>Price: Rs. {plan.price}</p>
      </div>

      <div className={styles.detailsBox}>
        <h3>Schedule</h3>
        <p className={styles.pText}>
          Start Date:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </p>
        <p className={styles.pText}>End Date: {endDate}</p>
      </div>

      <div className={styles.buttons}>
        <button onClick={() => navigate("/pricing")}>Back To Plans</button>
        <button>Subscribe</button>
      </div>
    </div>

    </>
  );
}
