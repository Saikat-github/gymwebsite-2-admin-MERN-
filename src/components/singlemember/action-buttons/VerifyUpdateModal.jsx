import { Loader2, X } from 'lucide-react'
import { useContext, useState } from 'react'
import { toast } from 'react-toastify'
import { AuthContext } from '../../../context/AuthContext'


const VerifyUpdateModal = ({ member, onClose, getSingleMember }) => {
    const [days, setDays] = useState(0)
    const [loader, setLoader] = useState(false);

    const { axiosInstance } = useContext(AuthContext)

    const update = async (action) => {
        try {
            setLoader(true);
            let updateData = {}

            if (action === "verify") {
                updateData.verified = !member.verified
            } else if (action === "membership-update") {
                if (!days || days <= 0) {
                    return toast.error("Please enter a valid number of days");
                }
                updateData.noOfDays = days
            }

            const res = await axiosInstance.post("/api/admin/update-member", {
                memberId: member._id,
                ...updateData
            })
            if (res.data.success) {
                toast.success(res.data.message);
                getSingleMember()
                onClose();
            } else {
                toast.error(res.data.message)
            }
        } catch (error) {
            toast.error(error?.response?.data?.message || "An error occurred while updating");
        } finally {
            setLoader(false);
        }
    }


    if (loader) {
        return (
            <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
                <div className="bg-slate-900 p-6 rounded-xl w-full max-w-md relative text-slate-400 space-y-4 flex items-center justify-center gap-2">
                    <Loader2 className='w-5 animate-spin' />
                    Processing...
                </div>
            </div>
        )
    }


    return (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
            <div className="bg-slate-900 p-6 rounded-xl w-full max-w-md relative text-slate-300 space-y-4">
                <X className='w-5 cursor-pointer absolute top-1 right-4' onClick={onClose} />
                <button
                    disabled={loader}
                    className='bg-black/70 rounded px-3 py-1.5 flex items-center justify-center gap-2 cursor-pointer mx-auto hover:opacity-80'
                    onClick={() => update("verify")}>
                    {member.verified ? "Revoke Verification" : "Verify Member"}
                </button>
                <p className='text-center'>Or</p>
                {
                    member?.membership?.endDate
                        ?
                        new Date(member.membership.endDate) > new Date()
                            ?
                            <div className='flex flex-col gap-4 items-center bg-slate-800 rounded-lg p-2'>
                                <h2 className=''>Update membership duration</h2>
                                <div className='flex flex-col items-center gap-2'>
                                    <label>Enter number of days</label>
                                    <input
                                        value={days}
                                        type="number"
                                        placeholder=''
                                        className='px-4 py-2 bg-slate-700 outline-none text-sm w-24'
                                        minLength={0}
                                        onChange={(e) => setDays(e.target.value)}
                                        required />
                                </div>
                                <button
                                    className='bg-black/70 rounded px-3 py-1.5 flex items-center justify-center gap-2 cursor-pointer hover:opacity-80'
                                    onClick={() => update("membership-update")}
                                    disabled={loader}>
                                    Increase
                                </button>
                            </div>
                            :
                            <p className='text-slate-400 text-center'>This member doesn't have any active membership to update</p>
                        :
                        <p className='text-slate-400 text-center'>No membership data available</p>
                }
            </div>
        </div>
    )
}

export default VerifyUpdateModal