import { IoSearchSharp } from "react-icons/io5";

const SearchInput = ({ searchTerm, setSearchTerm }) => {
	return (
		<label className='flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 transition focus-within:border-indigo-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-50'>
			<IoSearchSharp className='h-4 w-4 shrink-0 text-slate-400' aria-hidden='true' />
			<input
				type='text'
				placeholder='Search conversations'
				aria-label='Search conversations'
				className='min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400'
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
			/>
			{searchTerm && (
				<button
					type='button'
					onClick={() => setSearchTerm("")}
					className='text-xs font-semibold text-indigo-600 hover:text-indigo-700'
					aria-label='Clear search'
				>
					Clear
				</button>
			)}
		</label>
	);
};
export default SearchInput;
