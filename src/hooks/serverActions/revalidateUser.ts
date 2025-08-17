"use server";

import { revalidateTag } from "next/cache";

// refetch a new user by revalidate the tagname
const revalidateUser = async () => {
	//
	revalidateTag("randomUserApi");
};

export default revalidateUser;
