import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export interface RegistrationData {
  firstName: string;
  lastName: string;
  whatsapp: string;
  email: string;
  designation: string;
}

export interface RegistrationRecord extends RegistrationData {
  courseName: string;
  coursePrice: number;
  currency: string;
  status: "payment_pending" | "payment_completed" | "payment_failed";
  createdAt: ReturnType<typeof serverTimestamp>;
}

const COLLECTION_NAME = "enterprise_ai_registrations";

/**
 * Creates a new course registration record in Firestore
 * @param data - Registration form data
 * @returns The document ID of the created registration
 */
export async function createRegistration(data: RegistrationData): Promise<string> {
  const registrationRecord: RegistrationRecord = {
    firstName: data.firstName,
    lastName: data.lastName,
    whatsapp: data.whatsapp,
    email: data.email,
    designation: data.designation,
    courseName: "Enterprise Generative AI",
    coursePrice: 40000,
    currency: "INR",
    status: "payment_pending",
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, COLLECTION_NAME), registrationRecord);
  
  return docRef.id;
}

/**
 * Updates the status of a registration (for future payment integration)
 */
export async function updateRegistrationStatus(
  _docId: string,
  _status: RegistrationRecord["status"]
): Promise<void> {
  // Will be implemented when payment logic is added
  throw new Error("Not implemented yet");
}
