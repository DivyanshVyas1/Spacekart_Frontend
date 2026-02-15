import React from "react";
import "./Info.css";

const Info = () => {
  return (
    <div className="info-page">
      <header className="info-header">
        <h1 className="info-title">More about Spacekart</h1>
        <p className="info-subtitle">
          Learn how the platform works and who we are.
        </p>
      </header>

      <main className="info-layout">
        <section className="info-card info-card-primary">
          <h2 className="info-card-title">How it works</h2>
          <div className="info-divider" />
          <div className="info-steps">
            <div className="info-step">
              <span className="info-step-icon">🔍</span>
              <p className="info-step-text">
                Browse spaces by type, size, and location to find what fits your
                need.
              </p>
            </div>
            <div className="info-step">
              <span className="info-step-icon">📅</span>
              <p className="info-step-text">
                View details, pick your interval, and book securely through
                Spacekart.
              </p>
            </div>
            <div className="info-step">
              <span className="info-step-icon">🚀</span>
              <p className="info-step-text">
                Start using the reserved space as per your booking dates.
              </p>
            </div>
            <div className="info-step">
              <span className="info-step-icon">⭐</span>
              <p className="info-step-text">
                After your usage, share feedback to help hosts and future
                renters.
              </p>
            </div>
          </div>
        </section>

        <section className="info-right-column">
          <article className="info-card">
            <h2 className="info-card-title">About us</h2>
            <p className="info-paragraph">
              Spacekart is built to solve the everyday problem of finding safe,
              affordable storage and parking spaces near you. Instead of only
              relying on big warehouses, we connect you with spare spaces from
              trusted hosts &mdash; homes, godowns, small warehouses, and more.
            </p>
            <p className="info-paragraph">
              Our goal is to make the process simple: discover spaces, compare
              options, and book in just a few clicks, while hosts earn from
              their unused areas.
            </p>
          </article>

          <article className="info-card">
            <h2 className="info-card-title">The Company</h2>
            <p className="info-paragraph">
              Spacekart is an early-stage startup focused on flexible storage
              and parking solutions. We bring together renters who need space
              and owners who have extra capacity, giving both sides a smooth
              digital experience.
            </p>
            <p className="info-paragraph">
              With a focus on clear pricing, simple bookings, and good support,
              we are working towards making space management more efficient and
              accessible in modern cities.
            </p>
          </article>

          <article className="info-card">
            <h2 className="info-card-title">Connect us</h2>
            <p className="info-paragraph">
              For any questions, feedback, or partnership ideas, reach out to us
              anytime.
            </p>
            <div className="info-contact-box">
              <span className="info-contact-label">Email</span>
              <a
                href="mailto:peepal.team@gmail.com"
                className="info-contact-email"
              >
                peepal.team@gmail.com
              </a>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
};

export default Info;

