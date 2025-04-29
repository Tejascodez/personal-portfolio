import React, { useState, useEffect } from "react";
import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import { FaWhatsapp, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { FaReact, FaNodeJs, FaJava, FaJs, FaGitAlt, FaDocker } from "react-icons/fa";
import { SiNextdotjs, SiExpress, SiMongodb, SiMysql, SiTypescript, SiTailwindcss, SiBootstrap, SiPostman, SiHoppscotch } from "react-icons/si";
import { motion } from "framer-motion";
import logo from "./assets/Tlgo.png";
import Projects from "./components/Projects";
import AboutMe from "./components/AboutMe";
import ParticleBackground from "./components/ParticlesBackground";
import CodeAnimation from "./components/CodingAnimation"; // Import the new CodeAnimation component

const PortfolioLanding = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [typedText, setTypedText] = useState('');
  const introText = "Full-Stack Developer & A problem Solver";

  const socialLinks = [
    { icon: FaGithub, url: 'https://github.com/Tejascodez' },
    { icon: FaLinkedin, url: 'https://linkedin.com/in/tejastp834' },
    { icon: FaTwitter, url: 'https://twitter.com/tejastp834' },
    { icon: FaWhatsapp, url: 'https://wa.me/9021956896' }
  ];

  const handleDownload = () => {
    const resumeUrl = './public/Tejas_Patil_9021956896.pdf'; // Path to your resume file
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Tejas_Patil_Resume.pdf'; // Name for the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark');
  };

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= introText.length) {
        setTypedText(introText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark:bg-[#0a0812]' : 'bg-gray-50'}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="container mx-auto p-6"
      >
        {/* Enhanced Navbar */}
        <nav className="sticky top-0 z-50 bg-[#0a0812]/90 backdrop-blur-sm border-b border-violet-900/30">
          <div className="container mx-auto flex justify-between items-center p-6 max-w-7xl">
            <a href="/">
              <h1 className="text-2xl font-bold flex items-center">
                <img 
                  src={logo} 
                  alt="Logo" 
                  className="w-8 h-8 sm:w-10 sm:h-10 mr-2"
                />
                <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                  EJAS
                </span>
              </h1>
            </a>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex space-x-6">
                <a href="#about" className="text-violet-300 hover:text-pink-400 transition-all duration-300 font-medium">
                  About
                </a>
                <a href="#projects" className="text-violet-300 hover:text-pink-400 transition-all duration-300 font-medium">
                  Projects
                </a>
                <a href="#contact" className="text-violet-300 hover:text-pink-400 transition-all duration-300 font-medium">
                  Contact
                </a>
              </div>
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full bg-violet-900/40 hover:bg-pink-500/20 transition-all duration-300 border border-violet-800/30 hover:border-pink-400/30"
              >
                {isDarkMode ? (
                  <SunIcon className="h-6 w-6 text-pink-400" />
                ) : (
                  <MoonIcon className="h-6 w-6 text-violet-400" />
                )}
              </button>
            </div>
          </div>
        </nav>
        <ParticleBackground />

        {/* Enhanced Hero Section with Code Animation */}
        <header className="container mx-auto text-center py-20 px-6 m-0 max-w-5xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="flex-1 text-left z-10 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                <span className="block text-violet-200">Hello, I'm</span>
                <span className="bg-gradient-to-r from-pink-400 via-violet-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                  Tejas Patil
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-violet-300 font-medium">
                {typedText}
              </p>
            </motion.div>

            <motion.p 
              className="text-lg text-violet-400/80 max-w-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Crafting immersive digital experiences with cutting-edge innovation.
              Transforming complex challenges into elegant solutions.
            </motion.p>

            <motion.div 
              className="flex gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button 
                className="bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-pink-500/20"
                onClick={handleDownload}
              >
                Download CV
              </button>
              <a 
                href="mailto:tejastp834@gmail.com"
                className="border-2 border-violet-500/30 hover:border-pink-400/50 text-violet-300 hover:text-pink-300 font-semibold py-3 px-8 rounded-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm"
              >
                <button>
                  Let's Connect
                </button>
              </a>
            </motion.div>

            <motion.div 
              className="flex gap-6 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-300 hover:text-pink-400 transition-all duration-300 hover:-translate-y-1"
                >
                  <social.icon className="h-8 w-8" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Replace the placeholder image with the CodeAnimation component */}
          <motion.div 
            className="flex-1 flex justify-center items-center z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="relative w-80 h-80 overflow-hidden">
              {/* Code Animation Component */}
              <CodeAnimation />
              
              {/* Add a glow effect behind the code animation */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-violet-600/30 to-pink-500/30 rounded-lg blur-xl"></div>
            </div>
          </motion.div>
        </header>

        <AboutMe />
        <Projects />
      </motion.div>
    </div>
  );
};

export default PortfolioLanding;