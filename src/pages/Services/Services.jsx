import Styles from "../Services/Services.module.css";
import BarberPole from "../../assets/barberpole.png";
import ProHaircut from "../../assets/procut.jpg";
import HeadShave from "../../assets/headshave.jpg";

function Card({ img, title, price, desc }) {
  return (
    <div className={Styles.repeater_container}>
      <img className={Styles.repeater_img} src={img} alt={title} />
      <div className={Styles.repeater_text}>
        <h2>{title}</h2>
        <h2>{price}</h2>
      </div>
      <div className={Styles.repeater_bottom_text}>
        <div className={Styles.repeater_line}></div>
        <p>{desc}</p>
      </div>
    </div>
  );
}

function Services() {
  return (
    <div>
      <div className={Styles.service_container}>
        <div className={Styles.head_tail}>
          <hr className={Styles.line} />
          <img className={Styles.pole_img} src={BarberPole} alt="Barber Pole" />
          <hr className={Styles.line} />
        </div>

        <h1>Our Services</h1>

        <div className={Styles.grid_parent}>
          <Card
            img={ProHaircut}
            title="Pro Haircut"
            price="175K"
            desc="Includes haircut, wash, styling with pomade or gel for a sharp,
              finished look."
          />

          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="200K"
            desc="Lorem Ipsum Dolor "
          />
        </div>
      </div>
    </div>
  );
}

export default Services;
