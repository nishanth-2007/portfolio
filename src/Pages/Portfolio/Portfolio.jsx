import Projectcard from "./Projectcard";
import "./Portfolio.css";
import ProjectDetails from "./ProjectDetails";
import  projects  from "../../data/projects";

 function Portfolio() {

    

    return (
        <div className="portfolio-container">
            <div className="header">
                <h1>Portfolio</h1>
            </div>

            <div className="underline"></div>

            <div className="projects">
                {projects.map((project) => (
                    <Projectcard
                        key={project.title}
                        project={project}
                    />
                ))}
            </div>
        </div>
    );
}

export default Portfolio;