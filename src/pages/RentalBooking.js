import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from 'react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Calendar, Car, CreditCard, ArrowLeft, Clock, MapPin } from 'lucide-react';
import { format, addDays, differenceInDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';

const RentalBooking = () => {
  const { vehicleId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      start_date: format(new Date(), 'yyyy-MM-dd'),
      end_date: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    }
  });

  const startDate = watch('start_date');
  const endDate = watch('end_date');

  // Fetch vehicle details
  const { data: vehicle, isLoading: vehicleLoading } = useQuery(
    ['vehicle', vehicleId],
    async () => {
      const response = await api.get(`/vehicles/${vehicleId}`);
      return response.data;
    }
  );

  // Calculate rental details
  const calculateRental = () => {
    if (!startDate || !endDate || !vehicle) return null;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = differenceInDays(end, start);

    if (days <= 0) return null;

    const dailyRate = vehicle.daily_rate;
    const subtotal = days * dailyRate;
    const discount = days >= 7 ? subtotal * 0.1 : days >= 30 ? subtotal * 0.2 : 0;
    const total = subtotal - discount;

    return {
      days,
      dailyRate,
      subtotal,
      discount,
      total,
    };
  };

  const rentalDetails = calculateRental();

  // Create rental mutation
  const createRentalMutation = useMutation(
    async (data) => {
      const response = await api.post('/rentals', data);
      return response.data;
    },
    {
      onSuccess: () => {
        toast.success('Reserva realizada com sucesso!');
        navigate('/my-rentals');
      },
      onError: (error) => {
        toast.error(error.response?.data?.error || 'Erro ao realizar reserva');
      },
    }
  );

  const onSubmit = async (data) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/rental/book/${vehicleId}` } });
      return;
    }

    if (!rentalDetails) {
      toast.error('Datas inválidas para reserva');
      return;
    }

    setIsLoading(true);
    try {
      await createRentalMutation.mutateAsync({
        vehicle_id: parseInt(vehicleId),
        start_date: data.start_date,
        end_date: data.end_date,
      });
    } finally {
      setIsLoading(false);
    }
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Login Necessário</h2>
          <p className="text-gray-600 mb-6">
            Você precisa fazer login para realizar uma reserva.
          </p>
          <button
            onClick={() => navigate('/login', { state: { from: `/rental/book/${vehicleId}` } })}
            className="btn-primary"
          >
            Fazer Login
          </button>
        </div>
      </div>
    );
  }

  if (vehicleLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Veículo não encontrado</h2>
          <button onClick={() => navigate('/vehicles')} className="btn-primary">
            Voltar para Lista
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={() => navigate(`/vehicles/${vehicleId}`)}
            className="flex items-center text-primary-600 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar para detalhes do veículo
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vehicle Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Veículo Selecionado</h2>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                <Car className="h-10 w-10 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {vehicle.brand} {vehicle.model}
                </h3>
                <p className="text-gray-600">{vehicle.year} • {vehicle.color}</p>
                <p className="text-primary-600 font-semibold">
                  {formatPrice(vehicle.daily_rate)}/dia
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Placa: {vehicle.plate}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Combustível: {vehicle.fuel_type}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>Transmissão: {vehicle.transmission}</span>
              </div>
            </div>

            {vehicle.description && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">{vehicle.description}</p>
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Fazer Reserva</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Retirada
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      {...register('start_date', {
                        required: 'Data de retirada é obrigatória',
                        validate: (value) => {
                          const today = new Date();
                          const selected = new Date(value);
                          return selected >= today || 'Data deve ser hoje ou futura';
                        }
                      })}
                      type="date"
                      className="input-field pl-10"
                      min={format(new Date(), 'yyyy-MM-dd')}
                    />
                  </div>
                  {errors.start_date && (
                    <p className="mt-1 text-sm text-red-600">{errors.start_date.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Data de Devolução
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      {...register('end_date', {
                        required: 'Data de devolução é obrigatória',
                        validate: (value) => {
                          const start = new Date(startDate);
                          const end = new Date(value);
                          return end > start || 'Data deve ser após a retirada';
                        }
                      })}
                      type="date"
                      className="input-field pl-10"
                      min={startDate}
                    />
                  </div>
                  {errors.end_date && (
                    <p className="mt-1 text-sm text-red-600">{errors.end_date.message}</p>
                  )}
                </div>
              </div>

              {/* Rental Summary */}
              {rentalDetails && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Resumo da Locação</h3>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Período:</span>
                      <span>
                        {formatDate(startDate)} até {formatDate(endDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duração:</span>
                      <span>{rentalDetails.days} dia(s)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Diária:</span>
                      <span>{formatPrice(rentalDetails.dailyRate)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>{formatPrice(rentalDetails.subtotal)}</span>
                    </div>
                    {rentalDetails.discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>
                          Desconto ({rentalDetails.days >= 30 ? '20%' : '10%'}):
                        </span>
                        <span>-{formatPrice(rentalDetails.discount)}</span>
                      </div>
                    )}
                    <hr className="my-2" />
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-primary-600">
                        {formatPrice(rentalDetails.total)}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Terms */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <p className="font-medium mb-1">Importante:</p>
                    <ul className="space-y-1">
                      <li>• Apresentar CNH válida no momento da retirada</li>
                      <li>• Veículo deve ser devolvido com tanque cheio</li>
                      <li>• Cancelamento gratuito até 24h antes</li>
                      <li>• Caução via cartão de crédito</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !rentalDetails || createRentalMutation.isLoading}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                {isLoading || createRentalMutation.isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5" />
                    <span>Confirmar Reserva</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentalBooking;