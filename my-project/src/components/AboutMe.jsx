import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { FaReact, FaNodeJs, FaJava, FaJs, FaGitAlt, FaDocker, FaCode, FaChartLine } from "react-icons/fa";
import { SiNextdotjs, SiExpress, SiMongodb, SiMysql, SiTypescript, SiTailwindcss, SiBootstrap, SiPostman, SiHoppscotch, SiLeetcode, SiHackerrank, SiCodechef, SiCodeforces } from "react-icons/si";
import profile from '../assets/profile.png';


// About Me Section with Photo Gallery, DSA Platforms, and Animated Skills
const AboutMe = () => {
  const [activePhoto, setActivePhoto] = useState(0);
  const skillsControls = useAnimation();
  const dsaControls = useAnimation();
  const skillsRef = useRef(null);
  const dsaRef = useRef(null);
  const isSkillsInView = useInView(skillsRef, { once: false, amount: 0.3 });
  const isDsaInView = useInView(dsaRef, { once: false, amount: 0.3 });
  
  // Sample photos - replace with your actual photo imports
  const photos = [
    { src: profile, alt: "Working on a project" },
   
  ];
  
  // DSA platform profiles
  const dsaPlatforms = [
    { 
      name: "LeetCode", 
      icon: <SiLeetcode className="text-orange-500 text-2xl" />,
      username: "tejas_patil",
      stats: "beginner",
      url: "https://leetcode.com/tejastp834",
      color: "from-orange-400 to-yellow-500"
    },
    { 
      name: "HackerRank", 
      icon: <SiHackerrank className="text-green-500 text-2xl" />,
      username: "tejas_patil",
      stats: "5-star problem solver",
      ranking: "Gold Badge in Problem Solving",
      url: "https://hackerrank.com/tejastp834",
      color: "from-green-400 to-teal-500"
    },
  ];
  
  // Skill categories
  const [selectedCategory, setSelectedCategory] = useState("frontend");
  
  // Skill sets organized by category
  const skillCategories = {
    frontend: [
      { name: "React.js", icon: <FaReact className="text-blue-500 text-lg" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white text-lg" /> },
      { name: "JavaScript", icon: <FaJs className="text-yellow-500 text-lg" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500 text-lg" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500 text-lg" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-500 text-lg" /> },
    ],
    backend: [
      { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-lg" /> },
      { name: "Express.js", icon: <SiExpress className="text-black dark:text-white text-lg" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-green-700 text-lg" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-600 text-lg" /> },
      { name: "Java", icon: <FaJava className="text-red-600 text-lg" /> },
    ],
    tools: [
      { name: "Git & GitHub", icon: <FaGitAlt className="text-orange-600 text-lg" /> },
      { name: "Docker", icon: <FaDocker className="text-blue-400 text-lg" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500 text-lg" /> },
      { name: "Hopscotch", icon: <SiHoppscotch className="text-purple-400 text-lg" /> },
    ]
  };
  
  // Auto-advance gallery
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePhoto((prev) => (prev + 1) % photos.length);
    }, 3000);
    
    return () => clearInterval(timer);
  }, [photos.length]);
  
  // Animate skills when in view
  useEffect(() => {
    if (isSkillsInView) {
      skillsControls.start("visible");
    }
    if (isDsaInView) {
      dsaControls.start("visible");
    }
  }, [isSkillsInView, isDsaInView, skillsControls, dsaControls, selectedCategory]);
  
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-violet-900/10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-400 to-violet-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-violet-500 mx-auto"></div>
        </motion.div>
        
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Photo Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-2/5"
          >
            <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl shadow-violet-900/20 border border-violet-500/20">
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0 w-full h-full"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: activePhoto === index ? 1 : 0,
                    scale: activePhoto === index ? 1 : 1.1,
                  }}
                  transition={{ duration: 0.7 }}
                >
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${photo.src})` }}
                  />
                </motion.div>
              ))}
              
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePhoto(index)}
                    className={`w-3 h-3 rounded-full ${
                      activePhoto === index ? "bg-pink-400" : "bg-violet-300/50"
                    } transition-all duration-300`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* About Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:w-3/5"
          >
            <h3 className="text-2xl font-bold mb-4 text-violet-200">
              Full-Stack Developer with a Passion for Innovation
            </h3>
            
            <p className="text-violet-300 mb-6 leading-relaxed">
              I'm a dedicated full-stack developer with expertise in creating dynamic, responsive web applications. With a strong foundation in both frontend and backend technologies, I pride myself on delivering clean, efficient code and intuitive user experiences.
            </p>
            
            <p className="text-violet-300 mb-6 leading-relaxed">
              My journey in technology started with a curiosity about how things work, which evolved into a passion for building digital solutions that solve real-world problems. I'm constantly learning and adapting to new technologies, keeping my skills sharp and relevant.
            </p>
            
            <p className="text-violet-300 mb-6 leading-relaxed">
              When I'm not coding, you can find me exploring new hiking trails, experimenting with photography, or contributing to open-source projects. I believe in the power of technology to transform lives and am excited about the future of web development.
            </p>
          </motion.div>
        </div>
        
        {/* DSA and Skills Container */}
        <div className="mt-24 flex flex-col lg:flex-row gap-12">
          {/* DSA Platforms Section */}
          <motion.div
            ref={dsaRef}
            initial="hidden"
            animate={dsaControls}
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: 50 }
            }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:w-2/5"
          >
            <div className="bg-violet-900/10 backdrop-blur-sm rounded-2xl border border-violet-500/20 p-8 shadow-lg shadow-violet-900/10">
              <div className="flex items-center mb-6">
                <FaCode className="text-2xl text-pink-400 mr-3" />
                <h3 className="text-2xl font-bold text-violet-200">
                  Competitive Programming
                </h3>
              </div>
              
              <p className="text-violet-300 mb-8">
                I enjoy solving algorithmic challenges and participating in competitive programming contests. Here are my profiles on various coding platforms:
              </p>
              
              <div className="space-y-6">
                {dsaPlatforms.map((platform, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start p-4 rounded-xl bg-violet-900/20 border border-violet-500/20 hover:border-pink-400/30 transition-all duration-300 hover:shadow-md hover:shadow-pink-500/10"
                    >
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${platform.color} mr-4 group-hover:scale-110 transition-all duration-300`}>
                        {platform.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-violet-200 group-hover:text-pink-300 transition-colors duration-300">
                          {platform.name}
                        </h4>
                        <p className="text-violet-300 text-sm">
                          @{platform.username}
                        </p>
                        <p className="text-violet-400 mt-2">
                          {platform.stats}
                        </p>
                        <p className="text-violet-400/70 text-sm">
                          {platform.ranking}
                        </p>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <a 
                  href="#" 
                  className="inline-flex items-center text-pink-400 hover:text-pink-300 font-medium transition-colors duration-300"
                >
                  <span>View my coding achievements</span>
                  <FaChartLine className="ml-2" />
                </a>
              </div>
            </div>
          </motion.div>
          
          {/* Skills Section */}
          <motion.div
            ref={skillsRef}
            initial="hidden"
            animate={skillsControls}
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: 50 }
            }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="lg:w-3/5"
          >
            <div className="bg-violet-900/10 backdrop-blur-sm rounded-2xl border border-violet-500/20 p-8 shadow-lg shadow-violet-900/10">
              <h3 className="text-2xl font-bold mb-8 text-center text-violet-200">
                Technical Skills
              </h3>
              
              {/* Category Tabs */}
              <div className="flex justify-center mb-8">
                {Object.keys(skillCategories).map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-3 rounded-full text-lg font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-pink-500/20"
                        : "text-violet-300 hover:text-pink-400"
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
              
              {/* Skills Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {skillCategories[selectedCategory].map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex flex-col items-center justify-center p-6 bg-violet-900/20 backdrop-blur-sm rounded-xl border border-violet-500/20 hover:border-pink-400/30 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/10 group"
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-all duration-300">
                      {skill.icon}
                    </div>
                    <p className="text-violet-200 group-hover:text-pink-300 transition-colors duration-300">
                      {skill.name}
                    </p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 text-center">
                <div className="inline-block px-6 py-3 bg-gradient-to-r from-pink-500/20 to-violet-500/20 rounded-full border border-pink-500/30 text-violet-200">
                  <span className="text-pink-300 font-semibold">+2 years</span> of experience with most technologies
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;