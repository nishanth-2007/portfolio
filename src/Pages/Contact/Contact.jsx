import "./Contact.css"

function Contact() {
    return (
        <>
            <div className="contact-content">
                <div className="contact-header">
                    <h1>Contact</h1>
                </div>

                <div className="underline"></div>

                <div className="contact-text-message">
                    <p>Have a project or opportunity in mind ? </p>
                    <p>Feel free to reach out.</p>
                </div>

                <div className="contact-form">
                    <h2 className="contact-form-header">
                        Contact Form
                    </h2>

                    <div className="contact-form-input">
                        <input type="text" placeholder="Full name" className="input-name" />
                        <input type="email" placeholder="Email address" className="input-email" />
                        <textarea type="text" placeholder="Your Message" className="input-message" />
                    </div>

                    <button type="submit" ><i className="fa-solid fa-paper-plane"></i>Send Message</button>
                </div>

                <div className="connection-links">
                    <a href="#" target="_blank"><i className="fa-brands fa-github"></i>GitHub</a>
                    <a href="#" target="_blank"><i className="fa-brands fa-linkedin"></i>LinkedIn</a>
                </div>
            </div>
        </>
    );
}

export default Contact;