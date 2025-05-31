import Styles from "./section3.module.css";
import clock from "../../assets/clock.png";
import gps from "../../assets/gps.png";
import phone from "../../assets/phone.png";

function Section3() {
  return (
    <div className={Styles.section3_container}>
      <div className={Styles.info_container}>
        <div className={Styles.info_general}>
          <h2>Open Hours</h2>
          <img className={Styles.info_img} src={clock} alt="Clock" />
          <h3>Monday-Sunday</h3>
          <p>8 AM - 8 PM</p>
        </div>
        <div className={Styles.info_general}>
          <h2>Location</h2>
          <img className={Styles.info_img} src={gps} alt="GPS" />
          <h3>Jl. Padma no.49, Legian.</h3>
        </div>
        <div className={Styles.info_general}>
          <h2>Contact</h2>
          <img className={Styles.info_img} src={phone} alt="Phone" />
          <h3>+62 812 399 0968</h3>
        </div>
      </div>
    </div>
  );
}

export default Section3;
