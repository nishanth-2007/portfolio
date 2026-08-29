import PersonalContent from "./PersonalContent";
import ContactItem from "./ContactItem";
import SocialMedia from "./SocialMedia";
import { useEffect, useState } from "react";
import "./Sidebar.css";

export function Sidebar() {
  const [showContacts, setShowContacts] = useState(true);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1024px)");

    const updateSidebarState = () => {
      setShowContacts(!mobileQuery.matches);
    };

    updateSidebarState();
    mobileQuery.addEventListener("change", updateSidebarState);

    return () => {
      mobileQuery.removeEventListener("change", updateSidebarState);
    };
  }, []);

  return (
    <>
      <div
        className={`side-bar ${showContacts ? "is-expanded" : "is-collapsed"}`}
      >
        <PersonalContent />

        <button
          type="button"
          className="show-contacts-button"
          onClick={() => setShowContacts((current) => !current)}
          aria-expanded={showContacts}
        >
          {showContacts ? "Hide Contacts" : "Show Contacts"}
        </button>

        <div className="horizontal-line"> </div>

        <div className="contact-details">
          <ContactItem
            icon={<i className="fa-regular fa-envelope"></i>}
            title="Email"
            value="godasunishanth04@gmail.com"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=godasunishanth04@gmail.com"
          />

          <ContactItem
            icon={<i className="fa-solid fa-phone"></i>}
            title={"Phone"}
            value="+91 7702842815"
            href="tel:+917702842815"
          />

          <ContactItem
            icon={<i className="fa-solid fa-calendar-days"></i>}
            title={"Birthday"}
            value={"May 05, 2007"}
          />

          <ContactItem
            icon={<i className="fa-solid fa-location-dot"></i>}
            title={"Location"}
            value={"Visakhapatnam"}
          />
        </div>

        <div className="social-media">
          <SocialMedia
            icon={<i className="fa-brands fa-facebook"></i> }
            href="https://www.facebook.com/profile.php?id=61593679182432/"
          />
          <SocialMedia
            icon={<i className="fa-brands fa-twitter"></i>}
            href="https://x.com/gnishanth04/"
          />
          <SocialMedia
            icon={<i className="fa-brands fa-instagram"></i>}
            href="https://www.instagram.com/nishanth__godasu/"
          />
        </div>
      </div>
    </>
  );
}
