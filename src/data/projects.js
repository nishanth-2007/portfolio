import ecommerce from "../assets/ProjectsImages/ecommerce.png";
import gitfinder from "../assets/ProjectsImages/gitfinder.png";

 const projects = [
        {
            id:"ecommerce",
            title: "E-Commerce Website",

        description:
            "A responsive e-commerce application built with React.",

        fullDescription:
            "A responsive e-commerce application where users can browse products and interact with the application through a clean and responsive interface.",

        features: [
            "Responsive user interface",
            "Product listing",
            "Reusable React components",
            "API-based product data"
        ],

        technologies: [
            "React",
            "JavaScript",
            "CSS"
        ],

        image: ecommerce,

        liveLink: "https://ecommerce-fastora.onrender.com/",
        githubLink: "YOUR_GITHUB_LINK"
        },
        {
            id:"github-finder",
            title: "Github finder",

        description:
            "A responsive web application to find a gitHub profile.",

        fullDescription:
            "A responsive e-commerce application where users can search for the gitHub profiles just with the username without any requirement of logging in to their personal github profile.",

        features: [
            "Responsive user interface",
            "GitHub user profiles",
            "Reusable React components",
            "API-based profiles"
        ],

        technologies: [
            "HTML",
            "JavaScript",
            "CSS"
        ],

        image: gitfinder,

        liveLink: "https://ecommerce-fastora.onrender.com/",
        githubLink: "YOUR_GITHUB_LINK"
        }
]
    
export default projects;