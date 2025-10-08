"use client";

import { FocusCards } from "@/components/ui/focus-cards";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export function MeetTheTeam() {
  const cards = [
    {
      title: "Bhavesh Patil",
      src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fHBvcnRyYWl0fGVufDB8fDB8fHww",
      role: "Tech Lead ⚙️",
      desc: "Prototype development expert — turns wild ideas into working products.",
      socials: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        instagram: "https://instagram.com/",
      },
    },
    {
      title: "Nitin Singh",
      src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
      role: "AI/ML Lead 🤖",
      desc: "Leads prototype development with a focus on AI and ML integration.",
      socials: {
        github: "https://github.com/Nitin-cyperpunk",
        linkedin: "https://www.linkedin.com/in/itsnitinsingh66/",
        instagram: "https://www.instagram.com/its_nitin_singh66/",
      },
    },
    {
      title: "Ajinkya Wagh",
      src: "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHBvcnRyYWl0fGVufDB8fDB8fHww",
      role: "App/UI Lead 🎯",
      desc: "Leads frontend design in Framer and handles creative YouTube video work.",
      socials: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        instagram: "https://instagram.com/",
      },
    },
    {
      title: "Gauri Ansune",
      src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&auto=format&fit=crop&q=80",
      role: "Designer / Project Manager 🎨",
      desc: "Manages design flow, research coordination, and overall project execution.",
      socials: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        instagram: "https://instagram.com/",
      },
    },
    {
      title: "Vaibhav Upadhaya",
      src: "https://images.unsplash.com/photo-1596075780750-81249df16d19?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fHBvcnRyYWl0fGVufDB8fDB8fHww",
      role: "Hardware / IoT Engineer 🔧",
      desc: "Plans hardware solutions and supports data gathering operations.",
      socials: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        instagram: "https://instagram.com/",
      },
    },
    {
      title: "Hemangi Palake",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&auto=format&fit=crop&q=80",
      role: "Pitch / Comms Lead 🗣️",
      desc: "Handles design architectures, creative presentations, and communication strategy.",
      socials: {
        github: "https://github.com/",
        linkedin: "https://linkedin.com/",
        instagram: "https://instagram.com/",
      },
    },
  ];

  return (
    <section className="w-full flex flex-col items-center justify-center py-20 bg-gradient-to-b from-gray-50 via-white to-gray-100">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
          Meet the Team 🚀
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          The dream team that codes, designs, and builds — combining AI, design, hardware, and innovation into one vision.
        </p>
      </div>

      <div className="max-w-7xl w-full">
        <FocusCards
          cards={cards.map((card) => ({
            title: (
              <div className="flex flex-col items-center gap-2">
                <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-blue-400 drop-shadow-md">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-200">{card.role}</p>
                <p className="text-xs text-gray-300 mt-1 px-4 text-center">
                  {card.desc}
                </p>
                <div className="flex gap-4 mt-3">
                  <a
                    href={card.socials.github}
                    className="text-white/80 hover:text-white"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href={card.socials.linkedin}
                    className="text-white/80 hover:text-white"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaLinkedin size={18} />
                  </a>
                  <a
                    href={card.socials.instagram}
                    className="text-white/80 hover:text-white"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaInstagram size={18} />
                  </a>
                </div>
              </div>
            ),
            src: card.src,
          }))}
        />
      </div>
    </section>
  );
}
