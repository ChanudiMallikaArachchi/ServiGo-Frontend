import styles from "./navbar.module.css";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

    const goHome = () => {
    navigate("/");
  };

  return (
    <nav className={styles.navbar}>
      
      {/* LEFT: Auth buttons */}
      <div className={styles.left}>
        <span className={styles.logo}>
          <img src="./logo.png" alt="logo" />
        </span>
        <span className={styles.brand}>ServiGo</span>
      </div>

      {/* CENTER: Navigation links */}
      <div className={styles.center}>
        <div className={styles.mainLinks}>
          <span onClick={goHome}>Home</span>
          <span onClick={()=> navigate("/services")}>Services</span>
          <span onClick={()=> navigate("/pricing")}>Pricing</span>
        </div>

        <div className={styles.extraLinks}>
          <span >About</span>
          <span >Contact</span>
        </div>
      </div>

      {/* RIGHT: Logo */}
      <div className={styles.right}>
        <button className={styles.authBtn} onClick={()=> navigate("/login")}>Login</button>
        <button className={styles.authBtnOutline} onClick={()=> navigate("/signup")}>Sign Up</button>
      </div>

    </nav>
  );
}

