const Announcement = require("../models/Announcement")
const Course = require("../models/Course")

exports.createAnnouncement = async (req, res) => {
  try {
    const { courseId, title, message } = req.body
    const userId = req.user.id
    const course = await Course.findById(courseId)
    if (!course || course.instructor.toString() !== userId)
      return res.status(403).json({ success: false, message: "Not authorized" })
    const ann = await Announcement.create({ courseId, instructor: userId, title, message })
    return res.status(201).json({ success: true, data: ann })
  } catch (err) { return res.status(500).json({ success: false, message: err.message }) }
}

exports.getCourseAnnouncements = async (req, res) => {
  try {
    const { courseId } = req.query
    const userId = req.user.id
    const announcements = await Announcement.find({ courseId }).sort({ createdAt: -1 }).lean()
    const withRead = announcements.map(a => ({ ...a, isRead: a.readBy?.some(r => r.toString() === userId) }))
    return res.status(200).json({ success: true, data: withRead })
  } catch (err) { return res.status(500).json({ success: false, message: err.message }) }
}

exports.markAnnouncementRead = async (req, res) => {
  try {
    const { announcementId } = req.body
    const userId = req.user.id
    await Announcement.findByIdAndUpdate(announcementId, { $addToSet: { readBy: userId } })
    return res.status(200).json({ success: true })
  } catch (err) { return res.status(500).json({ success: false, message: err.message }) }
}

exports.deleteAnnouncement = async (req, res) => {
  try {
    const { announcementId } = req.body
    const userId = req.user.id
    const ann = await Announcement.findById(announcementId)
    if (!ann) return res.status(404).json({ success: false, message: "Not found" })
    if (ann.instructor.toString() !== userId) return res.status(403).json({ success: false, message: "Not authorized" })
    await Announcement.findByIdAndDelete(announcementId)
    return res.status(200).json({ success: true })
  } catch (err) { return res.status(500).json({ success: false, message: err.message }) }
}
