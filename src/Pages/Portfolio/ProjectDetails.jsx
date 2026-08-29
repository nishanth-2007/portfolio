import  projects  from "../../data/projects";
import { Link,useParams } from "react-router-dom";
import "./ProjectDetails.css";

function ProjectDetails() {
    
    const { projectId } = useParams();

     const project = projects.find(
        (project) => project.id === projectId
    );

    if (!project) {
    return <h1>Project not found</h1>;
}

    return (
        <div className="project-details-page">
        
            <h1 className="project-details-heading">{project.title}</h1>

            <div className="underline"></div>

            <Link to="/portfolio" className="back-button">
                    ←  Back to Projects
            </Link>

            <img
                className="project-details-img"
                src={project.image}
                alt={project.title}
            />
        <div className="project-info">
            <section className="project-section">
                <h2 className="about-project">About Project</h2>

                <p className="full-description">
                    {project.fullDescription}
                </p>
            </section>

            <section className="project-section">
                <h2 className="features">Features</h2>

                <ul className="project-features">
                    {project.features.map((feature) => (
                        <li key={feature}>
                            {feature}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="project-section"> 
                <h2>Technologies</h2>

                <div className="project-technologies">
                    {project.technologies.map((tech) => (
                        <span key={tech}>
                            {tech}
                        </span>
                    ))}
                </div>
            </section>

            <section className="projects-link">
                <a href={project.githubLink} target="_blank">GitHub</a>
                <a href={project.liveLink} target="_blank">Live Demo</a>
            </section>
        </div>
        </div>
    );
}

export default ProjectDetails;