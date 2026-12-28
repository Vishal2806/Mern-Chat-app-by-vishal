import { BiLogOut } from "react-icons/bi";
import useLogout from "../../hooks/useLogout";

const LogoutButton = () => {
	const { loading, logout } = useLogout();

	return (
		<button
			type='button'
			className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50'
			onClick={logout}
			disabled={loading}
			aria-label='Log out'
			title='Log out'
		>
			{loading ? <span className='loading loading-spinner loading-sm' /> : <BiLogOut className='h-5 w-5' />}
		</button>
	);
};
export default LogoutButton;
