import useGetConversations from "../../hooks/useGetConversations";
import Conversation from "./Conversation";

const Conversations = ({ searchTerm }) => {
	const { loading, conversations } = useGetConversations();
	const normalizedSearch = searchTerm.trim().toLowerCase();
	const filteredConversations = conversations.filter((conversation) =>
		conversation.fullName.toLowerCase().includes(normalizedSearch)
	);

	return (
		<div className='message-scroll flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 pb-3'>
			{filteredConversations.map((conversation) => (
				<Conversation key={conversation._id} conversation={conversation} />
			))}

			{loading && <span className='loading loading-spinner mx-auto mt-8 text-indigo-600' />}
			{!loading && filteredConversations.length === 0 && (
				<p className='px-3 py-8 text-center text-sm text-slate-500'>
					{normalizedSearch ? "No conversations match your search." : "Your conversations will appear here."}
				</p>
			)}
		</div>
	);
};
export default Conversations;
