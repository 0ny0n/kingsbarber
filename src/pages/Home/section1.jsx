import Hero from "../../assets/hero.jpg";
import Styles from "./section1.module.css";

function Section1() {
  return (
    <div>
      <div className={Styles.hero_container}>
        <div className={Styles.hero_text}>
          <h2>Fresh Cut, Good Talk.</h2>
          <h1>KINGS Barbershop</h1>
          <p>
            Step in for a fresh cut, stay for the easygoing atmosphere, great
            conversations, and the kind of service that feels like catching up
            with an old friend.
          </p>
          <button className={Styles.hero_button}>Book now!</button>
        </div>

        <img className={Styles.hero_image} src={Hero} alt="Hero Image" />
      </div>
    </div>
  );
}
export default Section1;
