import Styles from "./loc1.module.css";
import BarberPole from "../../assets/barberpole.png";

function loc1() {
  return (
    <div className={Styles.loc1_container}>
      <div className={Styles.head_tail}>
        <hr className={Styles.line} />
        <img className={Styles.pole_img} src={BarberPole} alt="Barber Pole" />
        <hr className={Styles.line} />
      </div>

      <div className={Styles.title}>
        <h1>Our Location</h1>
        <p>Visit us at our premium barbershop in the heart of Legian</p>
      </div>
    </div>
  );
}

export default loc1;
