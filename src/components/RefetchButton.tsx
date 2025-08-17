"use client";

import { Button } from "./shadcnui/button";

const RefetchButton = () => {
	return (
		<>
			<Button
				size={"lg"}
				variant={"primary"}
				className="cursor-pointer">
				Refetch
			</Button>
		</>
	);
};

export default RefetchButton;
