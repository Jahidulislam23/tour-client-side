import React from 'react';
import UseAuth from '../../../Hooks/UseAuth';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Loading from '../../../Components/Loading/Loading';

const PaymentHistory = () => {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const { isPending, data: payments = [] } = useQuery({
    queryKey: ['payment', user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/payments?email=${user.email}`);
      return res.data;
    },
  });

  if (isPending) {
    return <Loading />;
  }

  if (payments.length === 0) {
    return (
      <div className="text-center mt-10">
        <p className="text-lg font-semibold text-gray-500">
          No payment history found.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Payment History</h2>

      <div className="bg-white shadow-md rounded-xl overflow-hidden">
        <table className="table w-full text-sm md:text-base">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">No</th>
              <th className="py-3 px-4 text-left">Transaction ID</th>
              <th className="py-3 px-4 text-left">Amount</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr
                key={payment._id}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{payment.transactionId}</td>
                <td className="py-3 px-4">${payment.price}</td>
                <td className="py-3 px-4">{payment.email}</td>
                <td className="py-3 px-4">
                  {new Date(payment.paid_At).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
