import { db } from "@/db";
import { appointments, patients, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
	const rows = await db
		.select({
			id: appointments.id,
			startTime: appointments.startTime,
			endTime: appointments.endTime,
			status: appointments.status,
			reasonForVisit: appointments.reasonForVisit,
			patientName: patients.name,
			doctorName: users.name,
		})
		.from(appointments)
		.innerJoin(patients, eq(appointments.patientId, patients.id))
		.innerJoin(users, eq(appointments.doctorId, users.id));
	return NextResponse.json(rows);
}
