import { useEffect, useRef } from "react";
import { BsCheck2All } from "react-icons/bs";
import { useAuthContext } from "../../context/AuthContext";
import { extractTime } from "../../utils/extractTime";
import useConversation from "../../zustand/useConversation";
import Avatar from "../Avatar";

const Message = ({ message, onShowDetails }) => {
	const { authUser } = useAuthContext();
	const { selectedConversation } = useConversation();
	const longPressTimer = useRef(null);
	const fromMe = message.senderId === authUser._id;
	const formattedTime = extractTime(message.createdAt);
	const chatClassName = fromMe ? "chat-end" : "chat-start";
	const senderName = fromMe ? authUser.fullName : selectedConversation?.fullName;
	const bubbleBgColor = fromMe ? "bg-indigo-600 text-white" : "bg-white text-slate-800 shadow-sm ring-1 ring-slate-200";
	const shakeClass = message.shouldShake ? "shake" : "";

	const clearLongPressTimer = () => {
		if (longPressTimer.current) clearTimeout(longPressTimer.current);
		longPressTimer.current = null;
	};

	useEffect(() => clearLongPressTimer, []);

	const handlePointerDown = (event) => {
		if (event.pointerType !== "touch") return;
		clearLongPressTimer();
		longPressTimer.current = setTimeout(() => onShowDetails(message), 550);
	};

	const showDetailsFromKeyboard = (event) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			onShowDetails(message);
		}
	};

	return (
		<div className={`chat mb-2 ${chatClassName}`}>
			<div className='chat-image avatar'>
				<Avatar name={senderName} className='h-9 w-9 text-[10px]' />
			</div>
			<div
				className={`chat-bubble max-w-[min(80vw,38rem)] break-words ${bubbleBgColor} ${shakeClass}`}
				role='button'
				tabIndex={0}
				aria-label='Message. Hold or right-click to view details.'
				onPointerDown={handlePointerDown}
				onPointerUp={clearLongPressTimer}
				onPointerMove={clearLongPressTimer}
				onPointerLeave={clearLongPressTimer}
				onPointerCancel={clearLongPressTimer}
				onContextMenu={(event) => {
					event.preventDefault();
					clearLongPressTimer();
					onShowDetails(message);
				}}
				onKeyDown={showDetailsFromKeyboard}
			>
				{message.message}
			</div>
			<div className='chat-footer mt-1 flex items-center gap-1 text-[11px] text-slate-400 opacity-100'>
				{formattedTime}
				{fromMe && (
					<BsCheck2All
						className={`h-4 w-4 ${message.readAt ? "text-sky-500" : "text-slate-400"}`}
						title={message.readAt ? "Read" : "Sent"}
						aria-label={message.readAt ? "Read" : "Sent"}
					/>
				)}
			</div>
		</div>
	);
};
export default Message;
