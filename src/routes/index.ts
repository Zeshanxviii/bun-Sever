import type { BunRequest } from "bun";
import { adminRoute } from "../modules/user/admin/routes/adminRoute";

export const routes = {

    "/users/:id": (req: BunRequest<"/users/:id">) => {
        return new Response(`Hello User ${req.params.id}!`);
    },

    "/api/posts": {
        GET: () => new Response("List posts"),
        POST: async (req: BunRequest) => {
            const body = await req.json() || {};
            return Response.json({ created: true, ...body });
        },
    },


    "/api/*": Response.json({ message: "Not found" }, { status: 404 }),


    "/blog/hello": Response.redirect("/blog/hello/world"),


    "/favicon.ico": Bun.file("./favicon.ico"),
    ...adminRoute
}