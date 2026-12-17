"use client";

import { useQuery } from "@tanstack/react-query";

type AppointmentRows = {
	id: number;
	doctorName: string;
	patientName: string;
	status: string;
	reasonForVisit: string;
	startTime: string;
	endTime: string;
};

function AppointmentsTable() {
	///// fetching Appointments
	const { data } = useQuery({
		queryKey: ["appointments"],
		queryFn: async () => {
			const res = await fetch("http://localhost:3000/api/appointments");
			if (!res.ok) throw new Error("failed to fetch Appointments");

			return res.json();
		},
	});
	console.log(data);
	return (
		<div>
			{data?.map((appointment: AppointmentRows) => {
				return (
					<ul key={appointment.id}>
						{Object.entries(appointment).map(([name, role]) => {
							return (
								<li key={name}>
									{name} :{" "}
									{name === "startTime" || name === "endTime"
										? new Date(role).toLocaleString()
										: role}
								</li>
							);
						})}
					</ul>
				);
			})}
		</div>
	);
}

export default AppointmentsTable;
