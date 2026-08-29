import "./ContactItem.css";

function ContactItem({ icon, title, value, href }) {
  return (
    <>
      <div className="contact-item">
        <div className="contact-icon">{icon}</div>
        <div className="contact-info">
          <p className="contact-title">{title}</p>
          {href ? (
            <a
              className="contact-link"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {value}
            </a>
          ) : (
            <p>{value}</p>
          )}
        </div>
      </div>
    </>
  );
}

export default ContactItem;
