import { getAll, insert, update } from "../../mocks/db";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function createLeaveRequest(
  userId,
  { type, startDate, endDate, reason },
) {
  await delay(300);
  insert("leave", {
    userId,
    type,
    startDate,
    endDate,
    reason,
    status: "pending",
    createdAt: new Date().toISOString(),
  });
}

export async function getAllLeaveRequest() {
  await delay(300);
  return getAll("Leave");
}

export async function getLeaveForUser(userId) {
  await delay(300);
  return getAll("leave").filter((l) => l.userId === userId);
}

export async function setLeaveStatus(id, status, reviewerId) {
  await delay(300);
  return update("leave", id, { status, reviewedBy: reviewerId });
}
