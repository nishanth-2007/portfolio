import ecommerce from "../assets/ProjectsImages/ecommerce.png";
import gitfinder from "../assets/ProjectsImages/gitfinder.png";
import chatbot from "../assets/ProjectsImages/chatbot.png";
import recipeFinder from "../assets/ProjectsImages/recipe-finder.png";

const projects = [
  {
    id: "ecommerce",
    title: "E-Commerce Website",

    description: "A responsive e-commerce application built with React.",

    fullDescription:
      "A responsive e-commerce application where users can browse products and interact with the application through a clean and responsive interface.",

    features: [
      "Responsive user interface",
      "Product listing",
      "Reusable React components",
      "API-based product data",
    ],

    technologies: ["React", "JavaScript", "CSS"],

    image: ecommerce,

    liveLink: "https://ecommerce-fastora.onrender.com/",
    githubLink: "https://github.com/nishanth-2007/ecommerce-fastora/",
  },
  {
    id: "github-finder",
    title: "Github finder",

    description: "A responsive web application to find a gitHub profile.",

    fullDescription:
      "A responsive web application where users can search for the gitHub profiles just with the username without any requirement of logging in to their personal github profile.",

    features: [
      "Responsive user interface",
      "GitHub user profiles",
      "Reusable React components",
      "API-based profiles",
    ],

    technologies: ["HTML", "JavaScript", "CSS"],

    image: gitfinder,

    liveLink: "https://git-hub-finder-search.vercel.app/",
    githubLink: "https://github.com/nishanth-2007/GitHubFinder/",
  },
  {
    id: "chatbot",
    title: "Chatbot",
    description:
        "A simple interactive chatbot that responds to predefined commands and provides basic utility functions.",

    fullDescription:
        "A lightweight chatbot application built to understand and respond to a predefined set of user commands. The chatbot can perform simple utility-based interactions such as flipping a coin, rolling a dice, and providing the current date. It also handles unsupported inputs by displaying a fallback response to the user.",

    features: [
        "Interactive chat interface",
        "Predefined command-based responses",
        "Coin flip functionality",
        "Dice roll functionality",
        "Current date response",
        "Fallback response for unsupported queries"
    ],

    technologies: [
        "HTML",
        "CSS",
        "JavaScript"
    ],

    image: chatbot,

    liveLink: "https://chatbot-ai-limited.vercel.app/",
    githubLink: "https://github.com/nishanth-2007/chatbot"
    },
  {
    id: "recipe-finder",
    title: "Recipe Finder",

    description:
        "A recipe search application that uses TheMealDB API to help users discover recipes.",

    fullDescription:
        "A responsive recipe finder application that allows users to search for recipes and explore their details. The application integrates with TheMealDB API to fetch recipe data dynamically based on user searches. This project helped me understand REST API integration, asynchronous JavaScript, handling API responses, and dynamically rendering data in the user interface.",

    features: [
        "Search recipes by name",
        "Fetch recipe data using TheMealDB API",
        "Display recipes dynamically",
        "View recipe details",
        "Responsive user interface",
        "Handle API responses"
    ],

    technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "TheMealDB API"
    ],

    image: recipeFinder,

    liveLink: "https://recipe-finder-mealdb.vercel.app/",
    githubLink: "https://github.com/nishanth-2007/RecipeFinder"
}
];

export default projects;
