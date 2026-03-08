const path = require("path")
require("dotenv").config({ path: path.join(__dirname, "../.env") })
const User = require("../models/User")
const Course = require("../models/Course")
const Category = require("../models/Category")
const Section = require("../models/Section")
const SubSection = require("../models/Subsection")
const Profile = require("../models/Profile")
const bcrypt = require("bcryptjs")

exports.seedData = async (req, res) => {
  try {
    // 1. Create Categories
    const categoryData = [
      { name: "Web Development", description: "Frontend and backend web development courses" },
      { name: "Data Science", description: "Data analysis, ML and AI courses" },
      { name: "Mobile Development", description: "iOS and Android app development" },
      { name: "UI/UX Design", description: "Design and user experience courses" },
    ]

    const categories = []
    for (const cat of categoryData) {
      let category = await Category.findOne({ name: cat.name })
      if (!category) {
        category = await Category.create(cat)
        console.log("Created category:", cat.name)
      }
      categories.push(category)
    }

    // 2. Create Demo Instructor
    let instructor = await User.findOne({ email: "instructor@edunest.com" })
    if (!instructor) {
      const profile = await Profile.create({ gender: "Male", dateOfBirth: "1990-01-01", about: "Expert instructor", contactNumber: "9999999999" })
      instructor = await User.create({
        firstName: "Demo",
        lastName: "Instructor",
        email: "instructor@edunest.com",
        password: await bcrypt.hash("Demo@1234", 10),
        accountType: "Instructor",
        approved: true,
        additionalDetails: profile._id,
        image: "https://api.dicebear.com/5.x/initials/svg?seed=Demo Instructor",
        courses: [],
      })
      console.log("Created instructor: instructor@edunest.com / Demo@1234")
    }

    // 3. Create Demo Courses
    const coursesData = [
      {
        courseName: "Complete Web Development Bootcamp",
        courseDescription: "Learn HTML, CSS, JavaScript, React, Node.js and MongoDB from scratch. Build real-world projects and become a full-stack developer.",
        whatYouWillLearn: "Build responsive websites, Create REST APIs, Work with databases, Deploy applications",
        price: 2999,
        category: categories[0]._id,
        tag: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        instructions: ["Basic computer knowledge", "No prior coding experience needed"],
        sections: [
          { name: "Getting Started", lessons: ["Introduction to Web Development", "Setting Up Your Environment", "How the Web Works"] },
          { name: "HTML Fundamentals", lessons: ["HTML Structure", "HTML Tags and Elements", "Forms and Tables"] },
          { name: "CSS Styling", lessons: ["CSS Selectors", "Flexbox Layout", "Responsive Design"] },
        ]
      },
      {
        courseName: "Python for Data Science & ML",
        courseDescription: "Master Python programming for data analysis, visualization, and machine learning. Work with Pandas, NumPy, Matplotlib and Scikit-learn.",
        whatYouWillLearn: "Python programming, Data analysis with Pandas, Machine learning basics, Data visualization",
        price: 3499,
        category: categories[1]._id,
        tag: ["Python", "Data Science", "Machine Learning", "Pandas"],
        instructions: ["Basic math knowledge", "Computer with internet access"],
        sections: [
          { name: "Python Basics", lessons: ["Variables and Data Types", "Control Flow", "Functions and Modules"] },
          { name: "Data Analysis", lessons: ["Introduction to Pandas", "Data Cleaning", "Data Visualization"] },
          { name: "Machine Learning", lessons: ["ML Concepts", "Linear Regression", "Classification Algorithms"] },
        ]
      },
      {
        courseName: "React Native Mobile App Development",
        courseDescription: "Build iOS and Android apps using React Native. Learn navigation, state management, API integration and app deployment.",
        whatYouWillLearn: "React Native fundamentals, Navigation and routing, API integration, Publishing to App Store",
        price: 3999,
        category: categories[2]._id,
        tag: ["React Native", "Mobile", "iOS", "Android"],
        instructions: ["Basic JavaScript knowledge", "Smartphone for testing"],
        sections: [
          { name: "React Native Basics", lessons: ["Setup and Installation", "Core Components", "Styling in React Native"] },
          { name: "Navigation", lessons: ["Stack Navigation", "Tab Navigation", "Drawer Navigation"] },
        ]
      },
      {
        courseName: "UI/UX Design Masterclass",
        courseDescription: "Learn professional UI/UX design using Figma. Master design principles, wireframing, prototyping and user research.",
        whatYouWillLearn: "Design principles, Figma proficiency, Wireframing and prototyping, User research methods",
        price: 1999,
        category: categories[3]._id,
        tag: ["Figma", "UI Design", "UX Design", "Prototyping"],
        instructions: ["No design experience needed", "Figma (free) installed"],
        sections: [
          { name: "Design Fundamentals", lessons: ["Color Theory", "Typography", "Layout Principles"] },
          { name: "Figma Basics", lessons: ["Figma Interface", "Creating Frames", "Components and Styles"] },
        ]
      },
      {
        courseName: "Node.js & Express Backend Development",
        courseDescription: "Build scalable backend applications with Node.js and Express. Learn REST APIs, authentication, databases and deployment.",
        whatYouWillLearn: "Node.js fundamentals, RESTful API design, JWT authentication, MongoDB integration",
        price: 2499,
        category: categories[0]._id,
        tag: ["Node.js", "Express", "REST API", "MongoDB"],
        instructions: ["Basic JavaScript knowledge", "Understanding of HTML"],
        sections: [
          { name: "Node.js Fundamentals", lessons: ["Node.js Introduction", "Modules and NPM", "File System Operations"] },
          { name: "Express Framework", lessons: ["Routing", "Middleware", "Error Handling"] },
          { name: "Database Integration", lessons: ["MongoDB Basics", "Mongoose ODM", "CRUD Operations"] },
        ]
      },
    ]

    let created = 0
    for (const courseData of coursesData) {
      const exists = await Course.findOne({ courseName: courseData.courseName })
      if (exists) { console.log("Skipping (exists):", courseData.courseName); continue }

      // Create sections
      const sectionIds = []
      for (const sec of courseData.sections) {
        const subSectionIds = []
        for (const lessonTitle of sec.lessons) {
          const subSection = await SubSection.create({
            title: lessonTitle,
            timeDuration: "10",
            description: `Learn about ${lessonTitle} in detail with practical examples.`,
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
          })
          subSectionIds.push(subSection._id)
        }
        const section = await Section.create({ sectionName: sec.name, subSection: subSectionIds })
        sectionIds.push(section._id)
      }

      const course = await Course.create({
        courseName: courseData.courseName,
        courseDescription: courseData.courseDescription,
        instructor: instructor._id,
        whatYouWillLearn: courseData.whatYouWillLearn,
        courseContent: sectionIds,
        category: courseData.category,
        price: courseData.price,
        thumbnail: `https://picsum.photos/800/450?random=${Math.floor(Math.random()*1000)}`,
        tag: courseData.tag,
        instructions: courseData.instructions,
        status: "Published",
        studentsEnrolled: [],
        ratingAndReviews: [],
      })

      // Update instructor courses
      await User.findByIdAndUpdate(instructor._id, { $push: { courses: course._id } })
      // Update category
      await Category.findByIdAndUpdate(courseData.category, { $push: { courses: course._id } })

      console.log("Created course:", courseData.courseName)
      created++
    }

    return res.status(200).json({
      success: true,
      message: `Seed complete! Created ${created} courses, ${categories.length} categories.`,
      loginCredentials: {
        instructor: { email: "instructor@edunest.com", password: "Demo@1234" }
      }
    })
  } catch (error) {
    console.error("SEED ERROR:", error)
    return res.status(500).json({ success: false, message: error.message })
  }
}
