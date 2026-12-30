/** The slug identifies the room object. A task can own its preparation list. */
interface ArrivalStop {
  id: string;
  slug: string;
  task?: string;
  documents: string[];
}

export const arrivalStops: ArrivalStop[] = [
  {
    id: "housing",
    slug: "find-apartment-munich",
    task: "rental-application",
    documents: ["cover-letter", "job-or-enrolment"],
  },
  {
    id: "insurance",
    slug: "student-health-insurance",
    documents: ["passport", "admission", "address"],
  },
  {
    id: "registration",
    slug: "anmeldung-city-registration",
    task: "register-address",
    documents: ["valid-id", "wohnungsgeberbestaetigung"],
  },
  {
    id: "banking",
    slug: "essential-apps-munich",
    task: "banking-and-transfers",
    documents: ["passport", "registration"],
  },
  {
    id: "university",
    slug: "student-life-munich",
    task: "university-enrollment",
    documents: ["admission", "certificates", "fee"],
  },
  {
    id: "permit",
    slug: "residence-permit-students",
    task: "student-permit-first-application",
    documents: ["passport", "admission", "health-insurance"],
  },
  { id: "post", slug: "letters-contracts-scams", documents: ["letters", "contracts"] },
];
