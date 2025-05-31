import skilledBarber from "../../assets/skilledbarberman.jpg";
import Booking from "../../assets/ezbooking.jpg";
import Placeholder from "../../assets/gakadagambar.png";
import Styles from "../Home/section4.module.css";

function Section4() {
  return (
    <div className={Styles.section4_container}>
      <div className={Styles.content_wrapper}>
        <div className={Styles.whyUs_container}>
          <h1>Why Us?</h1>
          <p>We're more than just a haircut</p>
        </div>
        <div className={Styles.grid_parent}>
          <div className={Styles.repeater_container}>
            <img className={Styles.img} src={skilledBarber} alt="Barber" />
            <h2>Skilled Barbers</h2>
            <p>
              Our barbers are trained, talented, and passionate about their
              craft. From fades to full restyles, you're in expert hands.
            </p>
          </div>
          <div className={Styles.repeater_container}>
            <img className={Styles.img} src={Booking} alt="Barber" />
            <h2>Fast & Easy Booking</h2>
            <p>
              We respect your time. Book your appointment instantly through
              WhatsApp and we’ll handle the rest.
            </p>
          </div>
          <div className={Styles.repeater_container}>
            <img className={Styles.img} src={Placeholder} alt="Barber" />
            <h2>Hygiene First</h2>
            <p>
              Clean tools. Clean shop. Clean cuts. We follow strict sanitation
              practices because your safety matters.
            </p>
          </div>
          <div className={Styles.repeater_container}>
            <img className={Styles.img} src={skilledBarber} alt="Barber" />
            <h2>Modern Meets Classic</h2>
            <p>
              Whether you want a timeless gentleman’s cut or a bold new style,
              we’ve got the skills and taste to match your vibe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section4;
