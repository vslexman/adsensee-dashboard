import { DEMO_USER } from "../data/dummy.js";

export async function findOrCreateUser() {
  return { ...DEMO_USER };
}

export async function findUserById() {
  return { ...DEMO_USER };
}
