import React, { useState } from "react"
import { Link } from "react-router-dom"
import Footer from "../components/Common/Footer"
import { FiCalendar, FiClock, FiUser, FiArrowRight, FiTag } from "react-icons/fi"

const categories = ["All", "Web Dev", "Data Science", "Career", "Tutorials", "News"]

const posts = [
  {
    id: 1,
    title: "The Complete Roadmap to Becoming a Full Stack Developer in 2025",
    excerpt: "From HTML basics to deploying full-stack applications — here's the exact roadmap thousands of our students used to land their first developer job.",
    category: "Web Dev",
    author: "Rahul Sharma",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Python vs JavaScript: Which Should You Learn First?",
    excerpt: "A comprehensive comparison of two of the most popular programming languages for beginners, with a clear recommendation based on your goals.",
    category: "Tutorials",
    author: "Priya Patel",
    date: "Jan 10, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&q=80",
    featured: false,
  },
  {
    id: 3,
    title: "How to Build Your Portfolio as a Beginner Developer",
    excerpt: "No work experience? No problem. Here are 5 project ideas that will impress hiring managers and get you interviews.",
    category: "Career",
    author: "Amit Kumar",
    date: "Jan 5, 2025",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&q=80",
    featured: false,
  },
  {
    id: 4,
    title: "Machine Learning in 2025: What's Changed and What Matters",
    excerpt: "The AI landscape has transformed dramatically. Here's what every developer needs to know about modern ML tools, frameworks, and opportunities.",
    category: "Data Science",
    author: "Dr. Neha Singh",
    date: "Dec 28, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&q=80",
    featured: false,
  },
  {
    id: 5,
    title: "EduNest Launches 50 New Courses for 2025",
    excerpt: "We're thrilled to announce 50 new expert-led courses across web development, data science, mobile development, and cloud computing.",
    category: "News",
    author: "EduNest Team",
    date: "Dec 20, 2024",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    featured: false,
  },
  {
    id: 6,
    title: "React 19: Everything You Need to Know",
    excerpt: "React 19 brings revolutionary changes to how we build UIs. Here's a deep dive into the new features, breaking changes, and migration path.",
    category: "Web Dev",
    author: "Vikram Mehta",
    date: "Dec 15, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
    featured: false,
  },
]

const categoryColors = {
  "Web Dev": "bg-blue-500/20 text-blue-300",
  "Data Science": "bg-purple-500/20 text-purple-300",
  "Career": "bg-green-500/20 text-green-300",
  "Tutorials": "bg-orange-500/20 text-orange-300",
  "News": "bg-yellow-500/20 text-yellow-300",
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All")
  const featured = posts.find(p => p.featured)
  const filtered = activeCategory === "All"
    ? posts.filter(p => !p.featured)
    : posts.filter(p => p.category === activeCategory && !p.featured)

  return (
    <div className="bg-richblack-900 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-richblack-800 to-richblack-900 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-yellow-50 font-semibold text-sm uppercase tracking-widest mb-3">EduNest Blog</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Learn, Grow, Succeed</h1>
          <p className="text-richblack-400 text-lg max-w-2xl mx-auto">
            Expert insights, tutorials, career tips, and platform news — everything you need to accelerate your learning journey.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featured && (
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-yellow-50 font-semibold text-sm uppercase tracking-widest mb-6">Featured Post</p>
            <div className="bg-richblack-800 border border-richblack-700 rounded-3xl overflow-hidden hover:border-yellow-50/30 transition-all group">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="overflow-hidden">
                  <img src={featured.image} alt={featured.title}
                    className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full w-fit mb-4 ${categoryColors[featured.category]}`}>
                    {featured.category}
                  </span>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-yellow-50 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-richblack-400 leading-relaxed mb-6">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-richblack-500 text-sm mb-6">
                    <span className="flex items-center gap-1"><FiUser /> {featured.author}</span>
                    <span className="flex items-center gap-1"><FiCalendar /> {featured.date}</span>
                    <span className="flex items-center gap-1"><FiClock /> {featured.readTime}</span>
                  </div>
                  <button className="flex items-center gap-2 text-yellow-50 font-semibold hover:gap-3 transition-all w-fit">
                    Read Article <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-12 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-yellow-50 text-richblack-900"
                    : "bg-richblack-800 text-richblack-300 hover:bg-richblack-700 hover:text-white border border-richblack-700"
                }`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(post => (
              <article key={post.id} className="bg-richblack-800 border border-richblack-700 hover:border-yellow-50/30 rounded-2xl overflow-hidden group transition-all hover:-translate-y-1 cursor-pointer">
                <div className="overflow-hidden h-48">
                  <img src={post.image} alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[post.category]}`}>
                    {post.category}
                  </span>
                  <h3 className="text-white font-bold text-lg mt-3 mb-2 line-clamp-2 group-hover:text-yellow-50 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-richblack-400 text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-richblack-500 text-xs">
                    <span className="flex items-center gap-1"><FiUser />{post.author}</span>
                    <span className="flex items-center gap-1"><FiClock />{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-richblack-400">
              <FiTag className="text-4xl mx-auto mb-3" />
              <p>No posts in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
