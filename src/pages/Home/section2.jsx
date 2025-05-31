import FamilyImg from "../../assets/kingsfam.jpg";
import Styles from "./section2.module.css";

function Section2() {
  return (
    <div className={Styles.section2_container}>
      <div className={Styles.family_container}>
        <img
          className={Styles.family_image}
          src={FamilyImg}
          alt="We are Family"
        />
        <div className={Styles.family_text}>
          <h1>We are KINGS</h1>
          <br />
          <p>
            We’re a local barbershop that’s all about clean cuts, good vibes,
            and making you look your best. Since 2017, we’ve been helping people
            walk out feeling fresh and confident.
          </p>
          <br />
          <p>
            Whether you’re here for a quick trim or a full style change, our
            barbers know how to deliver. We mix classic barbering with modern
            style in a space that feels laid-back and welcoming.
          </p>
          <br />
          <p>Come in for the cut. Stay for the vibe.</p>
        </div>
      </div>
    </div>
  );
}
export default Section2;
