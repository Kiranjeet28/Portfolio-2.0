export const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Resume']
  .map(name => ({
    id: name,
    name,
    href: name === 'Resume' ? '/assets/Resume.pdf' : name === 'Experience' ? '#work' : '#' + name.toLowerCase(),
  }));
 // Technology icon paths for use in project
  export const techIcons = {
    mongodb: 'assets/icons/mongodb.png',
    postgresql: 'assets/icons/postgresql.png',
    python: 'assets/icons/python.png',
    scikitlearn: 'assets/icons/scikit-learn.png',
    nextjs: 'assets/icons/nextjs.png',
    docker: 'assets/icons/docker.png',
    reactthreefiber: 'assets/icons/react-three-fiber.png',
    react: 'assets/icons/react.png',
    tailwind: 'assets/icons/tailwind.png',
  };

export const clientReviews = [
  {
    id: 1,
    name: 'Emily Johnson',
    position: 'Marketing Director at GreenLeaf',
    img: 'assets/review1.png',
    review:
      'Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.',
  },
  {
    id: 2,
    name: 'Mark Rogers',
    position: 'Founder of TechGear Shop',
    img: 'assets/review2.png',
    review:
      'Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional! Fantastic work.',
  },
  {
    id: 3,
    name: 'John Dohsas',
    position: 'Project Manager at UrbanTech ',
    img: 'assets/review3.png',
    review:
      'I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.',
  },
  {
    id: 4,
    name: 'Ether Smith',
    position: 'CEO of BrightStar Enterprises',
    img: 'assets/review4.png',
    review:
      'Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend backend dev are top-notch.',
  },
];

export const myProjects = [
  {
    title: 'GNDEC Placement Portal',
    desc: 'I maintain the placement website for 6,000+ students. Students can check eligibility, register for drives and follow results as coordinators publish updates.',
    href: 'https://www.tnpgndec.com/',
    repo: 'Tnp-v2',
    image: '/assets/project0.jpg',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'InfoCascade',
    desc: 'A campus notice board that brings exam dates, fee notices, results and events into one searchable feed for GNDEC students.',
    href: 'https://infocascadebuild.vercel.app/',
    repo: 'InfoCascade',
    image: '/assets/project1.jpg',
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB'],
  },
  {
    title: 'TyperHouse',
    desc: 'Players join a shared room and compare typing speeds in real time. The second version adds feedback on mistakes to help players target their practice.',
    href: 'https://typerhouse.vercel.app/',
    repo: 'Typer-house28',
    image: '/assets/project2.jpg',
    tags: ['Next.js', 'Socket.IO', 'Python', 'Docker'],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Padmas Technologies',
    pos: 'Business Development Executive Intern',
    duration: 'March 2026 - July 2026',
    points: ["Reviewed client requirements with technical teams.","Helped estimate project scope and pricing for software proposals."],
    icon: 'https://padmastechnologies.com/_next/image?url=%2Fassets%2Fimages%2FPadmas-tm-logo-blue.png&w=3840&q=75',
    animation: 'victory',
  },
   {
    id: 2,
    name: 'Training and Placement Cell, GNDEC, Ludhiana',
    pos: 'Software Engineer',
    duration: 'Nov 2025 - Present',
    points: ["Maintain the placement portal used by 6,000+ students.","Work with the team on employer interactions, student registrations and placement data."],
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9J13lb7mhmCzcO02FMQElQnvgvAsHkDYpTg&s',
    animation: 'victory',
  },
  {
    id: 3,
    name: 'Mohey Innovations',
    pos: 'Software Engineer',
    duration: 'Nov 2024 - Aug 2025',
    points: ["Developed frontend features and backend services.","Handled application deployment."],
    icon: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS6XQky7hNYwbp8bQ30RLNzc3riPqosYKKRw&s',
    animation: 'victory',
  },
  {
    id: 4,
    name: 'RD group of Industries',
    pos: 'Software Engineer',
    duration: 'Jul 2024 - Sep 2024',
    points: ["Worked with teammates to deliver frontend and backend features under tight deadlines."],
    icon: 'https://media.licdn.com/dms/image/v2/C560BAQHQ-yCD-LnPhw/company-logo_200_200/company-logo_200_200/0/1630669708377?e=2147483647&v=beta&t=cB4g93R3CQSsKiMCogwDl33QsL0Mp6fhxLZUd9x6b3U',
    animation: 'clapping',
  },
  {
    id: 5,
    name: 'Voltsec.io',
    pos: 'Junior Software Engineer',
    duration: 'Apr 2024 - Jul 2024',
    points: ["Tracked project tasks and kept team documentation in one place."],
    icon: 'https://avatars.githubusercontent.com/u/105448433?s=280&v=4',
    animation: 'salute',
  },
];

 