import { useEffect, useState, useRef } from "react"
import { Link, matchPath, useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { FiShoppingCart, FiMenu, FiX, FiChevronDown, FiSearch } from "react-icons/fi"
import { apiConnector } from "../../services/apiConnector"
import { categories } from "../../services/apis"
import { logout } from "../../services/operations/authAPI"
import ProfileDropdown from "../core/Auth/ProfileDropdown"

export default function Navbar() {
  const { token } = useSelector(s => s.auth)
  const { user } = useSelector(s => s.profile)
  const { totalItems } = useSelector(s => s.cart)
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [subLinks, setSubLinks] = useState([])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const searchRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    ;(async () => {
      try {
        const res = await apiConnector("GET", categories.CATEGORIES_API)
        setSubLinks(res?.data?.data || [])
      } catch (e) { console.error("Could not fetch categories", e) }
    })()
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus()
  }, [searchOpen])

  const matchRoute = (route) => matchPath({ path: route }, location.pathname)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Contact", path: "/contact" },
    { title: "Teach", path: "/teach" },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-richblack-900/95 backdrop-blur-md shadow-lg border-b border-richblack-700" : "bg-richblack-900 border-b border-richblack-800"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
          <div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center text-richblack-900 font-black text-lg shadow-lg shadow-yellow-500/30 group-hover:shadow-yellow-500/50 transition-all">
            E
          </div>
          <span className="text-white font-bold text-xl tracking-tight">
            Edu<span className="text-yellow-400">Nest</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link key={link.path} to={link.path}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${matchRoute(link.path) ? "text-yellow-50 bg-richblack-800" : "text-richblack-300 hover:text-richblack-100 hover:bg-richblack-800"}`}>
              {link.title}
            </Link>
          ))}

          {/* Catalog Dropdown */}
          <div className="relative" onMouseEnter={() => setCatalogOpen(true)} onMouseLeave={() => setCatalogOpen(false)}>
            <button className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${matchRoute("/catalog/:catalogName") ? "text-yellow-50 bg-richblack-800" : "text-richblack-300 hover:text-richblack-100 hover:bg-richblack-800"}`}>
              Catalog <FiChevronDown className={`transition-transform ${catalogOpen ? "rotate-180" : ""}`} />
            </button>
            {catalogOpen && subLinks.length > 0 && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-richblack-800 border border-richblack-700 rounded-xl shadow-xl overflow-hidden">
                {subLinks.map(link => (
                  <Link key={link._id}
                    to={`/catalog/${link.name.split(" ").join("-").toLowerCase()}`}
                    onClick={() => setCatalogOpen(false)}
                    className="block px-4 py-3 text-sm text-richblack-200 hover:bg-richblack-700 hover:text-yellow-50 transition-all">
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Search */}
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center gap-2 bg-richblack-800 border border-richblack-600 rounded-xl px-3 py-1.5">
              <FiSearch className="text-richblack-400 text-sm" />
              <input
                ref={searchRef}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                className="bg-transparent text-white placeholder-richblack-500 text-sm outline-none w-40"
              />
              <button type="button" onClick={() => setSearchOpen(false)}>
                <FiX className="text-richblack-400 hover:text-white" />
              </button>
            </form>
          ) : (
            <button onClick={() => setSearchOpen(true)}
              className="text-richblack-300 hover:text-white p-2 rounded-lg hover:bg-richblack-800 transition-all">
              <FiSearch className="text-xl" />
            </button>
          )}

          {token && user?.accountType !== "Instructor" && (
            <Link to="/dashboard/cart" className="relative text-richblack-300 hover:text-white transition-all p-2">
              <FiShoppingCart className="text-xl" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-50 text-richblack-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          )}
          {!token ? (
            <>
              <Link to="/login">
                <button className="text-richblack-300 hover:text-white font-medium text-sm px-4 py-2 rounded-lg hover:bg-richblack-800 transition-all">
                  Log In
                </button>
              </Link>
              <Link to="/signup">
                <button className="bg-yellow-50 text-richblack-900 font-bold text-sm px-5 py-2 rounded-lg hover:bg-yellow-100 transition-all shadow-md shadow-yellow-500/20">
                  Sign Up
                </button>
              </Link>
            </>
          ) : (
            <ProfileDropdown />
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button onClick={() => setSearchOpen(!searchOpen)} className="text-richblack-300 hover:text-white p-2 transition-all">
            <FiSearch className="text-xl" />
          </button>
          <button className="text-richblack-300 hover:text-white p-2 transition-all" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="lg:hidden bg-richblack-900 border-t border-richblack-800 px-4 py-3">
          <form onSubmit={handleSearch} className="flex items-center gap-2 bg-richblack-800 border border-richblack-600 rounded-xl px-3 py-2">
            <FiSearch className="text-richblack-400" />
            <input
              autoFocus
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search courses..."
              className="bg-transparent text-white placeholder-richblack-500 text-sm outline-none flex-1"
            />
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-richblack-900 border-t border-richblack-700 px-4 pb-6 pt-4 space-y-1">
          {navLinks.map(link => (
            <Link key={link.path} to={link.path} onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-richblack-200 hover:bg-richblack-800 transition-all">
              {link.title}
            </Link>
          ))}
          <div>
            <p className="text-richblack-400 text-xs font-semibold px-4 py-2 uppercase tracking-wider">Catalog</p>
            {subLinks.map(link => (
              <Link key={link._id}
                to={`/catalog/${link.name.split(" ").join("-").toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block pl-8 pr-4 py-2.5 rounded-xl text-richblack-300 hover:text-yellow-50 hover:bg-richblack-800 transition-all text-sm">
                {link.name}
              </Link>
            ))}
          </div>
          {!token ? (
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                <button className="w-full border border-richblack-600 text-richblack-200 font-medium py-3 rounded-xl text-sm">Log In</button>
              </Link>
              <Link to="/signup" className="flex-1" onClick={() => setMobileOpen(false)}>
                <button className="w-full bg-yellow-50 text-richblack-900 font-bold py-3 rounded-xl text-sm">Sign Up</button>
              </Link>
            </div>
          ) : (
            <button onClick={() => { dispatch(logout(navigate)); setMobileOpen(false) }}
              className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all">
              Log Out
            </button>
          )}
        </div>
      )}
    </nav>
  )
}
