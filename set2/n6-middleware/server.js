
const http = require("http");

const PORT = 8002;

let students = [
    { id: 1, name: "Kemerson Fernandez", course: "BSIT", year: 4 },
    { id: 2, name: "Alina Viray", course: "BSCS", year: 3 },
    { id: 3, name: "Andrea Dela Cruz", course: "BSIT", year: 2 }
];

// Middleware 1: Logger
function loggerMiddleware(req, res, next) {
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
    next();
}

// Middleware 2: JSON Content-Type
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Run middleware in order
function runMiddleware(req, res, middlewares, routeHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index];
            index++;
            middleware(req, res, next);
        } else {
            routeHandler(req, res);
        }
    }

    next();
}

// API routes
async function handleRoutes(req, res) {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = url.pathname;

    function send(statusCode, data) {
        res.writeHead(statusCode);
        res.end(JSON.stringify(data));
    }

    async function getBody() {
        let body = "";

        for await (const chunk of req) {
            body += chunk;
        }

        return JSON.parse(body);
    }

    try {
        if (pathname === "/api/students" && req.method === "GET") {
            send(200, students);
        }

        else if (pathname.match(/^\/api\/students\/\d+$/) && req.method === "GET") {
            const id = Number(pathname.split("/")[3]);
            const student = students.find(s => s.id === id);

            if (!student) {
                send(404, { message: "Student not found" });
            } else {
                send(200, student);
            }
        }

        else if (pathname === "/api/students" && req.method === "POST") {
            const data = await getBody();

            const newStudent = {
                id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
                name: data.name,
                course: data.course,
                year: data.year
            };

            students.push(newStudent);
            send(201, newStudent);
        }

        else if (pathname.match(/^\/api\/students\/\d+$/) && req.method === "PUT") {
            const id = Number(pathname.split("/")[3]);
            const student = students.find(s => s.id === id);

            if (!student) {
                send(404, { message: "Student not found" });
            } else {
                const data = await getBody();

                student.name = data.name ?? student.name;
                student.course = data.course ?? student.course;
                student.year = data.year ?? student.year;

                send(200, student);
            }
        }

        else if (pathname.match(/^\/api\/students\/\d+$/) && req.method === "DELETE") {
            const id = Number(pathname.split("/")[3]);
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                send(404, { message: "Student not found" });
            } else {
                const deletedStudent = students.splice(index, 1);

                send(200, {
                    message: "Student deleted successfully",
                    student: deletedStudent[0]
                });
            }
        }

        else {
            send(404, { message: "Route not found" });
        }
    } catch (error) {
        send(400, { message: "Invalid JSON data" });
    }
}

// Create server
const server = http.createServer((req, res) => {
    runMiddleware(
        req,
        res,
        [loggerMiddleware, jsonMiddleware],
        handleRoutes
    );
});

server.listen(PORT, () => {
    console.log(`Student API with Middleware running at http://localhost:${PORT}`);
});
