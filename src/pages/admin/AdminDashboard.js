import React from 'react';
import { useQuery } from 'react-query';
import { Navigate } from 'react-router-dom';
import { Car, Users, Calendar, DollarSign, Activity } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../utils/api';

const AdminDashboard = () => {
  const { user, isAdmin } = useAuth();

  // Fetch dashboard statistics - only when user is admin
  const { data: stats, isLoading } = useQuery(
    ['admin-stats'],
    async () => {
      const [vehicles, customers, rentals] = await Promise.all([
        api.get('/vehicles'),
        api.get('/customers'),
        api.get('/rentals')
      ]);
      
      return {
        vehicles: vehicles.data,
        customers: customers.data,
        rentals: rentals.data
      };
    },
    {
      enabled: isAdmin // Only run query if user is admin
    }
  );

  // Redirect if not admin
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const calculateStats = () => {
    if (!stats) return null;

    const totalVehicles = stats.vehicles?.vehicles?.length || 0;
    const availableVehicles = stats.vehicles?.vehicles?.filter(v => v.available)?.length || 0;
    const totalCustomers = stats.customers?.length || 0;
    const totalRentals = stats.rentals?.rentals?.length || 0;
    const activeRentals = stats.rentals?.rentals?.filter(r => r.status === 'active')?.length || 0;
    const pendingRentals = stats.rentals?.rentals?.filter(r => r.status === 'pending')?.length || 0;
    
    const totalRevenue = stats.rentals?.rentals
      ?.filter(r => r.status === 'completed')
      ?.reduce((sum, rental) => sum + parseFloat(rental.total_amount), 0) || 0;

    return {
      totalVehicles,
      availableVehicles,
      totalCustomers,
      totalRentals,
      activeRentals,
      pendingRentals,
      totalRevenue
    };
  };

  const dashboardStats = calculateStats();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Painel Administrativo
          </h1>
          <p className="text-gray-600">
            Bem-vindo, {user?.name}. Gerencie seu sistema de locação de veículos.
          </p>
        </div>

        {/* Stats Grid */}
        {dashboardStats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Car className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Veículos</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalVehicles}</p>
                  <p className="text-sm text-green-600">
                    {dashboardStats.availableVehicles} disponíveis
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total de Clientes</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.totalCustomers}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Calendar className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Locações Ativas</p>
                  <p className="text-2xl font-bold text-gray-900">{dashboardStats.activeRentals}</p>
                  <p className="text-sm text-blue-600">
                    {dashboardStats.pendingRentals} pendentes
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Receita Total</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatPrice(dashboardStats.totalRevenue)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Gerenciar Veículos</h3>
            <p className="text-gray-600 mb-4">
              Adicione, edite ou remova veículos da sua frota.
            </p>
            <button className="btn-primary w-full">
              <Car className="h-4 w-4 inline-block mr-2" />
              Gerenciar Veículos
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Gerenciar Clientes</h3>
            <p className="text-gray-600 mb-4">
              Visualize e gerencie informações dos clientes.
            </p>
            <button className="btn-primary w-full">
              <Users className="h-4 w-4 inline-block mr-2" />
              Gerenciar Clientes
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Gerenciar Locações</h3>
            <p className="text-gray-600 mb-4">
              Acompanhe e gerencie todas as locações.
            </p>
            <button className="btn-primary w-full">
              <Calendar className="h-4 w-4 inline-block mr-2" />
              Gerenciar Locações
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center">
              <Activity className="h-5 w-5 text-gray-400 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Atividade Recente</h3>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {stats?.rentals?.rentals?.slice(0, 5).map((rental) => (
                <div key={rental.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Nova locação - {rental.brand} {rental.model}
                    </p>
                    <p className="text-sm text-gray-500">
                      Cliente: {rental.customer_name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary-600">
                      {formatPrice(rental.total_amount)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(rental.created_at).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
              )) || (
                <p className="text-gray-500 text-center py-4">
                  Nenhuma atividade recente
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;