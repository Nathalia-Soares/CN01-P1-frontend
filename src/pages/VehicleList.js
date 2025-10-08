import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { Search, Filter, Car, Fuel, Settings, Calendar, MapPin } from 'lucide-react';
import api from '../utils/api';

const VehicleList = () => {
  const [filters, setFilters] = useState({
    brand: '',
    model: '',
    year: '',
    minPrice: '',
    maxPrice: '',
    available: true,
    page: 1,
    limit: 12
  });

  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading, error, refetch } = useQuery(
    ['vehicles', filters],
    async () => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== '' && value !== null && value !== undefined) {
          params.append(key, value);
        }
      });
      const response = await api.get(`/vehicles?${params}`);
      return response.data;
    },
    {
      keepPreviousData: true,
    }
  );

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1 // Reset to first page when filtering
    }));
  };

  const clearFilters = () => {
    setFilters({
      brand: '',
      model: '',
      year: '',
      minPrice: '',
      maxPrice: '',
      available: true,
      page: 1,
      limit: 12
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Erro ao carregar veículos</h2>
          <button
            onClick={() => refetch()}
            className="btn-primary"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Veículos Disponíveis
          </h1>
          <p className="text-gray-600">
            Encontre o veículo perfeito para sua viagem
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por marca ou modelo..."
                  className="input-field pl-10"
                  value={filters.model}
                  onChange={(e) => handleFilterChange('model', e.target.value)}
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filtros
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Marca
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Toyota"
                    className="input-field"
                    value={filters.brand}
                    onChange={(e) => handleFilterChange('brand', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ano
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 2020"
                    className="input-field"
                    value={filters.year}
                    onChange={(e) => handleFilterChange('year', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preço Mínimo (R$/dia)
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 50"
                    className="input-field"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preço Máximo (R$/dia)
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 200"
                    className="input-field"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={clearFilters}
                  className="btn-secondary"
                >
                  Limpar Filtros
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-gray-600">
            {data?.vehicles?.length || 0} veículos encontrados
          </p>
          {data?.pagination && (
            <p className="text-sm text-gray-500">
              Página {data.pagination.page} de {data.pagination.pages}
            </p>
          )}
        </div>

        {/* Vehicle Grid */}
        {data?.vehicles?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.vehicles.map((vehicle) => (
              <div key={vehicle.id} className="card-hover">
                <div className="aspect-w-16 aspect-h-9 mb-4">
                  <div className="bg-gray-200 rounded-lg flex items-center justify-center">
                    <Car className="h-16 w-16 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {vehicle.brand} {vehicle.model}
                  </h3>
                  
                  <p className="text-sm text-gray-600">
                    {vehicle.year} • {vehicle.color}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Fuel className="h-4 w-4" />
                    <span>{vehicle.fuel_type}</span>
                    <Settings className="h-4 w-4 ml-2" />
                    <span>{vehicle.transmission}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin className="h-4 w-4" />
                    <span>Placa: {vehicle.plate}</span>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <p className="text-2xl font-bold text-primary-600">
                          {formatPrice(vehicle.daily_rate)}
                        </p>
                        <p className="text-sm text-gray-500">por dia</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        vehicle.available 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {vehicle.available ? 'Disponível' : 'Indisponível'}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Link
                        to={`/vehicles/${vehicle.id}`}
                        className="btn-secondary w-full text-center"
                      >
                        Ver Detalhes
                      </Link>
                      {vehicle.available && (
                        <Link
                          to={`/rental/book/${vehicle.id}`}
                          className="btn-primary w-full text-center"
                        >
                          <Calendar className="h-4 w-4 inline-block mr-2" />
                          Reservar
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum veículo encontrado
            </h3>
            <p className="text-gray-500 mb-4">
              Tente ajustar os filtros para encontrar veículos disponíveis
            </p>
            <button
              onClick={clearFilters}
              className="btn-primary"
            >
              Limpar Filtros
            </button>
          </div>
        )}

        {/* Pagination */}
        {data?.pagination && data.pagination.pages > 1 && (
          <div className="mt-8 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => handleFilterChange('page', Math.max(1, filters.page - 1))}
                disabled={filters.page === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              
              {Array.from({ length: data.pagination.pages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handleFilterChange('page', page)}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    page === filters.page
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => handleFilterChange('page', Math.min(data.pagination.pages, filters.page + 1))}
                disabled={filters.page === data.pagination.pages}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próximo
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleList;