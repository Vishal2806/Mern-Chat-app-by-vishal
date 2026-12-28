import { useEffect } from "react";
import useConversation from "../../zustand/useConversation";
import MessageInput from "./MessageInput";
import Messages from "./Messages";
import { BsArrowLeft, BsChatSquareText } from "react-icons/bs";
import { useAuthContext } from "../../context/AuthContext";
import { useSocketContext } from "../../context/SocketContext";

const MessageContainer = () => {
	const { selectedConversation, setSelectedConversation } = useConversation();
	const { onlineUsers } = useSocketContext();
	const isOnline = selectedConversation && onlineUsers.includes(selectedConversation._id);

	useEffect(() => {
		return () => setSelectedConversation(null);
	}, [setSelectedConversation]);

	return (
		<main
			className={`min-w-0 flex-1 flex-col bg-slate-50 ${
				selectedConversation ? "flex" : "hidden md:flex"
			}`}
		>
			{!selectedConversation ? (
				<NoChatSelected />
			) : (
				<>
					<header className='flex h-[76px] shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6'>
						<button
							type='button'
							className='flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 md:hidden'
							onClick={() => setSelectedConversation(null)}
							aria-label='Back to conversations'
						>
							<BsArrowLeft className='h-5 w-5' />
						</button>
						<img
							className='h-11 w-11 rounded-full object-cover'
							src={selectedConversation.profilePic}
							alt=''
						/>
						<div className='min-w-0 flex-1'>
							<p className='truncate text-sm font-bold text-slate-900'>{selectedConversation.fullName}</p>
							<p className='mt-1 flex items-center gap-1.5 text-xs text-slate-500'>
								<span className={`h-1.5 w-1.5 rounded-full ${isOnline ? "bg-emerald-500" : "bg-slate-300"}`} />
								{isOnline ? "Online" : "Offline"}
							</p>
						</div>
						<span className='hidden rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline'>
							Direct message
						</span>
					</header>
					<Messages />
					<MessageInput />
				</>
			)}
		</main>
	);
};
export default MessageContainer;

const NoChatSelected = () => {
	const { authUser } = useAuthContext();
	return (
		<div className='flex h-full w-full items-center justify-center px-6'>
			<div className='flex max-w-sm flex-col items-center text-center'>
				<div className='mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-600'>
					<BsChatSquareText className='h-7 w-7' />
				</div>
				<p className='text-xl font-bold tracking-tight text-slate-900'>Welcome, {authUser.fullName}</p>
				<p className='mt-2 text-sm leading-6 text-slate-500'>
					Choose a conversation to catch up or start a new message.
				</p>
			</div>
		</div>
	);
};
