import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navClass = ({ isActive }) => (isActive ? 'text-blue-600' : 'text-slate-700');

const rolePath = {
  client: '/client/dashboard',
  owner: '/owner/dashboard',
  admin: '/admin/dashboard',
};

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className='bg-white border-b sticky top-0 z-40'>
      <div className='max-w-7xl mx-auto px-4 py-3 flex justify-between items-center'>
        <Link to='/' className='text-xl font-bold text-blue-600'>RentalHub</Link>
        <nav className='flex gap-4 items-center text-sm'>
          <NavLink className={navClass} to='/'>Home</NavLink>
          <NavLink className={navClass} to='/properties'>Properties</NavLink>
          <NavLink className={navClass} to='/about'>About</NavLink>
          <NavLink className={navClass} to='/contact'>Contact</NavLink>
          {user ? (
            <>
              <Link className='btn-outline' to={rolePath[user.role]}>Dashboard</Link>
              <button className='btn-primary' onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link className='btn-outline' to='/login'>Login</Link>
              <Link className='btn-primary' to='/register'>Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
