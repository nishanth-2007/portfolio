import "./SocialMedia.css";

function SocialMedia({icon,href}) {
    return (
        <>
                 <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
        >
                <div className="media-icon">
                    {icon}
            </div>
        </a>
        </>
    );
}

export default SocialMedia;