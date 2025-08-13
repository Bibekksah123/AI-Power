import React from 'react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100 py-8 px-4 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Company Info */}
        <div>
          <h2 className="text-lg font-semibold mb-2">EduNova</h2>
          <p className="text-sm text-gray-400">
            EduNova is a modern learning platform offering expert-led courses in
            tech, business, and design. Learn at your pace, grow at your
            potential.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-md font-semibold mb-2">Company</h3>
          <ul className="space-y-1 text-sm text-gray-300">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-md font-semibold mb-2">Resources</h3>
          <ul className="space-y-1 text-sm text-gray-300">
            <li>
              <a href="#" className="hover:text-white">
                Courses
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-md font-semibold mb-2">Get in Touch</h3>
          <p className="text-sm text-gray-400">Email: bibekkumarsah.456@gmail.com</p>
          <p className="text-sm text-gray-400">Phone: 9813689796</p>
          
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-8">
        © 2025 EduNova. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer