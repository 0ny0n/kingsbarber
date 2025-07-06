"use client";

import { useState } from "react";
import styles from "./testloc.module.css";
import gakadagambar from "../../assets/gakadagambar.png";

const LocationPage = () => {
  const [activeTab, setActiveTab] = useState("directions");

  return (
    <div className={styles.locationPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.title}>Our Location</h1>
        <p className={styles.subtitle}>
          Visit us at our premium barbershop in the heart of Legian
        </p>
      </section>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.container}>
          {/* Location Images */}
          <section className={styles.imageSection}>
            <div className={styles.imageGrid}>
              <div className={styles.imageCard}>
                <img src={gakadagambar} alt="Kings Barbershop Exterior" />
                <div className={styles.imageOverlay}>
                  <h3>Visit us at</h3>
                  <p>Jl. Padma No.49, Legian</p>
                </div>
              </div>
              <div className={styles.imageCard}>
                <img src={gakadagambar} alt="Kings Barbershop Interior" />
                <div className={styles.imageOverlay}>
                  <h3>Modern Interior</h3>
                  <p>Comfortable & Clean Environment</p>
                </div>
              </div>
            </div>
          </section>

          {/* Info Tabs */}
          <section className={styles.infoSection}>
            <div className={styles.tabs}>
              <button
                className={`${styles.tab} ${
                  activeTab === "directions" ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab("directions")}
              >
                Directions
              </button>
              <button
                className={`${styles.tab} ${
                  activeTab === "hours" ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab("hours")}
              >
                Hours
              </button>
              <button
                className={`${styles.tab} ${
                  activeTab === "contact" ? styles.activeTab : ""
                }`}
                onClick={() => setActiveTab("contact")}
              >
                Contact
              </button>
            </div>

            <div className={styles.tabContent}>
              {activeTab === "directions" && (
                <div className={styles.directionsTab}>
                  <div className={styles.mapContainer}>
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.847394174658!2d115.16712227589845!3d-8.706038388726991!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd246c30cfacc71%3A0xac0dc28dc00f8041!2sKings%20Barbershop%20and%20Coffee!5e0!3m2!1sen!2sid!4v1748964252638!5m2!1sen!2sid"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Kings Barbershop Location"
                      className={styles.googleMap}
                    ></iframe>
                  </div>
                  <div className={styles.addressInfo}>
                    <h3>Address</h3>
                    <p>Jl. Padma No.49, Legian</p>
                    <p>Kuta, Badung Regency</p>
                    <p>Bali, Indonesia</p>
                    <button className={styles.directionsBtn}>
                      Get Directions
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "hours" && (
                <div className={styles.hoursTab}>
                  <h3>Opening Hours</h3>
                  <div className={styles.hoursList}>
                    <div className={styles.hourItem}>
                      <span>Monday - Sunday</span>
                      <span>8:00 AM - 8:00 PM</span>
                    </div>
                    <div className={styles.hourItem}>
                      <span>Public Holidays</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                  <div className={styles.statusBadge}>
                    <span className={styles.openStatus}>Open Now</span>
                  </div>
                </div>
              )}

              {activeTab === "contact" && (
                <div className={styles.contactTab}>
                  <h3>Get in Touch</h3>
                  <div className={styles.contactMethods}>
                    <div className={styles.contactItem}>
                      <div className={styles.contactIcon}>📞</div>
                      <div>
                        <h4>Phone</h4>
                        <p>+62 123 456 789</p>
                      </div>
                    </div>
                    <div className={styles.contactItem}>
                      <div className={styles.contactIcon}>💬</div>
                      <div>
                        <h4>WhatsApp</h4>
                        <p>Quick responses guaranteed</p>
                      </div>
                    </div>
                    <div className={styles.contactItem}>
                      <div className={styles.contactIcon}>📧</div>
                      <div>
                        <h4>Email</h4>
                        <p>info@kingsbarbershop.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* CTA Section */}
          <section className={styles.ctaSection}>
            <div className={styles.ctaCard}>
              <h2>Ready for a Fresh Cut?</h2>
              <p>
                Book your appointment now and experience the Kings treatment
              </p>
              <div className={styles.ctaButtons}>
                <button className={styles.primaryBtn}>
                  Make an Appointment
                </button>
                <button className={styles.secondaryBtn}>
                  <span className={styles.whatsappIcon}>💬</span>
                  WhatsApp Us
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default LocationPage;
