import { useState, useContext } from "react";
import { toast } from 'react-toastify'
import { AuthContext } from "../../context/AuthContext";
import { getStartEndDate } from "../../utils/utilFunctions";
import { useEffect } from "react";
import SingleMember from "./SingleMember";
import SearchMember from "./SearchMember";
import { MemberCardSkeleton } from "../../components";





export default function AllMembers() {
    const [loader, setLoader] = useState(false);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [cursor, setCursor] = useState(null);
    const [hasNextPage, setHasNextPage] = useState(false);

    const { dateFilter, setDateFilter, members, setMembers, axiosInstance } = useContext(AuthContext);


    const getAllMembers = async (resetPagination = false) => {
        try {
            setLoader(true);
            const { startDate, endDate } = getStartEndDate(dateFilter);

            const currentCursor = resetPagination ? null : cursor;
            const res = await axiosInstance.get('/api/admin/all-members', {
                params: {
                    name: search,
                    startDate,
                    endDate,
                    statusFilter,
                    cursor: currentCursor
                }
            })
            if (res.data.success) {
                setMembers(prev =>
                    resetPagination || !currentCursor
                        ? res.data.members
                        : [...prev, ...res.data.members])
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


    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            getAllMembers(true);
        }, 500); // 500ms debounce delay

        return () => clearTimeout(delayDebounceFn); // Cleanup the timeout on dependency change
    }, [dateFilter, statusFilter, search]);



    return (
        <div className="px-2 sm:px-6 py-4 space-y-2">
            <h1 className="text-3xl font-bold text-center mb-8">Member Profiles</h1>

            {/* Search */}
            <SearchMember
                search={search}
                setSearch={setSearch}
                dateFilter={dateFilter}
                setDateFilter={setDateFilter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
            />

            <hr className="text-slate-400 mb-4" />

            {/* members List */}
            <div className="flex flex-col items-center gap-4">
                {(members?.length > 0) && (
                    members.map((member) => (
                        <SingleMember key={member._id} member={member} />
                    ))
                )}
                {/* Loader */}
                {loader && <>
                    <MemberCardSkeleton />
                    <MemberCardSkeleton />
                    <MemberCardSkeleton />
                </>}
            </div>

            {/* Load More Button */}
            {hasNextPage && (
                <button
                    disabled={loader}
                    className={`bg-orange-600 mx-auto text-white px-4 py-1 rounded-full mt-4 flex items-center gap-2 cursor-pointer disabled:opacity-70`}
                    onClick={() => getAllMembers(false)}
                >
                    {loader ? "Loading..." : "Load More"}
                </button>
            )}
        </div>
    );
}
