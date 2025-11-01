import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    todos: defineTable({
        text: v.string(),
        completed: v.boolean(),
        // Optional: add created time for better sorting
        created: v.number(),
    }),
});