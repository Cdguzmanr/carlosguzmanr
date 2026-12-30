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
    role: "Unity 3D Developer",
    timeline: "May 2024",
    organization: "Fox Valley Technical College",
    impactMetrics: [
      "Self-learned Unity 3D for capstone project",
      "Live playable WebGL build",
      "Azure-backed multiplayer API",
    ],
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
    role: "Software Engineer I",
    timeline: "May 2025",
    organization: "OCEPI / NCJTC (FVTC)",
    impactMetrics: [
      "Automated Microsoft Dynamics case creation",
      "reCAPTCHA v2 & committee email workflow",
      "Public-facing outreach form",
    ],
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
    role: "Software Engineer I",
    timeline: "June 2025",
    organization: "ICAC Task Force (FVTC)",
    impactMetrics: [
      "Instant admin-to-public API sync",
      "Multi-schedule & timezone management",
      "Deployed across ICAC web platforms",
    ],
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
    role: "Lead Software Engineer",
    timeline: "June 2025",
    organization: "NCJTC (FVTC)",
    impactMetrics: [
      "Cut data load time by more than half",
      "Fixed ~30-second page freezes",
      "Switched to async loading & skeletons",
    ],
    images: [NCJTCHome, NCJTCPayments01, NCJTCPayments02],
    categories: [".Net", "API", "jQuery", "DevOps", "C#", "SQL", "MVC"],
    summary: "Refactored NCJTC's payments page to load data asynchronously, fixing browser freezes and cutting load times by more than half.",
    description: `While working at the **National Criminal Justice Training Center** (NCJTC), I ran into a frustrating issue on the organization's payments page: it took close to 30 seconds to load, and browsers would sometimes freeze or show a *"not responding"* warning.\n\nThe cause was straightforward once I dug in. The page used synchronous JavaScript calls and controller logic that tried to fetch everything upfront (registrations, organizations, and payment requests) before showing anything to the user.\n\n## What I Changed\n- Refactored the **Payments controller** so heavier sections (like the BillMyOrg modal and Payment History) load asynchronously in the background.\n- Added **loading placeholders** so users immediately see the page and know data is still on the way.\n- Cleaned up the front-end JavaScript and controller queries so the initial page renders right away and total data load time dropped by **more than half**.\n\nIt wasn't a flashy redesign, just a focused fix on a page people actually rely on. It was also a great lesson in debugging a larger legacy .NET app and thinking about perceived performance, not just backend speed.`,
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
    role: "Designer & Full-Stack Developer",
    timeline: "2024 – 2026 (v1 → v3)",
    organization: "Personal Project",
    impactMetrics: [
      "3 major versions built from 2024 to 2026",
      "IPv6 support via Cloudflare Pages",
      "Moved from Next.js to Vite + React",
    ],
    images: [Portfolio1to3, PortfolioV1, PortfolioV2, PortfolioV3],
    categories: ["React", "Typescript", "Tailwind CSS", "Node.js", "Next.js", "Vite", "Vercel", "Cloudflare", "UI/UX"],
    summary: "Three versions of my personal site built between 2024 and 2026—currently running on React, TypeScript, Vite, and Cloudflare Pages.",
    description: `My portfolio has been a steady side project over the past couple of years. I kept the older versions online so everyone can actually see how my code, layout decisions, and design taste have changed as I learned more.\n\n## V1 (Early 2024)\nI built the first version during my last semester at **Fox Valley Technical College** because I needed one link to share at job fairs. I picked **React, Next.js, TypeScript, and Tailwind CSS**, none of which were taught in my classes at the time. Most of it came from reading docs, watching tutorials, and working through errors on Stack Overflow. It was simple and deployed on Vercel, and it did its job.\n\n## V2 (Late 2024)\nOnce I had some work experience, I started fresh in a new repo to clean up my project structure and add the features I didn't know how to build the first time around:\n- Carousels using **react-slick**\n- Page transitions with **Framer Motion**\n- Dynamic routes with slugs for individual project pages\n- Search and category filtering\n\n## V3 (Late 2025 – Present)\nThe push for a third rewrite actually came from a networking issue. After transferring to **UW-Green Bay**, I noticed my V2 site wouldn't load on campus Wi-Fi. After digging into it with IT, I learned that stricter networks often require **IPv6 (AAAA)** support, which my Vercel tier didn't provide for my custom domain.\n\nMoving to **Cloudflare Pages** solved that cleanly. Since I was already rebuilding, I used the chance to try **Vite** instead of Next.js, sketch layouts in Figma first, tighten up the typography and color palette, and simplify the codebase.\n\nYou can still visit all three versions using the links below.`,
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
    role: "Full-Stack & AI Engineer",
    timeline: "March 2026 (36 hrs)",
    organization: "HackIllinois 2026",
    impactMetrics: [
      "Built in 36 hours at HackIllinois",
      "180-day student budget forecast",
      "FastAPI + Gemini API on Modal",
    ],
    images: [CampusCoin1, CampusCoin2, CampusCoin3, CampusCoin4, CampusCoin5],
    categories: ["Hackathon", "React", "FastAPI", "Gemini API", "Modal", "Python", "Tailwind CSS", "Vite", "UI/UX", "Typescript", "Node.js"],
    summary: "A student budgeting tool built at HackIllinois that uses class syllabi to estimate busy weeks and project a 180-day cash runway.",
    description: `Campus Coin was my first hackathon project, built with a friend in 36 hours at **HackIllinois**. Most budgeting apps assume you earn the same paycheck every two weeks, which doesn't fit college students working hourly campus jobs that slow down during exams.\n\nOur idea was simple: let students upload their course syllabi, estimate when busy weeks like midterms and finals will probably cut into their work hours, and update a **180-day financial runway** chart automatically, without needing to type questions into a chatbot.\n\n## How It Works\n- **Document parsing:** Uses the **Gemini API** to pull key academic dates from uploaded syllabi and estimate temporary drops in work hours.\n- **Dashboard:** A single-page **React + Recharts** interface that turns those numbers into a readable balance forecast.\n- **Actionable suggestions:** Short UI cards that suggest practical adjustments instead of generic chat replies.\n- **Backend:** A **Python / FastAPI** service deployed on **Modal** to handle processing and API requests.\n- **Banking simulation:** Connected to the **Capital One Nessie API** to simulate syncing account transactions.\n\nLike most 36-hour hackathon builds, it's a prototype rather than a finished product, but it taught me a lot about connecting a React frontend to a Python AI backend on a tight clock. More importantly, it introduced me to the wonderful world of Hackathons!`,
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
    role: "Full-Stack & AI Engineer",
    timeline: "April 2026",
    organization: "HackPrinceton 2026",
    impactMetrics: [
      "Built in 36 hours at HackPrinceton",
      "Structured JSON story branching",
      "Saved game states & generated art",
    ],
    awards: ["Best Use of Enter.Pro — HackPrinceton 2026"],
    images: [TaleTailor1, TaleTailor2, TaleTailor3],
    categories: ["React", "Enter.pro", "K2 Think V2", "Gemini API", "Tailwind CSS"],
    summary: "An interactive 'Choose Your Own Adventure' game built in 36 hours at HackPrinceton where choices shape the story, artwork, and inventory.",
    description: `Built with a GDG teammate during **HackPrinceton 2026**, Tale Tailor is a web-based *"Choose Your Own Adventure"* game. Each choice you make drives the next scene, generates matching artwork, and updates a small inventory of items you pick up along the way.\n\nOne funny hurdle we faced during the weekend is that the campus Wi-Fi blocked the Enter.Pro dev environment we were using since their domain was new to eduroam secure network. We had to spend a chunk of the hackathon working out of public libraries and coffee shops to keep going. By the end of the 36 hours, we had a playable game and ended up winning the **Best Use of Enter.Pro** track.\n\n## How We Built It\n- **Structured story logic:** Prompted the **K2 Think V2 API** to return strict JSON containing the next scene, available choices, and inventory changes so the UI could render reliably.\n- **Hosting & persistence:** Built and deployed inside **Enter.pro**, using its built-in database to save player progress between sessions.\n- **Frontend:** A responsive **React** and **Tailwind CSS** interface that updates text, buttons, and generated scene images on each turn.\n- **Planning:** Used **Google Gemini** early on to sketch out the game loop and data structure before building.`,
    video: "https://www.youtube.com/embed/OBh1zhOlvQ0?si=ST-YuCKMa01I2Xyq",
    links: [
      {
        type: 'other',
        url: "https://devpost.com/software/taletailor",
        label: "View on Devpost"
      }
    ]
  }


  // TODO: Uncomment when ready to publish GDG-UWGB project.
  // Assign a unique `id` (do NOT collide with id: 12 Campus Coin or id: 13 Tale Tailor — use id: 14 or higher)
  // and populate optional metadata (`role`, `timeline`, `organization`, `impactMetrics`).
  // {
  //   id: 14,
  //   tier: 4,
  //   date: "2026-03",
  //   featured: true,
  //   title: "Google Developer Group",
  //   role: "Founder, Secretary & Lead Developer",
  //   timeline: "Late 2025 – Present",
  //   organization: "GDG on Campus — UW-Green Bay",
  //   images: [GDGHero],
  //   categories: ["React", "Typescript", "Tailwind CSS", "Node.js", "Vite", "Cloudflare", "UI/UX"],
  //   summary: "A custom website for the Google Developer Group chapter at UW-Green Bay, built with React, TypeScript, Vite, and Tailwind CSS.",
  //   description: `In late 2025, a few friends and I started the official **Google Developer Group (GDG)** chapter at UW-Green Bay. Google already provides a standard event page (gdg.community.dev), so this custom site was meant to be our front door—a place to share our roadmap, highlight recurring events like **HackGB**, and thank sponsors.\n\n## Design & Details\nSince it's an official Google student chapter, I tried to stay close to Google's brand guidelines while still making the site feel approachable and fun, taking a lot of inspiration from the **Google Visitor Experience** site.\n\n- **Custom SVG masking:** Google's Material You style uses a slightly rounded, convex square ("Telly") that standard \`border-radius\` can't easily reproduce, so I drew it in Figma and exported it as an SVG mask for photos and sections.\n- **Sponsor carousel:** Built a continuous scrolling strip with Embla Carousel. To avoid gaps when there aren't enough logos to fill wide screens, the component clones the logo list until it safely exceeds the viewport width.\n- **Reusable event data:** Separated event *types* (like a recurring workshop) from individual event *instances* (date and location), so future organizers can add new dates without duplicating descriptions.\n\nIt was a fun project to balance visual polish with maintainable React code for a student org that's still growing.`,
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
