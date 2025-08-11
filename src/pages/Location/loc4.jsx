import Styles from "./loc4.module.css";
import BarberPole from "../../assets/barberpole.png";

function loc4() {
  return (
    <div className={Styles.loc4_container}>
      <div className={Styles.card}>
        <h2>Ready for a Fresh Cut?</h2>
        <p>Book your appointment now and experience the Kings treatment</p>
        <button className={Styles.button}>Make an Appointment</button>
      </div>

      <div className={Styles.head_tail}>
        <hr className={Styles.line} />
        <img className={Styles.pole_img} src={BarberPole} alt="Barber Pole" />
        <hr className={Styles.line} />
      </div>
    </div>
  );
}

export default loc4;
