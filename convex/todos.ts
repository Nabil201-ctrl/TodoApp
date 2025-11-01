import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const list = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db
            .query("todos")
            .order("desc")
            .collect();
    },
});

export const create = mutation({
    args: {
        text: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("todos", {
            text: args.text,
            completed: false,
            created: Date.now(),
        });
    },
});

export const toggle = mutation({
    args: {
        id: v.id("todos"),
    },
    handler: async (ctx, args) => {
        const todo = await ctx.db.get(args.id);
        if (!todo) {
            throw new Error("Todo not found");
        }
        await ctx.db.patch(args.id, {
            completed: !todo.completed,
        });
    },
});

export const remove = mutation({
    args: {
        id: v.id("todos"),
    },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});

export const clearCompleted = mutation({
    args: {},
    handler: async (ctx) => {
        const completedTodos = await ctx.db
            .query("todos")
            .filter((q) => q.eq(q.field("completed"), true))
            .collect();

        await Promise.all(
            completedTodos.map((todo) => ctx.db.delete(todo._id))
        );
    },
});