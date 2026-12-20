// src/projects.ts

/* Tier Description:
Tier 4: Large Projects. Important. Must have a link for user to try/test.  
Tier 3: Work-related projects. Important. Examples of experience.
Tier 2: Medium-sized projects. Semi-important. Completed 
Tier 1: Small/simple projects. Not important. Incomplete
*/

import { type Project } from '../types/IProject'; // Import the interface

// Import images
import UnoHome from '../assets/images/projects/UnoHome.webp';
import TheHobbyHubHome from '../assets/images/projects/TheHobbyHubHome.webp';
import DVDCentral3 from '../assets/images/projects/DVDCentral3.webp';
import Criptografia from '../assets/images/projects/Criptografia.webp';
import SpaceFighters from '../assets/images/projects/SpaceFighters.webp';
import GroceryListDemo from '../assets/images/projects/GroceryListDemo.webp';
import GalleryAppDemo from '../assets/images/projects/GalleryAppDemo.webp';
import OCEPIContact1 from '../assets/images/projects/OCEPI-Contact1.webp';
import ICACHome from '../assets/images/projects/ICACHome.webp';
import ICACMeetingTimes from '../assets/images/projects/ICACMeetingTimes.webp';
import NCJTCHome from '../assets/images/projects/NCJTCHome.webp';
import NCJTCPayments01 from '../assets/images/projects/NCJTCPayments01.webp';
import NCJTCPayments02 from '../assets/images/projects/NCJTCPayments02.webp';
import Portfolio1to3 from '../assets/images/projects/Portfolio1to3.webp';
import PortfolioV1 from '../assets/images/projects/Portfoliov1.webp';
import PortfolioV2 from '../assets/images/projects/Portfoliov2.webp';
import PortfolioV3 from '../assets/images/projects/Portfoliov3.webp';
import CampusCoin1 from '../assets/images/projects/CampusCoin-NewSignUpScreen.webp';
import CampusCoin2 from '../assets/images/projects/CampusCoin-Dashboard.webp';
import CampusCoin3 from '../assets/images/projects/CampusCoin-CampusNavigator.webp';
import CampusCoin4 from '../assets/images/projects/CampusCoin-ManageFinances.webp';
import CampusCoin5 from '../assets/images/projects/CampusCoin-Settings.webp';
import TaleTailor1 from '../assets/images/projects/TaleTailor-Home.webp';
import TaleTailor2 from '../assets/images/projects/TaleTailor-ChooseYourTale.webp';
import TaleTailor3 from '../assets/images/projects/TaleTailor-Storyline1.webp';
// import GDGHero from '../assets/images/projects/GDGHero.webp';




export const projectsData: Project[] = [
  {
    id: 1,
    tier: 4,
    date: "2024-05",
    featured: true,
    title: "Uno Park",
    images: [UnoHome],
    categories: ["Unity", "API", "C#", "Videogame", "3D"],
    summary: "Uno Park is a fully-featured 3D game developed using C# and Unity game engine. A re-design of the classic UNO experience.",
    description: `**"Uno Park"** is a 3D Unity game developed as my final project for the Software Development AAS program at Fox Valley Technical College. \n\nWhile most classmates created 2D games and programs, I chose to self-learn *Unity 3D* for a more challenging experience. \n\nMy partner, _[Austin Steffes](https://www.linkedin.com/in/austin-steffes/)_, handled the **server-side backend**, database, and part of the game API using **Microsoft Azure**, while I focused on **Unity development**. This included world modeling, menu design, camera movement, animations, and overall game functionality. \n\nThe game idea was designed around the camera movement and animation. I aimed to showcase a park-themed environment with in-game objects acting as interactive menus for a better immersive experience.`,
    video: "https://www.youtube.com/embed/H7cmYf08RQY?feature=oembed",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/UnoPark-Unity.git",
        // No label needed, use default "View Source Code"
      },
      {
        type: 'game',
        url: "https://play.unity.com/en/games/892bb4cc-a19a-4142-9b00-5ecce18e1062/uno-park",
        label: "Play Uno Park"
      }
    ]
  },
  {
    id: 2,
    tier: 1,
    date: "2024-04",
    featured: false,
    title: "The Hobby Hub",
    images: [TheHobbyHubHome],
    categories: [".Net", "C#", "Agile Methodologies", "Form"],
    summary: "A ASP.Net application built in collaboration with a multidiciplinary team of developers following Agile Methodologies.",
    description: `This is my final project for the Agile Methodologies class, where I worked with three other developers using SCRUM for project management. The Hobby Hub is an **ASP.NET MVC** project built with **.NET Core**, following a code-first database approach using **Microsoft Entity Framework**. To ensure data security, we implemented **GUIDs** for unique identifiers and hashed user passwords. \n\nThe project features **JavaScript animations** and design elements to enhance the user experience. We also used CodePen.io to draw inspiration from public scripts, modifying the code to fit the MVC structure and meet specific project requirements.`,
    video: "https://www.youtube.com/embed/eUvfKQzT1qs?feature=oembed",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/TheHobbyHub.git",
      }
    ]
  },
  {
    id: 3,
    date: "2024-03",
    tier: 2,
    featured: false,
    title: "DVD Central",
    images: [DVDCentral3],
    categories: [".Net", "C#", "API", "DevOps", "MVC"],
    summary: "A scalable e-commerce web application built using ASP.NET MVC and Microsoft SQL Server.",
    description: `DVD Central is the main project developed in my ASP.Net class (3rd Term), and half of Advanced Software Development (4th term). \n\nThe project was **developed individually** to practice and improve the knowledge worked in class, including Object Oriented Programming (OOP), **ASP .Net**, **Model-View-Controller (MVC)**, **Mode-View-Viewmodel (MVVM)**, Source control using **Git**, **Microsoft Azure** (DevOps, SQL Database, API Keys), Visual Studio development environment, among others.`,
    video: "https://www.youtube.com/embed/tHnoCH-a7KA?feature=oembed",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/DVDCentral_Advanced.git",
      }
    ]
  },
  {
    id: 4,
    date: "2022-03",
    tier: 2,
    featured: true,
    title: "Criptografia",
    images: [Criptografia],
    categories: ["Python", "Cybersecurity"],
    summary: "A Python script app to code and decode text in 8 different cryptography methods: Caesar Cipher, Key-based Cipher, Vigenère Substitution, XOR Substitution with Key, Reversed Word, Reversed Message, Telephone Cipher, Binary Cipher",
    description: `**Criptografia** is a **Python-based** script application developed as my first project for the *Programming Workshop* course at the Costa Rica Institute of Technology.\n\nThis project enables users to **encode and decode** text using eight different cryptographic methods, offering a hands-on exploration of fundamental encryption techniques.\n## Supported Cryptography Methods:\n1. **Caesar Cipher** - Shifts each letter in the text by a fixed number of positions.\n2. **Key-Based Cipher** - Encrypts text using a user-defined key for character substitution.\n3. **Vigenère Cipher** - Uses a keyword to perform polyalphabetic substitution.\n4. **XOR Substitution with Key** - Applies a bitwise XOR operation with a key for encryption.\n5. **Reversed Word** - Reverses individual words while maintaining their original order.\n6. **Reversed Message** - Reverses the entire message for simple obfuscation.\n7. **Telephone Cipher** - Mimics the transformation of letters to numbers as seen on a telephone keypad.\n8. **Binary Cipher** - Converts text into its binary representation.\n\nThis project helped me develop foundational programming skills, including string manipulation, algorithm design, and user input handling in Python.`,
    video: "https://www.youtube.com/embed/McWwvHpWrZU?si=rT5b-0qPrZPakPbm",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/Cdguzmanr-TP1-Carlos-Samuel-",
      }
    ]
  },
  {
    id: 5,
    date: "2023-05",
    tier: 2,
    featured: false,
    title: "Space Fighters",
    images: [SpaceFighters],
    categories: ["C++", "Videogame", "DevOps"],
    summary: "A 2D space shooter game inspired by Galaga, featuring a power-up system, enhanced graphics, and an improved background. Built as a C++ class project.",
    description: "**Space Fighters** is a **2D space shooter game** inspired by *Galaga*, developed as the final project for my *C++* course at Fox Valley Technical College.\n\nOur instructor provided the core structure, and our team of four focused on implementing **extra features** to enhance gameplay.\n\n## Key Features:\n- **Power-Up System:** Defeated enemies had a probability of dropping power-ups, adding strategic depth to the game.\n- **First Implemented Power-Up:** A **red power-up** that increased the ship's attack speed.\n- **Enhanced Graphics:** I redesigned the spaceship and power-up visuals, using distinct color patterns to represent different abilities.\n- **Improved Background Design:** We refined the game's aesthetic for a more modern look.\n\nAs our **first major project** in C++, we faced technical challenges but leveraged creativity to push the game's mechanics forward. While only one power-up was fully implemented due to time constraints, we successfully established the **framework for future expansions**.",
    video: "https://www.youtube.com/embed/JNAJQLihZww?si=ETTBARcbXyD5rp-k",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/SpaceFighters",
      }
    ]
  },
  {
    id: 6,
    date: "2024-02",
    tier: 1,
    featured: false,
    title: "Grocery List",
    images: [GroceryListDemo],
    categories: ["Java", "Android", "API"],
    summary: "A mobile app built in Android Studio to manage grocery lists, featuring API authentication, item tracking, and camera integration for adding images.",
    description: "**Grocery List** is a **mobile app** developed in *Android Studio* as part of my *Mobile Development* course. The project focused on integrating **APIs** to manage data between views.\n\n## Key Features:\n1. **Login & Profile Management:** Users enter their name, which is verified against an API managed by our instructor (*Brian Foote*). If the profile exists, their grocery list is retrieved; otherwise, they are prompted to create an account.\n2. **Grocery List Management:** Displays a list of grocery items, each with a name, image, and checkbox for tracking. Users can navigate between different list views (*master list, marked items, etc.*).\n3. **Item Modification & Camera Integration:** Users can add new items, edit details, and capture images using their phone's camera, offering a hands-on experience with Android device functionalities.\n\nThis project strengthened my skills in **Android development**, **API handling**, and **camera integration**, allowing me to build a fully interactive and dynamic mobile experience.",
    video: "https://www.youtube.com/embed/XUImmFdMdQI?si=fcgH174Ce_Rr1z9R",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/Android-GroceryList",
      }
    ]
  },
  {
    id: 7,
    tier: 1,
    date: "2024-03",
    featured: false,
    title: "Gallery App",
    images: [GalleryAppDemo],
    categories: ["Java", "Android"],
    summary: "An Android app displaying image-text cards with data imported from external files, featuring animations and an interactive flipping effect.",
    description: "**Gallery App** is a **mobile application** developed in *Android Studio* as part of my *Mobile Development* course. The project focused on importing **text data from external files** to improve data management and dynamically display content.\n\n## Key Features:\n1. **Card-Based Display:** Each card presents an image and text on the front and back. I chose to showcase *touristic areas of Costa Rica*, making the app both functional and visually engaging.\n2. **Data Import from External Files:** Reads text data from `.txt` files, making the project more structured and scalable.\n3. **Custom Animations & Card Flipping:** Implemented visual enhancements beyond the class requirements, adding animations for flipping and transitioning between cards.\n\nAs one of my **first Android projects**, this app reflects my early exploration of **front-end design**, **data handling**, and **animation effects**. While my technical skills were still developing, my motivation to push beyond expectations set the foundation for my continuous learning and growth as a developer.",
    video: "https://www.youtube.com/embed/35e5nI2LJzQ?si=2Cs65NG9Vx0Yx2xD",
    links: [
      {
        type: 'github',
        url: "https://github.com/Cdguzmanr/Android-GalleryApp",
      }
    ]
  },
  {
    id: 8,
    tier: 3,
    date: "2025-05",
    featured: false,
    title: "OCEPI Contact Form",
    images: [OCEPIContact1],
    categories: [".Net", "API", "Dynamics", "jQuery", "DevOps", "C#", "Form", "MVC"],
    summary: "A dynamic Contact-Us form with integration to Microsoft Dynamics for Case creation and automatic email sender.",
    description: `During my time as a Software Engineer for the *National Criminal Justice Training Center* (NCJTC), I was requested to create a *Contact-Us* form for **The Online Child Exploitation Prevention Initiative** (OCEPI).\n\nAiming to expand the organization's reach, the contact form must open a way of direct comunication between new customers and the OCEPI committee.\n\nTherefore, I created a new "Contact Us" section at the botton of OCEPI's page. By clicking the main button, a **collapsible panel** or "accordion display" will drop and show the form.\n\n ## Main Features:
    \n- Phone number **format mapping**
    \n- **Google reCaptcha v2** verification for security
    \n- Integration with the **Microsoft Dynamcis** API to create a user case on form submission
    \n- **Email sender** integration to notify the OCEPI committee about new form submissions`,
    video: "https://www.youtube.com/embed/rFljYV70tZo?si=FJYjD818N9JRh8h4",
    links: [
      {
        type: 'live',
        url: "https://www.icactaskforce.org/OCEPI",
        label: "Visit OCEPI"
      }
    ]
  },
  {
    id: 9,
    tier: 3,
    date: "2025-06",
    featured: true,
    title: "ICAC Training Meeting Times",
    images: [ICACHome, ICACMeetingTimes],
    categories: [".Net", "API", "SQL", "jQuery", "DevOps", "C#", "MVC"],
    summary: "New feature to allow Admins to add and modify Meeting times for Training Instances in all ICAC web platforms",
    description: `During my time as a Software Engineer for the *National Criminal Justice Training Center* (NCJTC), our team was requested to design a way to manage and display meeting times for the different trainings available in the **Internet Crimes Against Children Taskforce** (ICAC) website.\n\nTo achieve this, I created a new section in the **Training Details** page of ICAC Admin's site, so that staff members can **modify the Day of week and time schedule**. All changes saved in this page would then reflect at the Training Details page of ICAC's public site.\n\n## Main Features:
    \n- On/Off **toggle** to enable Meeting Times feature and display data in public site
    \n- Dropdown to select Time Zone
    \n- **Dropdown** to select Day of Week based on Training's Start and End Date
    \n- +Add and -Remove buttons to manage several schedules as needed
    \n- Integration with FVTC's **API** to reflect instant changes from Admin site into the Public site
    \n- **Database** connection to store changes on Update`,
    video: "https://www.youtube.com/embed/qilCFrIhE6A?si=ZfTR6sLGCdLb21kF",
    links: [
      {
        type: 'live',
        url: "https://www.icactaskforce.org/search-results",
        label: "View ICAC Trainings"
      }
    ]
  },
  {
    id: 10,
    tier: 3,
    date: "2025-06",
    featured: true,
    title: "NCJTC Performance Update",
    images: [NCJTCHome, NCJTCPayments01, NCJTCPayments02],
    categories: [".Net", "API", "jQuery", "DevOps", "C#", "SQL", "MVC"],
    summary: "A major refactoring and optimization project to improve the loading speed and usability of NCJTC's payments page, reducing load times in half, and implementing new features for a smoother user experience.",
    description: `As the main software engineer at the **National Criminal Justice Training Center (NCJTC)**, I identified and resolved a critical performance issue with the organization's payments page. Previously, users had to wait up to half a minute for the page to load, often causing browsers to freeze or mark the site as *“not responding.”* This issue stemmed from synchronous JavaScript calls and inefficient controller logic that attempted to load all data (registrations, organizations, and payment requests) upfront. To address this, I **redesigned the page's backend and frontend workflows.**
    \n\n## Main Tasks: 
    \n- Refactored the **Payments controller** to handle large datasets asynchronously, loading the BillMyOrg modal and Payment History section in the background.
    \n- Implemented **loading placeholder animations** to provide a smoother user experience while data loads.
    \n- Optimized JavaScript functions and controller methods, allowing the **Payments Page to load instantly**, and cutting the **data load time by more than half**.
    \n\nThis project transformed one of NCJTC's most important user-facing features into a fast, reliable, and user-friendly payment system. It showcased my ability to work independently on a large-scale .NET application, applying skills in performance optimization, asynchronous programming, JavaScript refactoring, and full-stack debugging.`,
    video: "https://www.youtube.com/embed/iTTFHd_OHi8?si=8AVcxJEulllfFGk6",

    links: [
      {
        type: 'live',
        url: "https://ncjtc.fvtc.edu",
        label: "Visit NCJTC"
      }
    ]
  },

  {
    id: 11,
    tier: 4,
    date: "2026-01",
    featured: true,
    title: "Web Portfolio",
    images: [Portfolio1to3, PortfolioV1, PortfolioV2, PortfolioV3],
    categories: ["React", "Typescript", "Tailwind CSS", "Node.js", "Next.js", "Vite", "Vercel", "Cloudflare", "UI/UX"],
    summary: "My latest portfolio built with React & Vite. Features custom UI/UX design, animations, and IPv6 support via Cloudflare.",
    description: `# The Evolution of My Portfolio
    \nThis website is arguably the biggest project I've worked on. It represents my journey from a student learning the basics to a professional developer passionate about UI/UX. Here is the story of how it has evolved over the years.
    \n## V1.0: The Beginning (Early 2024)
    \nI started building the first version of my portfolio website during my final semester at **Fox Valley Tech**. As graduation approached, I knew I needed a central hub to showcase my work to potential employers.
    \nAfter some research, I chose a modern tech stack: **React, Next.js, Typescript** and **Tailwind CSS**.
    \nThere was just one small problem: **I didn't know how to use any of them**. They weren't part of my school curriculum, but I didn't let that stop me. I dove into documentation, watched hours of YouTube tutorials, and dug into Stack Overflow to fix every tricky error.
    \n- **The Result:** A simple site deployed via Vercel.
    \n- **The Win:** It wasn't perfect, but I was incredibly proud of it. It became a handy tool during job fairs, allowing me to easily walk recruiters through my resume and projects on the fly.
    \n## V2.0: The Upgrade (Late 2024)
    \nAfter landing a developer job and improving my skills, I felt ready to tackle "Version 2.0." The original site worked, but I had missed out on features I really wanted, like project carousels and dynamic pages, because I simply didn't have the *know-how* at the time.
    \nFor this version, I started from scratch with a brand new GitHub repo. I focused on **React best practices**, better file management, and coding principles. I also integrated more complex libraries:
    \n- **React-slick** for carousel components.
    \n- **Framer-motion** for page animations.
    \n- **Dynamic Routing** to create dedicated "Project Description" pages with personalized slugs.
    \n- **Search & Filter** functionality to sort projects by category.
    \nThis version was a massive leap forward. I started seeing organic traffic via Vercel analytics and received great feedback.
    \n## V3.0: The Professional Polish & Networking Challenge (Late 2025)
    \nBy late 2025, after nearly a year of working as a Full Stack Software Engineer, my technical skills had grown exponentially. I knew I could do better, so I started development on Portfolio 3.0.
    \nWhile I wanted to improve the design, the *real* push for a rewrite came from a specific technical hurdle. When I transferred to **UW-Green Bay** for my Computer Science degree, I discovered my V2 portfolio **didn't work on the school's WiFi**.
    \nAfter hours of research, headaches, and emails with the IT department, I learned a hard lesson in networking: secure networks (like those in schools and government) often enforce strict IP security requiring **IPv6 (AAAA)** certificates. My hosting provider at the time (Vercel) only supported IPv4 for my tier.
    \n### The Solution: New Host, New Stack
    \nI had to pivot. I found that **Cloudflare Pages** offered excellent hosting for static sites with full IPv6 support. Since I was starting a new repo to solve the hosting issue, I decided to experiment with my tech stack as well.
    \nI switched from Next.js (a full framework) to **Vite** (a modern build tool) to experience the "other side" of the React ecosystem. I applied my new design skills, creating wireframes in Figma and choosing a professional color palette, and got to work. 
    \n### The sprint
    \nI was so focused in the project that I barely felt time passing. I spent long nights coding, fueled by excitement rather than caffeine (I dont drink coffee). In under two weeks, I had a brand new, optimized, and fully accessible site up and running.
    \nThis project didn't just give me a website; it validated that I picked the right field. I genuinely love this work.
    \n## See the Growth Yourself
    \nI am incredibly proud of my progress, which is perfectly reflected in these different versions. I've kept the old versions live so you can explore them and see the growth with your own eyes. Find the links below.
    `,
    video: "",
    links: [
      {
        type: 'live',
        url: "https://carlosguzman1.vercel.app",
        label: "Visit Portfolio v1"
      },
      {
        type: 'live',
        url: "https://carlosguzmanr.vercel.app",
        label: "Visit Portfolio v2"
      },
      {
        type: 'live',
        url: "https://carlosguzmanr.com",
        label: "Visit Portfolio v3"
      }
    ]
  },
  {
    id: 12,
    tier: 4,
    date: "2026-03",
    featured: true,
    title: "Campus Coin",
    images: [CampusCoin1, CampusCoin2, CampusCoin3, CampusCoin4, CampusCoin5],
    categories: ["Hackathon", "React", "FastAPI", "Gemini API", "Modal", "Python", "Tailwind CSS", "Vite", "UI/UX", "Typescript", "Node.js"],
    summary: "A predictive financial engine that uses AI to project a 180-day financial runway and recommend actionable insights for college students.",
    description: `During my first hackathon at **Hack Illinois**, my team and I built a predictive financial engine in just 36 hours. Recognizing that traditional finance apps don't work for the variable incomes of college students, we designed CampusCoin to forecast financial shortfalls caused by academic stress.\n\nTo achieve this, we built a serverless application where students can upload their course syllabi. Our 'invisible' AI backend then calculates expected drops in campus job working hours during busy weeks (like midterms) and automatically updates their **180-Day Financial Runway** without requiring a clunky chat interface.\n\n## Main Features:\n- **Predictive AI Engine** that infers work-hour reductions from uploaded documents using the Gemini API.\n- Clean, single-page dashboard built with **React and Recharts** to translate complex financial data into a simple runway graph.\n- **Actionable Insights** UI cards that provide 1-click financial solutions rather than conversational advice.\n- Serverless **Python/FastAPI** backend deployed on **Modal** for fast, scalable inference and state management.\n- Integration with the Capital One Nessie **API** for real-time bank syncing simulation.`,
    video: "https://www.youtube.com/embed/kcaDnhPKhjc?si=UANKX4qFy-4fxdLs",
    links: [
      {
        type: 'live',
        url: "https://campuscoin-7a357.web.app",
        label: "View Project Website"
      },
      {
        type: 'other',
        url: "https://devpost.com/software/campuscoin",
        label: "View on Devpost"
      },
    ]
  },
  {
    id: 13,
    tier: 4,
    date: "2026-04",
    featured: true,
    title: "Tale Tailor",
    images: [TaleTailor1, TaleTailor2, TaleTailor3],
    categories: ["React", "Enter.pro", "K2 Think V2", "Gemini API", "Tailwind CSS"],
    summary: "Award-winning interactive AI storytelling platform where player decisions dynamically shape the narrative, artwork, and inventory.",
    description: `Built during **HackPrinceton 2026**, Tale Tailor is an interactive 'Choose Your Own Adventure' web application. Despite a major roadblock where the campus Wi-Fi blocked our primary dev environment—forcing our team to hike to public libraries and cafes to keep coding—we refused to quit and ultimately won the **'Best Use of Enter.Pro'** track.\n\nThe application casts the user as the main character. Rather than following a static plot, every choice dynamically alters the story, generates new UI illustrations, and updates a live inventory system.\n\n## Main Features:\n- **Dynamic AI Narrative:** Engineered prompts using the **K2 Think V2 API** to serve as our core reasoning engine, enforcing strict JSON outputs for narrative branches, choices, and inventory updates.\n- **Full-Stack Deployment:** Designed, built, and deployed entirely within the **Enter.pro** ecosystem, utilizing its native database to persist game states so players can resume sessions later.\n- **Adaptive UI:** A responsive frontend built with **React** and **Tailwind CSS** that automatically re-renders text, interactive choices, and AI-generated scene artwork.\n- **Logic Mapping:** Utilized **Google Gemini** to map out the initial game loop and backend architecture before moving to production.`,
    video: "https://www.youtube.com/embed/OBh1zhOlvQ0?si=ST-YuCKMa01I2Xyq",
    links: [
      {
        type: 'other',
        url: "https://devpost.com/software/taletailor",
        label: "View on Devpost"
      }
    ]
  }


  // {
  //   id: 12,
  //   tier: 4,
  //   date: "2026-03",
  //   featured: true,
  //   title: "Google Developer Group",
  //   images: [GDGHero],
  //   categories: ["React", "Typescript", "Tailwind CSS", "Node.js", "Vite", "Cloudflare", "UI/UX"],
  //   summary: "A custom platform for the Google Developer Group at UW-Green Bay, built with React, TypeScript, and Vite. Features advanced SVG masking, infinite scroll animations, and strict adherence to Google's Material Design guidelines.",
  //   description: `# Building the Digital Home for GDG UW-Green Bay
  //   \nIn late 2025, alongside an amazing team, we founded the official Google Developer Group (GDG) chapter at the University of Wisconsin-Green Bay. As the chapter's Secretary and lead developer, I recognized early on that we needed a centralized "master tool" for our community.
  //   \nWhile Google provides an official event platform (gdg.community.dev), we needed a personalized digital presentation card to showcase our yearly roadmap, attract students to our recurring events (like our flagship Hack GB), and proudly display our sponsors.
  //   \n## The Design Challenge: Making it "Googly"
  //   \nBecause we are an official Google community, it was imperative that the site adhered strictly to Google's brand guidelines. However, I didn't want it to look like a boring corporate template.
  //   \nI took heavy inspiration from the **Google Visitor Experience** website. I wanted our site to embody that same dynamic, welcoming, and modern energy. This meant implementing specific, non-standard UI elements using **React, TypeScript, Tailwind CSS, and Vite**.
  //   \n## Engineering the Details
  //   \nBuilding a UI that looks effortlessly clean often requires complex underlying code. Here are a few technical hurdles I tackled to bring this design to life:
  //   \n### 1. The "Telly" Shape (SVG Masking)
  //   \nGoogle's modern Material You design frequently uses a specific "bloated square" or convex shape (internally known as the "Telly"). Standard CSS border-radius couldn't achieve this look, so I had to create a custom **SVG mask**. This involved designing the shape in Figma, exporting it as an SVG, and then integrating it into the React components to mask images and sections dynamically.
  //   \n### 2. High-Performance Infinite Scrolling
  //   \nTo showcase our university and corporate sponsors, I needed a smooth, continuous stock-ticker style carousel. I utilized Embla Carousel, but faced a classic issue: the loop breaks when there isn't enough content to overflow the screen.
  //   \nTo solve this, I implemented a dynamic cloning mechanism that duplicates the sponsor logos until the total width exceeds the viewport. This way, the carousel can loop infinitely without any jank or performance issues.
  //   \n## Scalable Architecture
  //   \nBeyond the visuals, I treated this as a production-level product. I structured the data layer to separate Event Types (e.g., "Resume Workshop") from Event Instances (e.g., "February 24th at the Union").
  //   \nThis CMS-style architecture means future GDG organizers can easily add new dates for recurring events without having to duplicate descriptions or rewrite complex code.
  //   \n## The Takeaway
  //   \nThis project allowed me to perfectly merge my passion for UI/UX design with strict engineering practices. It stands as a testament to how far my skills have come, from struggling to deploy my first Vercel site, to architecting a scalable, highly-polished web application for a thriving university community.
  //   `,
  //   video: "",
  //   links: [
  //     {
  //       type: 'live',
  //       url: "https://gdg.uwgb.edu/",
  //       label: "Google Developer Group - UW Green Bay",
  //     },
  //   ], 
  // },


];
