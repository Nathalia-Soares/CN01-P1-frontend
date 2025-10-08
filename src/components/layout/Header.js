import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Car, User, LogOut, Menu, X, Settings } from 'lucide-react';

const Header = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-secondary-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
            <Car className="h-8 w-8 text-accent-500" />
            <span>Eni Essi</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/vehicles" className="hover:text-accent-300 transition-colors">
              Veículos
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/my-rentals" className="hover:text-accent-300 transition-colors">
                  Minhas Locações
                </Link>
                
                {isAdmin && (
                  <Link to="/admin" className="hover:text-accent-300 transition-colors">
                    <Settings className="h-4 w-4 inline-block mr-1" />
                    Admin
                  </Link>
                )}
                
                <div className="flex items-center space-x-4">
                  <Link 
                    to="/profile" 
                    className="flex items-center space-x-2 hover:text-accent-300 transition-colors"
                  >
                    <User className="h-4 w-4" />
                    <span>{user?.name}</span>
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 hover:text-accent-300 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sair</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="hover:text-accent-300 transition-colors">
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-accent-500 hover:bg-accent-600 px-4 py-2 rounded-lg transition-colors"
                >
                  Cadastrar
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md hover:bg-secondary-600 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-secondary-400">
            <nav className="flex flex-col space-y-4">
              <Link 
                to="/vehicles" 
                className="hover:text-accent-300 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Veículos
              </Link>
              
              {isAuthenticated ? (
                <>
                  <Link 
                    to="/my-rentals" 
                    className="hover:text-accent-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Minhas Locações
                  </Link>
                  
                  {isAdmin && (
                    <Link 
                      to="/admin" 
                      className="hover:text-accent-300 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Settings className="h-4 w-4 inline-block mr-1" />
                      Admin
                    </Link>
                  )}
                  
                  <Link 
                    to="/profile" 
                    className="flex items-center space-x-2 hover:text-accent-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="h-4 w-4" />
                    <span>{user?.name}</span>
                  </Link>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 hover:text-accent-300 transition-colors text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sair</span>
                  </button>
                </>
              ) : (
                <div className="flex flex-col space-y-4">
                  <Link 
                    to="/login" 
                    className="hover:text-accent-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-accent-500 hover:bg-accent-600 px-4 py-2 rounded-lg transition-colors text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Cadastrar
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;