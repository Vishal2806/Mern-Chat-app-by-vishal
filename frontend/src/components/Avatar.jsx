const getInitials = (name = "") => {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "?";

	return parts.length === 1
		? parts[0].slice(0, 1).toUpperCase()
		: `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const Avatar = ({ name, className = "" }) => {
	return (
		<span
			role='img'
			aria-label={`${name || "User"} initials`}
			className={`inline-flex shrink-0 select-none items-center justify-center rounded-full bg-indigo-100 font-semibold tracking-wide text-indigo-700 ${className}`}
		>
			{getInitials(name)}
		</span>
	);
};

export default Avatar;
