import React from 'react'
import styles from './pricing.module.css';
import Navbar from '../../components/navbar/Navbar';
import { useNavigate } from 'react-router-dom';
import plansData from '../../data/plansData';

export default function Pricing() {

    const navigate = useNavigate();

  return (

    <>
    <Navbar />

    <section id="Pricing" className={styles.home}>

        <h3>Choose Your Plan</h3>
        <p>Simple and affordable plans for your daily services</p>

        <div className={styles.planList}>

            <div className={styles.laundry}>
                <h4>Laundry Service</h4>

                <div className={styles.plans}>

                    <div className={styles.weekly}>
                    <h5>Weekly Plan</h5>
                    <p>Perfect for regular weekly needs.</p>

                    <div className={styles.lPrice}>Rs.{plansData["laundry_weekly"].price}</div>

                    <button onClick={()=> navigate("/plandetails" , {
                        state :{ planKey : "laundry_weekly"}}
                        )}>More Details</button>
                    </div>

                    <div className={styles.monthly}>
                    <h5>Monthly Plan</h5>
                    <p>Best value for frequent customers.</p>

                    <div className={styles.lPrice}>Rs.{plansData["laundry_monthly"].price}</div>

                    <button onClick={()=> navigate("/plandetails" , {
                        state : { planKey : "laundry_monthly"}}
                        )}>More Details</button>
                    </div>

                    <div className={styles.custom}>
                    <h5>Custom Plan</h5>
                    <p>Flexible plan tailored to your needs.</p>

                    <div className={styles.lPrice}>Rs.500+</div>

                    <button onClick={()=> navigate("/CustomServices" , {
                        state : {planKey : "laundry"}}
                        )}>More Details</button>
                    </div>
                </div>

            </div>


             <div className={styles.cleaning}>
                <h4>Cleaning Service</h4>

                <div className={styles.plans}>

                    <div className={styles.weekly}>
                    <h5>Weekly Plan</h5>
                    <p>Perfect for regular weekly needs.</p>

                    <div className={styles.lPrice}>Rs.{plansData["cleaning_weekly"].price}</div>

                    <button onClick={()=> navigate("/plandetails" , {
                        state : { planKey : "cleaning_weekly"}}
                        )}>More Details</button>
                </div>

                <div className={styles.monthly}>
                    <h5>Monthly Plan</h5>
                    <p>Best value for frequent customers.</p>

                    <div className={styles.lPrice}>Rs.{plansData["cleaning_monthly"].price}</div>

                    <button onClick={()=> navigate("/plandetails" , {
                        state : { planKey : "cleaning_monthly"}}
                        )}>More Details</button>
                </div>

                <div className={styles.custom}>
                    <h5>Custom Plan</h5>
                    <p>Flexible plan tailored to your needs.</p>

                    <div className={styles.lPrice}>Rs.500+</div>

                    <button onClick={()=> navigate("/CustomServices" , {
                        state : {planKey : "cleaning"}}
                        )}>More Details</button>
                </div>

                </div>

                

            </div>

             <div className={styles.water}>
                <h4>Water Delivery</h4>

                <div className={styles.plans}>

                    <div className={styles.weekly}>
                    <h5>weekly Plan</h5>
                    <p>Perfect for regular weekly needs.</p>

                    <div className={styles.lPrice}>Rs.{plansData["drinking_weekly"].price}</div>

                    <button onClick={()=> navigate("/plandetails" , {
                        state : { planKey : "drinking_weekly"}}
                        )}>More Details</button>
                </div>

                <div className={styles.monthly}>
                    <h5>Monthly Plan</h5>
                    <p>Best value for frequent customers.</p>

                    <div className={styles.lPrice}>Rs.{plansData["drinking_monthly"].price}</div>

                    <button onClick={()=> navigate("/plandetails" , {
                        state : { planKey : "drinking_monthly"}}
                        )}>More Details</button>
                </div>

                <div className={styles.custom}>
                    <h5>Custom Plan</h5>
                    <p>Flexible plan tailored to your needs.</p>

                    <div className={styles.lPrice}>Rs.500+</div>

                    <button onClick={()=> navigate("/CustomServices" , {
                        state : {planKey : "water"}}
                        )}>More Details</button>
                </div>

                </div>

                
            </div>


        </div>

    </section>
    </>
    
  )
}
