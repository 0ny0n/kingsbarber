import Styles from "./loc2.module.css";
import FrontView from "../../assets/kingsfront.png";
import InteriorView from "../../assets/kingsinterior.png";

function loc2() {
  return (
    <div className={Styles.loc2_container}>
      <div className={Styles.card}>
        <img
          src={FrontView}
          alt="Barbershop Front View"
          className={Styles.img}
        />
        <div className={Styles.text}>
          <h3>Visit us at</h3>
          <p>Jl. Padma No. 49, Legian</p>
        </div>
      </div>
      <div className={Styles.card}>
        <img
          src={InteriorView}
          alt="Barbershop Interior View"
          className={Styles.img}
        />
        <div className={Styles.text}>
          <h3>Visit us at</h3>
          <p>Jl. Padma No. 49, Legian</p>
        </div>
      </div>
    </div>
  );
}

export default loc2;
