import { useState } from "react";
import { BsSend } from "react-icons/bs";
import useSendMessage from "../../hooks/useSendMessage";

const MessageInput = () => {
	const [message, setMessage] = useState("");
	const { loading, sendMessage } = useSendMessage();

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!message.trim() || loading) return;
		await sendMessage(message);
		setMessage("");
	};

	return (
		<form className='shrink-0 border-t border-slate-200 bg-white px-4 py-4 sm:px-6' onSubmit={handleSubmit}>
			<div className='relative mx-auto flex max-w-4xl items-center'>
				<input
					type='text'
					className='h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-4 pr-14 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-4 focus:ring-indigo-50'
					placeholder='Write a message...'
					aria-label='Write a message'
					value={message}
					onChange={(e) => setMessage(e.target.value)}
				/>
				<button
					type='submit'
					className='absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300'
					disabled={loading || !message.trim()}
					aria-label='Send message'
				>
					{loading ? <span className='loading loading-spinner loading-sm' /> : <BsSend className='h-4 w-4' />}
				</button>
			</div>
		</form>
	);
};
export default MessageInput;
