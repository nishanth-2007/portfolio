function SkillCard({icon,title,text}) {
    return (

            <div className="skill-card">
                <div className="skill-card-icon">
                    <img src={icon} alt="" />
                </div>
                <div className="skill-card-content">
                    <h2 className="skill-card-title">{title} </h2>
                    <p className="skill-card-text">{text} </p>
                </div>
            </div>

    );
}

export default SkillCard;