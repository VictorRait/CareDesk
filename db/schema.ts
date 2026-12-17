import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
	id: serial("id").primaryKey(),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	role: text("role").$type<"receptionist" | "doctor">().notNull(),
	createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const patients = pgTable("patients", {
	id: serial("id").primaryKey(),
	name: text("name").notNull(),
	email: text("email").notNull().unique(),
	phone: text("phone").notNull(),
	age: integer("age").notNull(),
	allergies: text("allergies"),
});

export const appointments = pgTable("appointments", {
	id: serial("id").primaryKey(),
	patientId: integer("patient_id")
		.references(() => patients.id)
		.notNull(),
	doctorId: integer("doctor_id")
		.references(() => users.id)
		.notNull(),
	startTime: timestamp("start_time").notNull(),
	endTime: timestamp("end_time").notNull(),
	status: text("status")
		.$type<"waiting" | "in-consultation" | "completed">()
		.default("waiting"),
	reasonForVisit: text("reason_for_visit").notNull(),
	vitals: text("vitals"),
});

export const clinicalNotes = pgTable("clinical_notes", {
	id: serial("id").primaryKey(),
	appointmentId: integer("appointment_id")
		.references(() => appointments.id)
		.notNull(),
	doctorId: integer("doctor_id")
		.references(() => users.id)
		.notNull(),
	diagnosis: text("diagnosis").notNull(),
	prescription: text("prescription").notNull(),
	notes: text("notes"),
});
