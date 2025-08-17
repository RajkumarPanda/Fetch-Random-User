"use client";

import { useState } from "react";
import { Button } from "./shadcnui/button";
import revalidateUser from "@/hooks/serverActions/revalidateUser";
import { fakeDelay } from "@/hooks/fakeDelay";
import { Loader } from "lucide-react";

const RefetchButton = () => {
	// state to track the clich event
	const [isClicked, setIsClicked] = useState<boolean>(false);

	const refetchButtonHandler = async () => {
		try {
			setIsClicked(true);

			// delaying the function execution
			await fakeDelay(1500);

			//revalidate the user data
			await revalidateUser();

			setIsClicked(false);
		} catch (error) {
			console.log(error);
		}
	};

	return (
		<>
			<Button
				size={"lg"}
				variant={"primary"}
				className="cursor-pointer"
				onClick={refetchButtonHandler}
				disabled={isClicked}>
				{isClicked ? (
					<>
						<span>Refetching</span>
						<Loader className="animate-spin" />
					</>
				) : (
					"Refetch"
				)}
			</Button>
		</>
	);
};

export default RefetchButton;
