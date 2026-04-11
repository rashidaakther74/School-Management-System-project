import { X, Home, Users, FileText, Settings, User, LogOut, LayoutGrid } from 'lucide-react'
import { Link, NavLink } from 'react-router'

const Sidebar = ({ setOpen, isMobile }) => {

    const routes = [
        { path: "/dashboard", label: "Overview", icon: LayoutGrid },
        { path: "/dashboard/users", label: "Students", icon: Users },
        { path: "/dashboard/notice", label: "Notice Board", icon: FileText },
        { path: "/dashboard/course", label: "All Courses", icon: FileText },
        { path: "/dashboard/profile", label: "My Profile", icon: User },
        { path: "/dashboard/settings", label: "Settings", icon: Settings },
    ]

  return (
    <div className='h-full flex flex-col bg-white border-r border-slate-100 shadow-sm'>
      {/* Header - Brand Logo */}
      <div className='flex items-center justify-between p-6 mb-2'>
        <Link to="/" className='flex items-center gap-2 group'>
          <div className='w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20 group-hover:rotate-6 transition-all duration-300'>
            <FileText size={20} />
          </div>
          <div className='block'>
            <h1 className='text-lg font-bold text-slate-800 leading-tight'>Admin <span className='text-primary text-xs block font-medium opacity-70'>Panel v2.0</span></h1>
          </div>
        </Link>
        {isMobile && (
          <button
            onClick={() => setOpen(false)}
            className='p-1.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors'
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className='flex-1 overflow-y-auto px-4 py-2 space-y-8'>
        <div>
          <p className='px-4 mb-4 text-[11px] font-bold text-slate-400 uppercase tracking-[2px]'>
            Management
          </p>
          <ul className='space-y-1.5'>
            {routes?.map((item, index) => {
              const Icon = item.icon
              return (
                <li key={index}>
                  <NavLink
                    end
                    to={item.path}
                    onClick={() => isMobile && setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                        isActive
                          ? 'bg-primary text-white shadow-lg shadow-primary/25'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-primary'
                      }`
                    }
                  >
                    <Icon size={19} className="shrink-0" />
                    <span className='font-semibold text-sm'>{item?.label}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Secondary Menu */}
        <div className='pt-2'>
          <p className='px-4 mb-4 text-[11px] font-bold text-slate-400 uppercase tracking-[2px]'>
            Support
          </p>
          <button className='w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-300 group'>
            <LogOut size={19} />
            <span className='font-semibold text-sm'>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Footer - User Brief */}
      <div className='p-4 mt-auto'>
        <div className='bg-slate-50 border border-slate-100 rounded-2xl p-4'>
          <div className='flex items-center gap-3'>
            <div className='relative'>
              <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold'>
                AD
              </div>
              <div className='absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full'></div>
            </div>
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-bold text-slate-800 truncate'>Admin Account</p>
              <p className='text-[10px] text-slate-400 font-medium truncate uppercase tracking-wider'>School Authority</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar