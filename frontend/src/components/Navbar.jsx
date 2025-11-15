import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../contex/ContextProvider";

const Navbar = ({setQuery}) => {
  const {user, logout} = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-4 justify-between items-center">
      <div className="text-xl font-bold">
        <Link to="/">NoteApp</Link> 
      </div>
      <input 
        type="text" 
        placeholder="Search notes..."
        className="bg-gray-600 px-4 py-2 rounded"
        onChange={(e)=> setQuery(e.target.value)}
      />
      <div>
        {!user ? (
          <>
            <Link to="/login" className="bg-blue-500 px-4 py-2 rounded mr-4">
              Signin
            </Link>
            <Link to="/register" className="bg-blue-500 px-4 py-2 rounded mr-4">
              Signup
            </Link>
          </>
        )
        :
          <>
            <span className="mr-4 text-white">{user?.name}</span>
            <button onClick={logout} className="bg-red-500 px-4 py-2 cursor-pointer rounded">
            Logout
          </button>
          </>
        }
      </div>
    </nav>
  );
};

export default Navbar;
