
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ExternalLink, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Despre noi */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">ArkyEdu</h3>
            <p className="mb-6">
              Ajutăm copiii să treacă de la consumatori la creatori de tehnologie prin metode de învățare interactive și proiecte practice.
            </p>
            <a
              href="https://arkyedu.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-400 hover:text-white transition-colors font-medium"
            >
              Platforma principală: arkyedu.com
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </div>

          {/* Cursuri */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">Cursuri Populare</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/courses/scratch" className="text-gray-400 hover:text-white transition-colors">
                  Scratch - Laboratorul de Jocuri
                </Link>
              </li>
              <li>
                <Link to="/courses/appinventor" className="text-gray-400 hover:text-white transition-colors">
                  App Inventor - Aplicații Mobile
                </Link>
              </li>
              <li>
                <Link to="/courses/robloxlua" className="text-gray-400 hover:text-white transition-colors">
                  Roblox Lua - Dezvoltare Jocuri
                </Link>
              </li>
              <li>
                <Link to="/courses/python" className="text-gray-400 hover:text-white transition-colors">
                  Python - De la Cod la Aplicații
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-white transition-colors">
                  Vezi toate cursurile
                </Link>
              </li>
            </ul>
          </div>

          {/* Linkuri Rapide */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">Linkuri Rapide</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Acasă
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-white transition-colors">
                  Tutoriale și cursuri
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  Despre noi
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="https://arkyedu.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors inline-flex items-center">
                  ArkyEdu - platforma principală
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Mail className="h-6 w-6 mr-3 text-gray-400 flex-shrink-0" />
                <a href="mailto:contact@arkyedu.com" className="hover:text-white transition-colors">contact@arkyedu.com</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 my-10" />

        <div className="text-center">
          <p className="text-gray-500">
            © {currentYear} <a href="https://arkyedu.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">ArkyEdu</a>. Toate drepturile rezervate.
          </p>
          <p className="text-gray-500 mt-2 inline-flex items-center">
            Powered by Gigi
            <Heart className="h-4 w-4 ml-1 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
