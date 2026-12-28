import { useAuthContext } from "../../context/AuthContext";
import { extractTime } from "../../utils/extractTime";
import useConversation from "../../zustand/useConversation";
import Avatar from "../Avatar";

const Message = ({ message }) => {
	const { authUser } = useAuthContext();
	const { selectedConversation } = useConversation();
	const fromMe = message.senderId === authUser._id;
	const formattedTime = extractTime(message.createdAt);
	const chatClassName = fromMe ? "chat-end" : "chat-start";
	const senderName = fromMe ? authUser.fullName : selectedConversation?.fullName;
	const bubbleBgColor = fromMe ? "bg-indigo-600 text-white" : "bg-white text-slate-800 shadow-sm ring-1 ring-slate-200";

	const shakeClass = message.shouldShake ? "shake" : "";

	return (
		<div className={`chat mb-2 ${chatClassName}`}>
			<div className='chat-image avatar'>
				<Avatar name={senderName} className='h-9 w-9 text-[10px]' />
			</div>
			<div className={`chat-bubble max-w-[min(80vw,38rem)] break-words ${bubbleBgColor} ${shakeClass}`}>
				{message.message}
			</div>
			<div className='chat-footer mt-1 flex items-center gap-1 text-[11px] text-slate-400'>{formattedTime}</div>
		</div>
	);
};
export default Message;
