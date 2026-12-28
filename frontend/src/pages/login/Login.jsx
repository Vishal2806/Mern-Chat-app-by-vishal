import { useState } from "react";
import { Link } from "react-router-dom";
import useLogin from "../../hooks/useLogin";
import { BsChatSquareText } from "react-icons/bs";

const Login = () => {
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const { loading, login } = useLogin();

	const handleSubmit = async (e) => {
		e.preventDefault();
		await login(username, password);
	};

	return (
		<main className='flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10'>
			<section className='w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70 sm:p-9'>
				<div className='mb-8 flex flex-col items-center text-center'>
					<div className='mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white'>
						<BsChatSquareText className='h-5 w-5' aria-hidden='true' />
					</div>
					<h1 className='text-2xl font-bold tracking-tight text-slate-900'>Welcome back</h1>
					<p className='mt-2 text-sm text-slate-500'>Sign in to pick up where you left off.</p>
				</div>

				<form onSubmit={handleSubmit} className='space-y-5'>
					<div>
						<label htmlFor='username' className='mb-2 block text-sm font-medium text-slate-700'>
							Username
						</label>
						<input
							id='username'
							type='text'
							placeholder='Enter your username'
							autoComplete='username'
							className='h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50'
							value={username}
							onChange={(e) => setUsername(e.target.value)}
						/>
					</div>

					<div>
						<label htmlFor='password' className='mb-2 block text-sm font-medium text-slate-700'>
							Password
						</label>
						<input
							id='password'
							type='password'
							placeholder='Enter your password'
							autoComplete='current-password'
							className='h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50'
							value={password}
							onChange={(e) => setPassword(e.target.value)}
						/>
					</div>

					<button
						className='flex h-12 w-full items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60'
						disabled={loading}
					>
						{loading ? <span className='loading loading-spinner loading-sm' /> : "Sign in"}
					</button>
				</form>

				<p className='mt-6 text-center text-sm text-slate-500'>
					New to MernChat?{" "}
					<Link to='/signup' className='font-semibold text-indigo-600 hover:text-indigo-700'>
						Create an account
					</Link>
				</p>
			</section>
		</main>
	);
};
export default Login;

// STARTER CODE FOR THIS FILE
// const Login = () => {
// 	return (
// 		<div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
// 			<div className='w-full p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
// 				<h1 className='text-3xl font-semibold text-center text-gray-300'>
// 					Login
// 					<span className='text-blue-500'> ChatApp</span>
// 				</h1>

// 				<form>
// 					<div>
// 						<label className='label p-2'>
// 							<span className='text-base label-text'>Username</span>
// 						</label>
// 						<input type='text' placeholder='Enter username' className='w-full input input-bordered h-10' />
// 					</div>

// 					<div>
// 						<label className='label'>
// 							<span className='text-base label-text'>Password</span>
// 						</label>
// 						<input
// 							type='password'
// 							placeholder='Enter Password'
// 							className='w-full input input-bordered h-10'
// 						/>
// 					</div>
// 					<a href='#' className='text-sm  hover:underline hover:text-blue-600 mt-2 inline-block'>
// 						{"Don't"} have an account?
// 					</a>

// 					<div>
// 						<button className='btn btn-block btn-sm mt-2'>Login</button>
// 					</div>
// 				</form>
// 			</div>
// 		</div>
// 	);
// };
// export default Login;
