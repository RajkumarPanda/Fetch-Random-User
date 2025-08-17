"use client";

const Footer = () => {
	return (
		<>
			<footer className="flex h-[10dvh] flex-col items-center justify-center gap-2.5 border-t px-6 text-sm shadow">
				<div>© 2025 Rajkumar Panda</div>
				<div>
					Powered by {""}
					<a
						className="font-bold underline"
						href="https://randomuser.me">
						randomuser.me
					</a>
				</div>
			</footer>
		</>
	);
};

export default Footer;
