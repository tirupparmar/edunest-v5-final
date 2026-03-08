import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { FiEdit2, FiMail, FiPhone, FiUser, FiCalendar, FiGlobe } from "react-icons/fi"
import { formattedDate } from "../../../utils/dateFormatter"

export default function MyProfile() {
  const { user } = useSelector((state) => state.profile)
  const navigate = useNavigate()

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-richblack-5">My Profile</h1>

      {/* Profile Card */}
      <div className="bg-richblack-800 border border-richblack-700 rounded-2xl overflow-hidden">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-yellow-400/20 via-purple-500/20 to-blue-500/20"></div>

        {/* Avatar + Name */}
        <div className="px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 mb-6">
            <img
              src={user?.image}
              alt={`${user?.firstName}`}
              className="w-24 h-24 rounded-2xl border-4 border-richblack-800 object-cover shadow-xl"
            />
            <button
              onClick={() => navigate("/dashboard/settings")}
              className="flex items-center gap-2 bg-richblack-700 hover:bg-richblack-600 text-richblack-200 font-medium px-5 py-2.5 rounded-xl transition-all text-sm"
            >
              <FiEdit2 /> Edit Profile
            </button>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-richblack-5">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-richblack-400 flex items-center gap-2 mt-1">
              <FiMail className="text-sm" /> {user?.email}
            </p>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: <FiUser />, label: "Account Type", value: user?.accountType },
              { icon: <FiPhone />, label: "Phone", value: user?.additionalDetails?.contactNumber || "Not provided" },
              { icon: <FiCalendar />, label: "Date of Birth", value: user?.additionalDetails?.dateOfBirth ? formattedDate(user.additionalDetails.dateOfBirth) : "Not provided" },
              { icon: <FiGlobe />, label: "Gender", value: user?.additionalDetails?.gender || "Not provided" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-richblack-700 rounded-xl p-4">
                <span className="text-yellow-50 text-lg">{item.icon}</span>
                <div>
                  <p className="text-richblack-400 text-xs">{item.label}</p>
                  <p className="text-richblack-5 font-medium text-sm mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About */}
      <div className="bg-richblack-800 border border-richblack-700 rounded-2xl p-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-richblack-5">About Me</h3>
          <button onClick={() => navigate("/dashboard/settings")}
            className="text-yellow-50 text-sm hover:underline flex items-center gap-1">
            <FiEdit2 className="text-xs" /> Edit
          </button>
        </div>
        <p className="text-richblack-300 leading-relaxed">
          {user?.additionalDetails?.about || "No bio added yet. Click edit to add information about yourself."}
        </p>
      </div>
    </div>
  )
}
