import { useState } from "react";
import { BsChatSquareText } from "react-icons/bs";
import { useAuthContext } from "../../context/AuthContext";
import useConversation from "../../zustand/useConversation";
import Avatar from "../Avatar";
import Conversations from "./Conversations";
import LogoutButton from "./LogoutButton";
import SearchInput from "./SearchInput";

const Sidebar = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const { authUser } = useAuthContext();
	const { selectedConversation } = useConversation();

	return (
		<aside
			className={`h-full w-full shrink-0 flex-col border-r border-slate-200 bg-white md:w-[340px] ${
				selectedConversation ? "hidden md:flex" : "flex"
			}`}
		>
			<div className='flex items-center gap-3 border-b border-slate-100 px-5 py-5'>
				<div className='flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-200'>
					<BsChatSquareText className='h-5 w-5' aria-hidden='true' />
				</div>
				<div>
					<p className='text-lg font-bold tracking-tight text-slate-900'>MernChat</p>
					<p className='text-xs font-medium text-slate-500'>Stay in the conversation</p>
				</div>
			</div>

			<div className='px-5 pb-4 pt-6'>
				<div className='mb-4 flex items-center justify-between'>
					<h1 className='text-sm font-bold uppercase tracking-[0.12em] text-slate-500'>Messages</h1>
					<span className='rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500'>
						Chats
					</span>
				</div>
				<SearchInput searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
			</div>

			<Conversations searchTerm={searchTerm} />

			<div className='mt-auto flex items-center gap-3 border-t border-slate-100 px-4 py-4'>
				<Avatar name={authUser.fullName} className='h-10 w-10 text-xs ring-2 ring-slate-100' />
				<div className='min-w-0 flex-1'>
					<p className='truncate text-sm font-semibold text-slate-800'>{authUser.fullName}</p>
					<p className='text-xs text-slate-500'>Personal account</p>
				</div>
				<LogoutButton />
			</div>
		</aside>
	);
};
export default Sidebar;
