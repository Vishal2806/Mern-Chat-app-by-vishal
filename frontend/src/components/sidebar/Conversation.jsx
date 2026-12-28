import { useSocketContext } from "../../context/SocketContext";
import useConversation from "../../zustand/useConversation";

const Conversation = ({ conversation, lastIdx, emoji }) => {
	const { selectedConversation, setSelectedConversation } = useConversation();

	const isSelected = selectedConversation?._id === conversation._id;
	const { onlineUsers } = useSocketContext();
	const isOnline = onlineUsers.includes(conversation._id);

	return (
		<button
			type='button'
			className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
				isSelected ? "bg-indigo-50" : "hover:bg-slate-50"
			}`}
			onClick={() => setSelectedConversation(conversation)}
			aria-current={isSelected ? "true" : undefined}
		>
			<div className='relative shrink-0'>
				<img
					className='h-12 w-12 rounded-full object-cover ring-2 ring-white'
					src={conversation.profilePic}
					alt=''
				/>
				{isOnline && (
					<span
						className='absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500'
						aria-label='Online'
					/>
				)}
			</div>
			<span className='min-w-0 flex-1'>
				<span className={`block truncate text-sm font-semibold ${isSelected ? "text-indigo-700" : "text-slate-800"}`}>
					{conversation.fullName}
				</span>
				<span className='mt-1 block truncate text-xs text-slate-500'>
					{isOnline ? "Online now" : "Tap to start chatting"}
				</span>
			</span>
		</button>
	);
};
export default Conversation;
