import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { ArrowLeft, Car, Fuel, Settings, MapPin, Calendar, Star } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const { data: vehicle, isLoading, error } = useQuery(
    ['vehicle', id],
    async () => {
      const response = await api.get(`/vehicles/${id}`);
      return response.data;
    }
  );

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const handleBooking = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/rental/book/${id}` } });
      return;
    }
    navigate(`/rental/book/${id}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Veículo não encontrado</h2>
          <Link to="/vehicles" className="btn-primary">
            Voltar para Lista
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/vehicles"
            className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para lista de veículos
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vehicle Image */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="aspect-w-16 aspect-h-12">
              <div className="bg-gray-200 rounded-lg flex items-center justify-center h-96">
                <Car className="h-32 w-32 text-gray-400" />
              </div>
            </div>
            
            {/* Image Gallery Placeholder */}
            <div className="grid grid-cols-4 gap-2 mt-4">
              {[1, 2, 3, 4].map((index) => (
                <div key={index} className="aspect-w-4 aspect-h-3">
                  <div className="bg-gray-200 rounded-md flex items-center justify-center h-20">
                    <Car className="h-8 w-8 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="space-y-6">
            {/* Main Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    {vehicle.brand} {vehicle.model}
                  </h1>
                  <p className="text-lg text-gray-600">{vehicle.year}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  vehicle.available 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {vehicle.available ? 'Disponível' : 'Indisponível'}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <Fuel className="h-5 w-5" />
                  <span>{vehicle.fuel_type}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Settings className="h-5 w-5" />
                  <span>{vehicle.transmission}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-5 w-5" />
                  <span>Placa: {vehicle.plate}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <span className="w-5 h-5 rounded-full border-2" style={{ backgroundColor: vehicle.color?.toLowerCase() }}></span>
                  <span>{vehicle.color}</span>
                </div>
              </div>

              {vehicle.description && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Descrição</h3>
                  <p className="text-gray-600">{vehicle.description}</p>
                </div>
              )}

              {/* Rating Placeholder */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <span className="text-gray-600">(4.8 - 127 avaliações)</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Preços</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Diária</span>
                  <span className="text-2xl font-bold text-primary-600">
                    {formatPrice(vehicle.daily_rate)}
                  </span>
                </div>
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>Semanal (7 dias)</span>
                    <span>{formatPrice(vehicle.daily_rate * 7 * 0.9)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>Mensal (30 dias)</span>
                    <span>{formatPrice(vehicle.daily_rate * 30 * 0.8)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {vehicle.available ? (
                  <button
                    onClick={handleBooking}
                    className="btn-primary w-full"
                  >
                    <Calendar className="h-4 w-4 inline-block mr-2" />
                    Reservar Agora
                  </button>
                ) : (
                  <button disabled className="btn-secondary w-full opacity-50 cursor-not-allowed">
                    Veículo Indisponível
                  </button>
                )}
                
                <Link
                  to="/vehicles"
                  className="btn-secondary w-full text-center"
                >
                  Ver Outros Veículos
                </Link>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Características</h3>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Ar Condicionado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Direção Hidráulica</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Vidros Elétricos</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Trava Elétrica</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Airbag Duplo</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>ABS</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Informações Importantes</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Documentos Necessários</h4>
              <ul className="space-y-1">
                <li>• CNH válida (categoria B ou superior)</li>
                <li>• RG ou CPF</li>
                <li>• Comprovante de residência</li>
                <li>• Cartão de crédito para caução</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Política de Combustível</h4>
              <ul className="space-y-1">
                <li>• Veículo entregue com tanque cheio</li>
                <li>• Devolução com tanque cheio</li>
                <li>• Combustível por conta do locatário</li>
                <li>• Multa por devolução sem combustível</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleDetails;