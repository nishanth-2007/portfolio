import "./Contact.css";
import { useForm } from "@formspree/react";
import { useRef ,useEffect} from "react";

function Contact() {


    const [state, handleSubmit] = useForm("xeaqojby");
    const formRef = useRef(null);

    useEffect(() => {
    if (state.succeeded) {
        formRef.current.reset();
    }
}, [state.succeeded]);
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

        <form className="contact-form" onSubmit={handleSubmit} ref={formRef}>
          <h2 className="contact-form-header">Contact Form</h2>

          <div className="contact-form-input">
            <input
              type="text"
              name="name"
              placeholder="Full name"
              className="input-name"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              className="input-email"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              className="input-message"
              required
            />
          </div>

          <button type="submit" disabled={state.submitting}>
            <i className="fa-solid fa-paper-plane"></i>

            {state.submitting ? "Sending..." : "Send Message"}
          </button>

          {state.succeeded && (
            <p className="form-success">
              Thanks! Your message has been sent successfully.
            </p>
          )}
        </form>

        <div className="connection-links">
          <a href="https://github.com/nishanth-2007" target="_blank">
            <i className="fa-brands fa-github"></i>GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/godasu-nishanth-259672345/"
            target="_blank"
          >
            <i className="fa-brands fa-linkedin"></i>LinkedIn
          </a>
        </div>
      </div>
    </>
  );
}

export default Contact;
