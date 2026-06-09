import { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CalendarClock, Pencil, Save, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';

const daysOfWeek = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
];



const ScheduleForm = () => {
    const [isEditing, setIsEditing] = useState(false);

    const { register, handleSubmit, reset } = useForm({});
    const { savedSchedule, setSavedSchedule, scheduleId, axiosInstance } = useContext(AuthContext);

    const onSubmit = async (data) => {
        try {
            setSavedSchedule(data);
            setIsEditing(false);
            const response = await axiosInstance.post("/api/admin/update-schedule", { scheduleId, ...data })
            if (!response.data.success) {
                toast.error(response.data.message)
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "Error updating schedule")
        }
    }


    const toggleEdit = () => {
        if (isEditing) {
            handleSubmit(onSubmit)(); // Save on clicking again
        } else {
            reset(savedSchedule)// Load current values into form
            setIsEditing(true);
        }
    };



    return (
        <div className="bg-slate-900 rounded-xl sm:p-6 p-4 shadow-lg max-sm:text-xs">
            <div className="flex flex-col sm:flex-row gap-2 justify-between items-center mb-4">
                <h2 className="text-lg sm:text-2xl font-semibold flex sm:items-center gap-2">
                    <CalendarClock className="text-orange-600 " />
                    Gym Schedule (24h)
                </h2>
                <div className='flex gap-2'>
                    {
                        isEditing &&
                        <button
                            className="cursor-pointer flex items-center gap-2 bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-red-700 transition"
                            onClick={() => setIsEditing(false)}
                        >
                            Cancel
                        </button>
                    }
                    <button
                        className="cursor-pointer flex items-center gap-2 bg-orange-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-orange-700 transition"
                        onClick={toggleEdit}
                    >
                        {
                            isEditing
                                ? <Save size={16} />
                                : <Pencil size={16} />
                        }
                        {isEditing ? 'Save' : 'Edit'}
                    </button>
                </div>
            </div>

            <form className="space-y-4 text-gray-300">
                {daysOfWeek.map((day) => (
                    <div key={day} className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                        <label className="sm:w-28 font-semibold capitalize">{day} : </label>
                        {
                            isEditing
                                ?
                                <div className="flex items-center gap-2">
                                    <input
                                        type="time"
                                        {...register(`${day}.open`)}
                                        className="bg-slate-800 px-2 py-1 rounded text-white"
                                    />
                                    <span className="text-white">to</span>
                                    <input
                                        type="time"
                                        {...register(`${day}.close`)}
                                        className="bg-slate-800 px-2 py-1 rounded text-white"
                                    />
                                    <span>Is Closed</span>
                                    <input
                                        type="checkbox"
                                        {...register(`${day}.isClosed`)}
                                        className="w-4 h-4"
                                    />
                                </div>
                                :
                                (
                                    Object.keys(savedSchedule).length > 0 && savedSchedule[day]
                                        ?
                                        <p>
                                            {savedSchedule[day].open} to {savedSchedule[day].close} {savedSchedule[day].isClosed
                                                &&
                                                <span className='border border-red-600/50 px-2 md:text-sm rounded-full bg-red-600/20'>Closed</span>}
                                        </p>
                                        : <p>00:00 to 00:00</p>
                                )
                        }
                    </div>
                ))}
            </form>
        </div>
    );
};

export default ScheduleForm;
