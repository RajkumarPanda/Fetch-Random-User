import UserCard from "@/components/UserCard";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Home | Random-User",
	description: "Home page of Random-User-Generator-App",
};

const page = () => {
	return (
		<>
			<section className="grid h-[80dvh] place-items-center py-4">
				<UserCard />
			</section>
		</>
	);
};

export default page;
