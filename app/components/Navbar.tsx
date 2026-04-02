import { Link } from 'react-router'
const Navbar = () => {
    return (
        <nav className='mt-4 mb-4  flex justify-between items-center gap-2 bg-purple-200 m-auto p-4 rounded-2xl shadow-xl w-3/4'>
            <Link to={"/"} >
                <p className='text-2xl text-purple-800 font-bold leading-tight'><span className='font-normal'>Resume</span>ATS</p>
            </Link>
            <Link className='text-lg shadow-2xl bg-purple-500 text-white rounded-2xl py-2 px-6' to={"/upload"} >
                Upload Resume
            </Link>
        </nav>
        // TODO: Add a dropdown menu for user profile and settings in the future
    )
}
export default Navbar