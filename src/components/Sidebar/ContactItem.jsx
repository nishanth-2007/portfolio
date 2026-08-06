import "./ContactItem.css";

function ContactItem({ icon, title, value }) {
  return (
    <>
        <div className="contact-item">
          <div className="contact-icon">
            {icon}
          </div>
          <div className="contact-info">
            <p className="contact-title">{ title}</p>
            <a href="" className="contact-link" >{ value}</a>
          </div>
        </div>
    </>
  );
}

export default ContactItem;
