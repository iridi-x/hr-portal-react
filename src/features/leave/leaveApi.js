import { findOne, getAll, insert, update } from "../../mocks/db";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export async function createLeaveRequest(
  userId,
  { type, startDate, endDate, reason },
) {
  await delay(300);
  // YYYY-MM-DD strings sort correctly as plain text
  if (endDate < startDate) {
    throw { message: "End date can't be before the start date." };
  }
  return insert("leave", {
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
  return getAll("leave");
}

export async function getLeaveForUser(userId) {
  await delay(300);
  return getAll("leave").filter((l) => l.userId === userId);
}

export async function setLeaveStatus(id, status, reviewerId) {
  await delay(300);
  const request = findOne("leave", (l) => l.id === id);
  if (request?.status !== "pending") {
    throw { message: "This request was already reviewed." };
  }
  return update("leave", id, {
    status,
    reviewedBy: reviewerId,
    reviewedAt: new Date().toISOString(),
  });
}
