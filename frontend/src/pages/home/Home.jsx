import MessageContainer from "../../components/messages/MessageContainer";
import Sidebar from "../../components/sidebar/Sidebar";

const Home = () => {
	return (
		<div className='app-shell mx-auto flex h-[100dvh] w-full max-w-[1440px] overflow-hidden bg-white md:my-5 md:h-[calc(100dvh-40px)] md:rounded-3xl'>
			<Sidebar />
			<MessageContainer />
		</div>
	);
};
export default Home;
