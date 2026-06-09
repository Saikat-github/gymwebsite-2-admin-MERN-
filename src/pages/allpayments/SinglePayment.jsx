import React from 'react';
import { Eye, } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../utils/utilFunctions';



const SinglePayment = ({ payment }) => {
  const navigate = useNavigate();

  const handleBtnClicked = () => {
    if (payment.planType === "day-pass") {
      navigate(`/admin/day-passes/${payment._id}`);
    } else {
      navigate(`/admin/members/${payment.userAuthId}`);
    }
  };


  return (
    <div className="bg-slate-900 p-5 rounded shadow-md flex flex-col gap-2 sm:gap-6 justify-between max-w-xl">
        <div className='space-y-1 text-xs sm:text-sm'>
          <h2 className="text-xl font-bold text-orange-600 capitalize">₹{payment.amount} | {payment.planType}</h2>
          <p className="">Payment Date: {formatDate(payment.createdAt)}</p>
          <p>Status : {payment.paymentStatus === "paid" ? "Paid" : "Pending"}</p>
          <p>Order Id : {payment.orderId}</p>
          <p>Payment Id : {payment.paymentId}</p>
          <p></p>
        </div>

        <div className="flex gap-3 text-xs sm:text-sm">
          <button
            onClick={handleBtnClicked}
            className="border border-white/30 cursor-pointer px-3 py-1.5 text-gray-300 flex items-center gap-1 hover:opacity-80 transition-opacity duration-200 rounded-full"
          >
            <Eye size={16} />{payment.planType === "day-pass" ? 'View Day Pass' : 'View Member'}
          </button>
        </div>
    </div>
  );
};

export default SinglePayment;
