import PersonalContent from "./PersonalContent";
import ContactItem from "./ContactItem";
import SocialMedia from "./SocialMedia";
import "./Sidebar.css";

export function Sidebar() {
    return (
        <>
            <div className="side-bar">
                <PersonalContent />

                <div className="horizontal-line">  </div>

                <div className="contact-details">

                    <ContactItem icon={<i className="fa-regular fa-envelope"></i>} title={"Email"} value={"godasunishanth04@gmail.com"} />
                    
                    <ContactItem icon={<i className="fa-solid fa-phone"></i>} title={"Phone"} value={"+91 7702842815"} />
                    
                    <ContactItem icon={<i className="fa-solid fa-calendar-days"></i>} title={"Birthday"} value={"May 05, 2007"} />
                    
                    <ContactItem  icon={<i className="fa-solid fa-location-dot"></i>} title={"Location"} value={"Visakhapatnam"} />

                </div>
                    
                <div className="social-media">
                    <SocialMedia icon={<i className="fa-brands fa-facebook"></i>} />
                <SocialMedia  icon={<i className="fa-brands fa-twitter"></i>} />
                <SocialMedia icon={<i className="fa-brands fa-instagram"></i>}/>
                </div>
            </div>
        </>
    );
}