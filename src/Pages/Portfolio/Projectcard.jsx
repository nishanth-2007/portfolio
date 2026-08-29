import { Link } from "react-router-dom";
import "./Projectcard.css";

function Projectcard({ project }) {
  return (
    <Link to={`/portfolio/${project.id}`} className="project-card-link">
      <article className="project-card" >
        <img src={project.image} alt={project.title} className="project-img" />

        <div className="project-content">
          <h2 className="project-title">{project.title}</h2>
          <p className="project-des">{project.description}</p>
        </div>
      </article>
    </Link>
  );
}

export default Projectcard;
