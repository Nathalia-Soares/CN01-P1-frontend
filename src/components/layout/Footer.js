import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Eni EssiC</h3>
            <p className="text-gray-300 mb-4">
              Sistema completo de locação de automóveis com a melhor qualidade e preços competitivos.
            </p>
            <p className="text-gray-400 text-sm">
              Desenvolvido para Computação em Nuvem I - FATEC Cotia
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="/vehicles" className="hover:text-white transition-colors">
                  Veículos Disponíveis
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Email: contato@carrental.com.br</li>
              <li>Telefone: (11) 9999-9999</li>
              <li>WhatsApp: (11) 9999-9999</li>
              <li>Endereço: Cotia - SP</li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} EniEssi. Todos os direitos reservados.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Prova desenvolvida por Nathalia Soares - DSM5 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;