import Link from "next/link";
import ThemeToggleButton from "../customui/ThemeToggleButton";
import RefetchButton from "../RefetchButton";

const Header = () => {
	return (
		<header
			className="h-[10dvh] border-b shadow"
			aria-label="app-header">
			<div className="container mx-auto flex items-center justify-between px-6 py-3">
				<Link href={"/"}>
					<h1
						className="text-2xl font-semibold"
						aria-label="App Name">
						Random User
					</h1>
				</Link>

				<nav className="flex items-center gap-4">
					<RefetchButton />

					<ThemeToggleButton />
				</nav>
			</div>
		</header>
	);
};

export default Header;
