// src/data/ProjectData.js  (or wherever you keep data files)

// ⬇️ Import your images (change the filenames to match your real assets)
import img1 from "../../assets/images/img1.png";
import img2 from "../../assets/images/img2.png";
import img3 from "../../assets/images/img3.png";
import img4 from "../../assets/images/img4.png";
import img5 from "../../assets/images/img5.png";
import img6 from "../../assets/images/img6.png";
import img7 from "../../assets/images/img7.png";

// ⬇️ Export the array (professional pattern: data module, not a React component)
export const ProjectData = [
  {
    id: "p1",
    title: "SR Construction Ltd. – Business Website",
    description: `The SR Construction Ltd. website was a professional project designed for a real estate and construction business.  
    The main goal was to create a modern, responsive, and business-oriented website that highlights the company’s services and credibility.  

    Key features of the website include:  
    - A Hero Section introducing the brand with a strong visual impact.  
    - Services Section detailing construction and real estate solutions.  
    - Project Showcase to highlight past and ongoing works.  
    - Contact Section allowing users to connect directly with the company.  

    This project focused on delivering a user-friendly design with a clean layout and fully responsive structure for desktop and mobile devices.`,
    image: img1,
    liveDemo: "https://srconstruction.netlify.app/",
    details: "https://example.com/aritmatika-solver/details",
    lable: "Responsive Design",
  },
  {
    id: "p2",
    title: "Market2Marketing – Digital Agency Website",
    description: `This was a freelancing project where I developed a complete business website for Market2Marketing, a Delhi-based digital marketing agency.  

    The goal was to design a modern, responsive, and high-conversion website that highlights the company’s services, client success stories, and expertise in digital growth.  

    Key sections/features:  
    - Hero Section with strong branding and tagline.  
    - About & Services Section (SEO, Social Media, E-commerce Solutions, Content Strategy).  
    - Case Studies & Process Section (Discovery → Implementation → Collaboration).  
    - Testimonials Carousel with real client feedback.  
    - Contact Section with call-to-action and lead form.  
    - Fully responsive design for all devices.  

    This project emphasized professional UI/UX, clean layouts, and user-focused content presentation to position the agency as a trusted brand.`,
    image: img2,
    liveDemo: "https://market2marketing.in",
    details: "https://example.com/autochat-discord/details",
    lable: "Client Project",
  },
  {
    id: "p4",
    title: "Spotify Clone",
    description:
      "A Spotify-inspired music streaming web app clone. Features include a modern homepage, popular artists and albums section, radio playlists, featured charts, and trending episodes. Built with responsive design for a seamless experience across devices.",
    image: img4,
    liveDemo: "https://spotify-4.netlify.app/",
    details: "https://example.com/todo-list/details",
    lable: "Music App Clone",
  },
  {
    id: "p5",
    title: "Currency Converter",
    description:
      "A simple and interactive web app to convert currencies in real-time. Users can enter an amount, choose currencies, and instantly view exchange rates using a live API. Built with JavaScript and responsive UI.",
    image: img5,
    liveDemo: "https://currency3convertor.netlify.app/",
    details: "https://example.com/weather-dashboard/details",
    lable: "API Project",
  },
  {
    id: "p6",
    title: "Weather App 🌐",
    description:
      "A real-time weather application where users can search for any city and instantly view details like temperature, wind speed, humidity, population, and location info. Built with a weather API and responsive UI for smooth usage across devices.",
    image: img6,
    liveDemo: "https://skyfetch.netlify.app/",
    details: "https://example.com/expense-tracker/details",
    lable: "API Project",
  },
  {
    id: "p7",
    title: "ExpertISO – Certification Services UI",
    description:
      "A practice project designed as a business website for Diamond India Certification Services. It showcases ISO certifications, compliance services, top clients, and a simple online consultation process. Built with a professional UI and fully responsive design.",
    image: img7,
    liveDemo: "https://expertiso.netlify.app/",
    details: "https://example.com/recipe-finder/details",
    lable: "Practice UI",
  },
  {
    id: "p3",
    title: "Study College – Learning Platform",
    description:
      "An educational platform built to help students learn, build projects, and connect with a coding community. Includes course sections, project showcases, community stats, and responsive design.",
    image: img3,
    liveDemo: "https://study-college.netlify.app/",
    details: "https://example.com/buku-catatan/details",
    lable: "EdTech Platform",
  },
];

export default ProjectData;
