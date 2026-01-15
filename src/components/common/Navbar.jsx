import { Link, useNavigate, useLocation } from 'react-router';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { useState } from 'react';

const Navbar = () => {
    const { isAuthenticated, role } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [showMenu, setShowMenu] = useState(false);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const isActive = (path) => {
        return location.pathname === path ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-700 hover:text-blue-600';
    };

    return (
        <nav className='relative'>
            <div className="bg-white h-16 top-0 z-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-8">
                            <Link to="/" className="text-2xl font-bold text-blue-600">
                                E-Shop
                            </Link>

                            {isAuthenticated && role === 'admin' && (
                                <>
                                    <Link to="/admin" className={`${isActive('/admin')} font-medium`}>
                                        Dashboard
                                    </Link>
                                    <Link to="/admin/orders" className={`${isActive('/admin/orders')} font-medium`}>
                                        Orders
                                    </Link>
                                </>
                            )}

                            {isAuthenticated && role === 'seller' && (
                                <>
                                    <Link to="/seller" className={`${isActive('/seller')} font-medium`}>
                                        Dashboard
                                    </Link>
                                    <Link to="/seller/orders" className={`${isActive('/seller/orders')} font-medium`}>
                                        Orders
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* <div>
                        <Link to="/" className={`${isActive('/')} font-medium`}>
                            Home
                        </Link>
                        <Link to="/" className={`${isActive('/')} font-medium`}>
                            Home
                        </Link>

                    </div> */}


                        <div className="flex items-center space-x-4">
                            <svg xmlns='http://www.w3.org/2000/svg' onClick={() => setShowMenu(!showMenu)} height='40px' viewBox='0 -960 960 960' width='40px' fill='black'><path d='M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z' /></svg>
                            {/* {isAuthenticated ? (
                                <>
                                    <span className="text-gray-600">
                                        Logged in as <span className="font-semibold capitalize">{role}</span>
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                                >
                                    Login
                                </Link>
                            )} */}
                        </div>
                    </div>
                </div>
            </div>
            <div className={`items-center absolute top-full right-4 gap-4 p-20 bg-blue-500 w-full sm:w-[400px] flex-col text-white ${showMenu ? "flex" : "hidden"}`}>
                <h1 className='px-4 py-2 text-xl hover:bg-blue-600'>Home</h1>
                <h1 className='px-4 py-2 text-xl hover:bg-blue-600'>Product</h1>
                <div className='text-xl group relative'>
                    <h1 className='px-4 py-2 hover:bg-blue-600'>Account</h1>
                    <div className='hidden group-hover:block text-black absolute bg-white top-[100%] left-3/4 shadow-lg'>
                        <h2 className='hover:bg-gray-200 px-3 w-full'>Buyer</h2>
                        <h2 className='hover:bg-gray-200 px-3 w-full'>Seller</h2>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;