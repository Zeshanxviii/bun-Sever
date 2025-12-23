import { routes } from "./routes";

const server = Bun.serve({
    routes,
    fetch(req) {
        return new Response("Not Found", { status: 404 });
    },
});

console.log(`Server running at ${server.url}`);