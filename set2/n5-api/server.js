
const http = require("http");

const PORT = 8001;

let students = [
    { id: 1, name: "Kemerson D. Fernandez", course: "BSIT", year: 4 },
    { id: 2, name: "Andrea G. Dela Cruz", course: "BSCS", year: 3 },
    { id: 3, name: "Alina E. Viray", course: "BSIT", year: 2 }
];

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = url.pathname;

    res.setHeader("Content-Type", "application/json");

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
});

server.listen(PORT, () => {
    console.log(`Student API running at http://localhost:${PORT}`);
});
