import Styles from "../Services/Services.module.css";
import BarberPole from "../../assets/barberpole.png";
import ProHaircut from "../../assets/procut.jpg";
import HeadShave from "../../assets/headshave.jpg";
import FadeCut from "../../assets/fade.jpg";
import Placeholder from "../../assets/gakadagambar.png";
import Shaving from "../../assets/shavinit.jpg";
import BeardTrim from "../../assets/beardtrim.jpg";
import BeardStyles from "../../assets/beardstyles.jpg";
import KingsCut from "../../assets/kingscut.jpg";
import KidsCut from "../../assets/kidscut.jpg";
import HairTattoo from "../../assets/hairtattoo.jpg";

import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

function Card({ img, title, price, desc }) {
  return (
    <motion.div
      className={Styles.repeater_container}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <img className={Styles.repeater_img} src={img} alt={title} />
      <div className={Styles.repeater_text}>
        <h2>{title}</h2>
        <h2>{price}</h2>
      </div>
      <div className={Styles.repeater_bottom_text}>
        <div className={Styles.repeater_line}></div>
        <p>{desc}</p>
      </div>
    </motion.div>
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

        <div className={Styles.title}>
          <h1>Our Services</h1>
          <p>
            Discover our full range of premium grooming services, tailored for
            every style and occasion.
          </p>
        </div>

        <div className={Styles.grid_parent}>
          <Card
            img={ProHaircut}
            title="Pro Haircut"
            price="175K"
            desc="Includes haircut, wash, styling with pomade or gel for a sharp,
              finished look."
          />

          <Card
            img={FadeCut}
            title="Classic Cut"
            price="200K"
            desc="Traditional haircut or fade styles crafted to perfection."
          />
          <Card
            img={Placeholder}
            title="Simple Cut"
            price="125K"
            desc="A straightforward buzz cut for a clean, no-fuss style."
          />
          <Card
            img={HeadShave}
            title="Head Shave"
            price="225K"
            desc="Complete head shave for a bold, clean appearance."
          />
          <Card
            img={Shaving}
            title="Shaving"
            price="185K"
            desc="Hot and cold towel treatment followed by a clean shave and aftershave application."
          />
          <Card
            img={BeardTrim}
            title="Beard Trim"
            price="100K"
            desc="Neat beard trimming with premium beard oil products."
          />
          <Card
            img={BeardStyles}
            title="Beard Styles"
            price="125K"
            desc="Custom beard styling to match your personality and face shape."
          />
          <Card
            img={KingsCut}
            title="Kings Cut"
            price="350K"
            desc="Full grooming — haircut, wash, styling, shave, and hot & cold towel with aftershave."
          />
          <Card
            img={KidsCut}
            title="Kids Cut"
            price="150K"
            desc="Specially styled cuts for kids, including wash, styling, and product use."
          />
          <Card
            img={HairTattoo}
            title="Hair Tattoo"
            price="200K"
            desc="Creative hair designs starting at affordable prices."
          />
        </div>

        <div className={Styles.head_tail}>
          <hr className={Styles.line} />
          <img className={Styles.pole_img} src={BarberPole} alt="Barber Pole" />
          <hr className={Styles.line} />
        </div>
      </div>
    </div>
  );
}

export default Services;
