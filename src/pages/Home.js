import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Shield, Clock, Star } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-neutral-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary-500 to-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Locação de Automóveis
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-neutral-200">
              Encontre o carro perfeito para sua viagem com os melhores preços e qualidade
            </p>
            <div className="space-x-4">
              <Link
                to="/vehicles"
                className="bg-white text-secondary-600 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block shadow-lg"
              >
                Ver Veículos Disponíveis
              </Link>
              <Link
                to="/register"
                className="bg-accent-500 hover:bg-accent-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block shadow-lg"
              >
                Cadastrar-se
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-600 mb-4">
              Por que escolher nosso serviço?
            </h2>
            <p className="text-lg text-primary-600">
              Oferecemos a melhor experiência em locação de veículos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-600">Frota Diversificada</h3>
              <p className="text-primary-600">
                Ampla variedade de veículos para atender suas necessidades
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-600">Segurança Garantida</h3>
              <p className="text-primary-600">
                Todos os veículos passam por rigorosa inspeção de segurança
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-600">Atendimento 24h</h3>
              <p className="text-primary-600">
                Suporte completo a qualquer hora do dia ou da noite
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary-600">Melhor Preço</h3>
              <p className="text-primary-600">
                Preços competitivos e transparentes, sem taxas ocultas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Pronto para sua próxima viagem?
          </h2>
          <p className="text-xl mb-8 text-neutral-200">
            Reserve seu veículo agora e aproveite nossas condições especiais
          </p>
          <Link
            to="/vehicles"
            className="bg-white text-primary-600 hover:bg-neutral-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block shadow-lg"
          >
            Reservar Agora
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent-600 mb-2">500+</div>
              <div className="text-secondary-600">Veículos Disponíveis</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-600 mb-2">10k+</div>
              <div className="text-secondary-600">Clientes Satisfeitos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-600 mb-2">24/7</div>
              <div className="text-secondary-600">Suporte Online</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent-600 mb-2">99%</div>
              <div className="text-secondary-600">Taxa de Satisfação</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;