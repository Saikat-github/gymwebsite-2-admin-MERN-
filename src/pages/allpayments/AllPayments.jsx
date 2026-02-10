import { useState, useContext } from "react";
import { toast } from 'react-toastify'
import { AuthContext } from "../../context/AuthContext";
import { getStartEndDate } from "../../utils/utilFunctions";
import { useEffect } from "react";
import SinglePayment from "./SinglePayment";
import SearchPayment from "./SearchPayment";
import { PaymentSkeleton } from "../../components";




export default function AllPayments() {
  const [loader, setLoader] = useState(false);
  const [cursor, setCursor] = useState(null);
  const [hasNextPage, setHasNextPage] = useState(false);

  const { dateFilter, setDateFilter, payments, setPayments, axiosInstance} = useContext(AuthContext);

  const getAllPayments = async (resetPagination = false) => {
    try {
      setLoader(true);
      const { startDate, endDate } = getStartEndDate(dateFilter);

      // Use null cursor if resetting pagination
      const currentCursor = resetPagination ? null : cursor;
      const res = await axiosInstance.get('/api/admin/all-payments', {
        params: {
          startDate,
          endDate,
          cursor: currentCursor
        }
      })
      if (res.data.success) {
        // Replace data if resetting, append if loading more
        setPayments(prev =>
          resetPagination || !currentCursor
            ? res.data.payments
            : [...prev, ...res.data.payments]
        );
        setCursor(res.data.nextCursor);
        setHasNextPage(res.data.hasNextPage);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoader(false);
    }
  }


  // Reset pagination when search or dateFilter changes
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      getAllPayments(true); // Pass true to indicate pagination reset
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [dateFilter]);



  return (
    <div className="px-2 sm:px-6 py-4 space-y-2">
      <h1 className="text-3xl font-bold text-center mb-8">All Day Payments</h1>

      {/* Search */}
      <SearchPayment
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
      />

      <hr className="text-slate-400 mb-4" />

      {/* payments List */}
      <div className="flex flex-col items-center gap-4">
        {payments?.length > 0 && (
          payments?.map((payment, idx) => (
            <SinglePayment
              key={payment._id}
              payment={payment}
              getAllPayments={getAllPayments}
            />
          ))
        )}

        {/* Loader */}
        {loader && <>
          <PaymentSkeleton />
          <PaymentSkeleton />
          <PaymentSkeleton />
        </>}
      </div>

      {/* Load More Button */}
      {hasNextPage && (
        <button
          disabled={loader}
          className={`bg-orange-600 mx-auto text-white px-4 py-1 rounded mt-4 flex items-center gap-2 cursor-pointer disabled:opacity-70`}
          onClick={() => getAllPayments(false)} // Pass false for "Load
        >
          {loader ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}
