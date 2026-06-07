import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/workout', label: 'Workout', icon: '💪' },
  { to: '/history', label: 'History', icon: '📅' },
  { to: '/analytics', label: 'Stats', icon: '📊' },
  { to: '/exercises', label: 'Exercises', icon: '⚙️' },
];

export function Layout() {
  return (
    <div className="min-h-dvh bg-black flex flex-col">
      <main className="flex-1 pb-20 overflow-y-auto">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 glass border-t border-revenge-border z-40">
        <div className="flex justify-around items-center max-w-lg mx-auto px-2 py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all duration-200 min-w-[56px] ${
                  isActive
                    ? 'text-revenge-red'
                    : 'text-revenge-gray hover:text-white'
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
