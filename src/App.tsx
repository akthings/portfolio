import { motion, easeOut } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: easeOut,
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: easeOut,
    },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: easeOut,
    },
  },
};

export default function Portfolio() {
const projects = [
  { title: "AI Image and Object Analysis", description: "AI-powered image and object analysis platform capable of detecting, analyzing, and interpreting visual data using computer vision APIs and cloud integration.", stack: [ "React", "Computer Vision", "AI", "Cloud", "API Integration", ], github: "https://github.com/akthings/AI-image-and-object-analysis", 
    
    live: "https://ai-image-and-object-analysis-cxbwpjzkh-akthings-projects.vercel.app/", },

  {
    title: "GPS Navigation System",
    description:
      "Real-time GPS navigation and tracking system focused on route guidance, location monitoring, and navigation-based functionalities.",
    stack: [
      "GPS",
      "Navigation",
      "JavaScript",
      "Maps API",
      "Tracking",
    ],
    github: "https://github.com/akthings/GPS-Navigation-System",
  },

  {
    title: "Personalised News App",
    description:
      "AI-powered personalized news aggregation platform delivering tailored news feeds, smart categorization, and dynamic content experiences.",
    stack: [
      "React",
      "GraphQL",
      "AI",
      "News API",
      "PostgreSQL",
    ],
    github: "https://github.com/akthings/personalised-news-app",
  },

  {
    title: "AI Video Summarizer",
    description:
      "Intelligent AI-based video summarization system that extracts important insights and generates concise summaries from long-form videos.",
    stack: [
      "AI",
      "Video Processing",
      "NLP",
      "Python",
      "Summarization",
    ],
    github: "https://github.com/akthings/AI-Video-Summarizer",
  },
  {
    title: "AI Image & Object Analysis",
    description:
      "Live image analysis app with real-time object detection, OCR, and scene insights for polished visual intelligence experiences.",
    stack: [
      "React",
      "Computer Vision",
      "WebRTC",
      "API Integration",
      "UX Design",
    ],
    github: "https://github.com/akthings/ai-image-and-object-analysis",
    live: "https://ai-image-and-object-analysis.vercel.app/",
  },
];



  const skills = [
    "React",
    "JavaScript",
    "Go",
    "Cloud Computing",
    "GraphQL",
    "AWS",
    "PostgreSQL",
    "AI Integration",
    "IoT",
    "C Programming",
    "Scala",
    "Docker",
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.18),transparent_35%)]" />

      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-semibold tracking-wide">Abhinav K</h1>
          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#about" className="hover:text-white transition-all duration-300">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-all duration-300">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition-all duration-300">
              Skills
            </a>
            <a href="#contact" className="hover:text-white transition-all duration-300">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="relative flex flex-col justify-center items-center text-center min-h-screen px-6">
        <div className="absolute w-96 h-96 bg-violet-500/20 blur-[120px] rounded-full animate-pulse" />

        <div className="relative z-10 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-sm text-violet-300 mb-6 animate-fadeIn">
            Portfolio 2026
          </p>

          <h1 className="text-5xl md:text-8xl font-black leading-tight bg-linear-to-r from-white via-violet-200 to-cyan-300 text-transparent bg-clip-text animate-fadeInUp">
            Creative
            <br />
            Developer
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed animate-fadeInUp delay-200">
            Computer Science Engineering student passionate about AI,
            cloud technologies, full-stack development, and building
            impactful digital experiences.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fadeInUp delay-300">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              Explore Projects
            </a>

            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-white/20 backdrop-blur-lg hover:bg-white/10 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 animate-bounce text-gray-400 text-sm tracking-widest">
          SCROLL
        </div>
      </section>

      <motion.section
        id="about"
        className="relative max-w-6xl mx-auto px-6 py-28"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-violet-300 uppercase tracking-[0.3em] text-sm mb-4">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Building futuristic experiences with clean code.
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              I'm Abhinav, a Computer Science Engineering student from
              Kerala who enjoys creating scalable web applications,
              experimenting with AI systems, and designing immersive user
              experiences. I love blending technology with creativity to
              develop products that feel modern and intuitive.
            </p>
          </motion.div>

          <motion.div
            className="relative group"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-linear-to-r from-violet-500 to-cyan-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-all duration-700" />

            <div className="relative backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-8 hover:-translate-y-2 transition-all duration-500 shadow-2xl">
              <div className="space-y-6">
                <div>
                  <p className="text-gray-400 text-sm">Education</p>
                  <h3 className="text-xl font-semibold mt-1">
                    B.Tech in Computer Science Engineering
                  </h3>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Interests</p>
                  <h3 className="text-xl font-semibold mt-1">
                    AI • Cloud • Full Stack • IoT
                  </h3>
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Currently Learning</p>
                  <h3 className="text-xl font-semibold mt-1">
                    AWS Cloud & Advanced React
                  </h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        id="preview"
        className="relative max-w-7xl mx-auto px-6 py-28"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] items-center">
          <div className="space-y-6">
            <p className="text-violet-300 uppercase tracking-[0.3em] text-sm mb-4">
              Live App Showcase
            </p>
            <h2 className="text-4xl md:text-6xl font-bold">
              AI Image & Object Analysis
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
              A premium live image-analysis experience with real-time object detection, OCR, and scene labeling.
              Highlight your app with a sleek preview block that communicates the quality and polish of the final product.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://ai-image-and-object-analysis.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-all duration-300"
              >
                Open Live Preview
              </a>
              <a
                href="https://ai-image-and-object-analysis.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
              >
                Visit App
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-4 shadow-2xl">
            <div className="h-full rounded-[32px] bg-[#06070f] border border-white/10 overflow-hidden">
              <div className="h-14 px-5 flex items-center gap-3 bg-[#090b16] border-b border-white/5">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <p className="text-xs text-gray-400 truncate">
                  ai-image-and-object-analysis.vercel.app
                </p>
              </div>
              <div className="p-6 md:p-8 space-y-6">
                <div className="rounded-[28px] bg-gradient-to-br from-violet-700/20 to-cyan-500/10 border border-white/10 p-6 min-h-[320px] flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-violet-200">
                      Premium Preview
                    </span>
                    <h3 className="text-3xl font-semibold text-white">
                      Real-time image analysis dashboard
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      Object labels, OCR insights, and scene intelligence presented in a refined UI that feels polished and professional.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-3xl bg-white/5 p-5 border border-white/10">
                      <p className="text-3xl font-semibold text-white">Real-Time</p>
                      <p className="text-sm uppercase tracking-[0.25em] text-gray-400 mt-2">
                        Video analysis
                      </p>
                    </div>
                    <div className="rounded-3xl bg-white/5 p-5 border border-white/10">
                      <p className="text-3xl font-semibold text-white">Smart</p>
                      <p className="text-sm uppercase tracking-[0.25em] text-gray-400 mt-2">
                        Object detection
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        className="relative max-w-7xl mx-auto px-6 py-28"
      >
        <div className="text-center mb-16">
          <p className="text-violet-300 uppercase tracking-[0.3em] text-sm mb-4">
            Featured Work
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Projects That Define Me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
{projects.map((project, index) => (
  <motion.div
    key={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ delay: index * 0.15 }}
    whileHover={{ y: -12, scale: 1.02 }}
    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500"
  >
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 transition-all duration-500" />

    <div className="relative z-10">
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-2xl font-semibold max-w-xs">
          {project.title}
        </h3>

        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-lg">
          ✦
        </div>
      </div>

      <p className="text-gray-300 leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-3 mb-8">
        {project.stack.map((tech, i) => (
          <span
            key={i}
            className="px-4 py-2 rounded-full text-sm border border-white/10 bg-black/20 text-gray-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-all duration-300"
        >
          View Project →
        </a>

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
          >
            Live Demo ↗
          </a>
        )}
      </div>
    </div>
  </motion.div>
))}

        </div>
      </motion.section>

      <section
        id="skills"
        className="relative max-w-6xl mx-auto px-6 py-28"
      >
        <div className="text-center mb-14">
          <p className="text-violet-300 uppercase tracking-[0.3em] text-sm mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Technologies I Work With
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8, scale: 1.08 }}
              className="px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 text-lg"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section
        id="contact"
        className="relative max-w-5xl mx-auto px-6 py-28"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-linear-to-br from-white/10 to-white/5 backdrop-blur-2xl p-10 md:p-16 text-center"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.2),transparent_40%)]" />

          <div className="relative z-10">
            <p className="text-violet-300 uppercase tracking-[0.3em] text-sm mb-4">
              Contact
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Let’s Build Something Amazing
            </h2>

            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              Open to internships, collaborations, and exciting opportunities
              in AI, cloud computing, and full-stack development.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:abhinav@example.com"
                className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-all duration-300"
              >
                Email Me
              </a>

              <a
                href="https://www.linkedin.com/in/abhinav-k-06204331a/"
                className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
              >
                LinkedIn
              </a>

              <a
                href="#"
                className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
              >
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-400 text-sm">
        © 2026 Abhinav K • Designed with creativity & clean aesthetics.
      </footer>

      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 1s ease forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 1.2s ease forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.4s;
        }

        .floating {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
