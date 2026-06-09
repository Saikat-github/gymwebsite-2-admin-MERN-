import { Plans, ScheduleForm } from '../../components';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const GymInfo = () => {


  return (
    <div className="py-10 px-3 sm:px-6 max-w-6xl mx-auto space-y-10">
        <h1 className="text-3xl font-bold text-center mb-8">
          Gym Management
        </h1>
        
        <Link
          to="/admin/manage-admins"
          className='border border-slate-700 px-2 py-1 rounded-full bg-slate-600/20 flex justify-around items-center cursor-pointer hover:opacity-80 transition duration-200 mx-auto text-sm w-48'
        >
          Manage Admins
          <ArrowRight className='w-5' />
        </Link>

        <ScheduleForm />
        <Plans />
    </div>
  );
};

export default GymInfo;
