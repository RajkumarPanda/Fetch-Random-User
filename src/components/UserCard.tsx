"use server";

import { Mail, MapPin, User, VenusAndMars } from "lucide-react";
import { Card, CardContent, CardHeader } from "./shadcnui/card";
import { Separator } from "./shadcnui/separator";
import ky from "ky";
import { ApiResponseType, UserDataType } from "@/lib/types";
import Image from "next/image";

const UserCard = async () => {
	// fetching the userdata from ramdom user api
	const responseData = await ky
		.get("https://randomuser.me/api/", {
			cache: "force-cache",
			next: { tags: ["randomUserApi"] },
		})
		.json<ApiResponseType>();

	console.log(responseData);

	// extract a single user data
	const data = responseData.results[0] as UserDataType;
	console.log(data);

	return (
		<>
			<Card className="min-w-[350px] p-5">
				<CardHeader className="flex flex-col items-center gap-4 p-0">
					<div className="image h-[140px] w-[140px] rounded-full border-2 border-blue-700">
						<Image
							src={data.picture.large}
							alt="user image"
							width={140}
							height={140}
							className="rounded-full"
						/>
					</div>

					<div className="username text-2xl font-bold">
						{data.name.first} {data.name.last}
					</div>
				</CardHeader>

				<Separator />

				<CardContent className="text-md grid grid-cols-1 content-center gap-3 p-0 font-semibold">
					<div className="flex items-center gap-3 break-words">
						<User />
						<span>{data.dob.age} Years</span>
					</div>
					<div className="flex items-center gap-3">
						<VenusAndMars />
						<span>{data.gender}</span>
					</div>

					<div className="flex items-center gap-3">
						<MapPin />
						<span>
							{data.location.city} , {data.location.country}
						</span>
					</div>
					<div className="flex items-center gap-3">
						<Mail />
						<span>{data.email}</span>
					</div>
				</CardContent>
			</Card>
		</>
	);
};

export default UserCard;
