import { useState, useRef, useEffect } from "react";
import Styles from "./loc3.module.css";
import contact_phone from "../../assets/contact_phone.png";
import contact_instagram from "../../assets/contact_instagram.png";
import contact_whatsapp from "../../assets/whatsapp_logo.png";
import contact_email from "../../assets/contact_email.png";
import contact_facebook from "../../assets/facebook_logo.png";

const Loc3 = () => {
  const [activeTab, setActiveTab] = useState("location");
  const contentRef = useRef(null);
  const wrapperRef = useRef(null);

  // Animate height change on tab switch
  useEffect(() => {
    if (wrapperRef.current && contentRef.current) {
      const contentHeight = contentRef.current.offsetHeight;
      wrapperRef.current.style.height = `${contentHeight}px`;
    }
  }, [activeTab]);

  return (
    <div className={Styles.info_container}>
      <div className={Styles.button_container}>
        <div className={Styles.info_button}>
          <button
            className={`${Styles.tab_button} ${
              activeTab === "location" ? Styles.active : ""
            }`}
            onClick={() => setActiveTab("location")}
          >
            Location
          </button>

          <button
            className={`${Styles.tab_button} ${
              activeTab === "contact" ? Styles.active : ""
            }`}
            onClick={() => setActiveTab("contact")}
          >
            Contact
          </button>
        </div>
      </div>

      {/* Animated wrapper */}
      <div className={Styles.tab_wrapper} ref={wrapperRef}>
        <div ref={contentRef} className={Styles.tab_fade}>
          {activeTab === "location" && (
            <div className={Styles.tab_container}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.847394174658!2d115.16712227589845!3d-8.706038388726991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd246c30cfacc71%3A0xac0dc28dc00f8041!2sKings%20Barbershop%20and%20Coffee!5e0!3m2!1sen!2sid!4v1748964252638!5m2!1sen!2sid"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kings Barbershop Location"
                className={Styles.google_map}
              ></iframe>
              <div className={Styles.loc_text}>
                <h3>Address</h3>
                <p>Jl. Padma No.49, Legian.</p>
                <p>Kuta, Badung Regency</p>
                <p>Bali, Indonesia</p>
                <a href="https://www.example.com">
                  <button className={Styles.direction_button}>
                    Get Direction
                  </button>
                </a>
              </div>
            </div>
          )}
          {activeTab === "contact" && (
            <div className={Styles.contact_all}>
              <h2>Get in Touch!</h2>
              <div className={Styles.grid_parents}>
                <div className={Styles.contact_section}>
                  <img src={contact_whatsapp} alt="" />
                  <div className={Styles.contact_text}>
                    <h3>WhatsApp</h3>
                    <a href="https://">+62 812 3990 968</a>
                  </div>
                </div>
                <div className={Styles.contact_section}>
                  <img src={contact_instagram} alt="" />
                  <div className={Styles.contact_text}>
                    <h3>Instagram</h3>
                    <a href="https://www.instagram.com/kingsbarberandcoffee/">
                      @kingsbarberandcoffee
                    </a>
                  </div>
                </div>
                <div className={Styles.contact_section}>
                  <img src={contact_facebook} alt="" />
                  <div className={Styles.contact_text}>
                    <h3>Facebook</h3>
                    <a href="https://www.facebook.com/profile.php?id=100079293857559">
                      Kings Barber and Coffee
                    </a>
                  </div>
                </div>
                <div className={Styles.contact_section}>
                  <img src={contact_email} alt="" />
                  <div className={Styles.contact_text}>
                    <h3>Email</h3>
                    <a href="">kings.barbershop@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Loc3;
