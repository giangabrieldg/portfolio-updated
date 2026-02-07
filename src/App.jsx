import React from "react";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header & Navigation */}
      <header className="sticky top-0 z-100 bg-[#393E46] shadow-md">
        <nav className="flex justify-between items-center max-w-5xl mx-auto px-5 py-4">
          <h1 className="text-2xl font-bold text-[#EEEEEE]">Portfolio</h1>
          <ul className="flex gap-8">
            <li>
              <a
                href="#home"
                className="font-medium text-[#EEEEEE] hover:text-[#00ADB5] transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="font-medium text-[#EEEEEE] hover:text-[#00ADB5] transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="font-medium text-[#EEEEEE] hover:text-[#00ADB5] transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="font-medium text-[#EEEEEE] hover:text-[#00ADB5] transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section
          id="home"
          className="flex items-center justify-center min-h-96 bg-[#222831] text-white text-center py-8"
        >
          <div>
            <h1 className="text-5xl font-bold mb-4 text-[#00ADB5]">
              Hi, I'm a Developer
            </h1>
            <p className="text-2xl mb-8 opacity-90 text-[#EEEEEE]">
              Creating beautiful web experiences
            </p>
            <button className="bg-[#00ADB5] text-[#222831] px-8 py-3 font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-transform duration-300 font-bold">
              View My Work
            </button>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="max-w-5xl mx-auto px-5 py-16 text-center bg-[#393E46]"
        >
          <h2 className="text-4xl font-bold text-[#00ADB5] mb-6">About Me</h2>
          <p className="text-lg text-[#EEEEEE] max-w-2xl mx-auto">
            I'm a passionate developer with experience in React, JavaScript, and
            modern web technologies.
          </p>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="max-w-5xl mx-auto px-5 py-16 bg-[#222831]"
        >
          <h2 className="text-4xl font-bold text-[#00ADB5] mb-12 text-center">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#393E46] p-8 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-[#00ADB5]">
              <h3 className="text-2xl font-bold text-[#00ADB5] mb-4">
                Project 1
              </h3>
              <p className="text-[#EEEEEE]">Description of your project</p>
            </div>
            <div className="bg-[#393E46] p-8 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-[#00ADB5]">
              <h3 className="text-2xl font-bold text-[#00ADB5] mb-4">
                Project 2
              </h3>
              <p className="text-[#EEEEEE]">Description of your project</p>
            </div>
            <div className="bg-[#393E46] p-8 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 border border-[#00ADB5]">
              <h3 className="text-2xl font-bold text-[#00ADB5] mb-4">
                Project 3
              </h3>
              <p className="text-[#EEEEEE]">Description of your project</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="max-w-5xl mx-auto px-5 py-16 text-center bg-[#393E46]"
        >
          <h2 className="text-4xl font-bold text-[#00ADB5] mb-6">Contact</h2>
          <p className="text-lg text-[#EEEEEE] mb-8">Get in touch with me</p>
          <a
            href="mailto:your-email@example.com"
            className="inline-block bg-[#00ADB5] text-[#222831] px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all font-bold"
          >
            Send Email
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#222831] text-[#EEEEEE] text-center py-8 mt-16 border-t border-[#00ADB5]">
        <p>&copy; 2026 Your Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
