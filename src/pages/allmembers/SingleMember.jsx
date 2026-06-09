import { Link } from 'react-router-dom'
import { ArrowRight, Dot } from 'lucide-react'



const SingleMember = ({ member }) => {

  return (
    <Link
      key={member._id}
      to={`/admin/members/${member.userAuthId}`}
      className="bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex items-center p-4 gap-6 text-gray-200 hover:opacity-90 max-sm:text-xs text-sm"
    >
      {/* Profile Section */}
      <div className="flex flex-col items-center">
        <img
          src={member?.personalInfo?.imageUrl}
          alt={member.personalInfo.name}
          className="w-20 h-20 object-cover rounded-full shadow-xl shadow-white/10 border border-gray-600"
        />
      </div>

      {/* Info Section */}
      <div className="flex flex-col justify-center flex-1 text-gray-300 text-xs">
        <h2 className="text-lg font-semibold">{member.personalInfo.name}</h2>
        <p className="mb-2">DoB : {new Date(member.personalInfo.dob).toLocaleDateString("en-GB")}</p>
        <p
          className="flex items-center gap-1 text-center rounded-full capitalize"
        >
          {member?.membership?.endDate
            ?
            (
              new Date(member.membership.endDate) > new Date()
                ? <span className="text-green-400">Active</span>
                : <span className="text-red-500">Expired</span>
            )
            : "No Membership"
          }
        </p>
        <p className="flex items-center gap-2 bg-gray-800 px-2 py-0.5 rounded-full my-2">
          View Details <ArrowRight className="w-4" />
        </p>
      </div>
    </Link>
  )
}

export default SingleMember