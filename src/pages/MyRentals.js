import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import { Calendar, Car, Clock, CreditCard, X, AlertTriangle } from 'lucide-react';
import { format, differenceInHours } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';

const MyRentals = () => {
  const [cancelingRental, setCancelingRental] = useState(null);
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: rentals, isLoading, error } = useQuery(
    ['my-rentals'],
    async () => {
      const response = await api.get(`/customers/${user.id}/rentals`);
      return response.data;
    },
    {
      enabled: !!user?.id,
    }
  );

  const cancelRentalMutation = useMutation(
    async (rentalId) => {
      const response = await api.put(`/rentals/${rentalId}/cancel`);
      return response.data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['my-rentals']);
        toast.success('Locação cancelada com sucesso!');
        setCancelingRental(null);
      },
      onError: (error) => {
        toast.error(error.response?.data?.error || 'Erro ao cancelar locação');
        setCancelingRental(null);
      },
    }
  );

  const handleCancelRental = async (rental) => {
    const startDate = new Date(rental.start_date);
    const now = new Date();
    const hoursUntilStart = differenceInHours(startDate, now);

    if (hoursUntilStart < 24) {
      toast.error('Não é possível cancelar com menos de 24 horas de antecedência');
      return;
    }

    setCancelingRental(rental.id);
    await cancelRentalMutation.mutateAsync(rental.id);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return format(new Date(dateString), 'dd/MM/yyyy', { locale: ptBR });
  };

  const formatDateTime = (dateString) => {
    return format(new Date(dateString), 'dd/MM/yyyy HH:mm', { locale: ptBR });
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      active: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };

    const labels = {
      pending: 'Pendente',
      active: 'Ativa',
      completed: 'Concluída',
      cancelled: 'Cancelada',
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const canCancelRental = (rental) => {
    if (rental.status !== 'pending') return false;
    
    const startDate = new Date(rental.start_date);
    const now = new Date();
    const hoursUntilStart = differenceInHours(startDate, now);
    
    return hoursUntilStart >= 24;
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Erro ao carregar locações</h2>
          <button
            onClick={() => window.location.reload()}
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Minhas Locações
          </h1>
          <p className="text-gray-600">
            Gerencie suas reservas de veículos
          </p>
        </div>

        {/* Rentals List */}
        {rentals && rentals.length > 0 ? (
          <div className="space-y-6">
            {rentals.map((rental) => (
              <div key={rental.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    {/* Rental Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                          <Car className="h-6 w-6 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {rental.brand} {rental.model} {rental.year}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Placa: {rental.plate}
                          </p>
                        </div>
                        <div className="ml-auto lg:ml-0">
                          {getStatusBadge(rental.status)}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Calendar className="h-4 w-4" />
                            <span>Retirada</span>
                          </div>
                          <p className="font-medium">{formatDate(rental.start_date)}</p>
                        </div>
                        
                        <div>
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Calendar className="h-4 w-4" />
                            <span>Devolução</span>
                          </div>
                          <p className="font-medium">{formatDate(rental.end_date)}</p>
                        </div>
                        
                        <div>
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <CreditCard className="h-4 w-4" />
                            <span>Valor Total</span>
                          </div>
                          <p className="font-medium text-primary-600">
                            {formatPrice(rental.total_amount)}
                          </p>
                        </div>
                        
                        <div>
                          <div className="flex items-center space-x-1 text-gray-500 mb-1">
                            <Clock className="h-4 w-4" />
                            <span>Reserva</span>
                          </div>
                          <p className="font-medium">{formatDateTime(rental.created_at)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 lg:mt-0 lg:ml-6">
                      <div className="flex space-x-2">
                        {canCancelRental(rental) && (
                          <button
                            onClick={() => handleCancelRental(rental)}
                            disabled={cancelingRental === rental.id}
                            className="btn-danger flex items-center space-x-2"
                          >
                            {cancelingRental === rental.id ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            ) : (
                              <X className="h-4 w-4" />
                            )}
                            <span>Cancelar</span>
                          </button>
                        )}

                        {rental.status === 'pending' && !canCancelRental(rental) && (
                          <div className="flex items-center space-x-1 text-amber-600 text-sm">
                            <AlertTriangle className="h-4 w-4" />
                            <span>Não pode ser cancelada</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Additional Info */}
                  {rental.status === 'active' && (
                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div className="text-sm text-blue-800">
                          <p className="font-medium">Locação Ativa</p>
                          <p>Lembre-se de devolver o veículo na data combinada.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {rental.status === 'pending' && (
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                        <div className="text-sm text-yellow-800">
                          <p className="font-medium">Aguardando Confirmação</p>
                          <p>Sua reserva será confirmada em breve. Você receberá um email com as instruções.</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhuma locação encontrada
            </h3>
            <p className="text-gray-500 mb-6">
              Você ainda não fez nenhuma reserva de veículo.
            </p>
            <button
              onClick={() => window.location.href = '/vehicles'}
              className="btn-primary"
            >
              Explorar Veículos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRentals;