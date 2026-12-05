**Name:** Kemerson D. Fernandez  
**Section:** IV-BSIT-C  
**Course:** ELEC 3 – Node.js

---

## Set 1 Activities

### N1 – Project Setup and Package Management
[Open N1 Folder](set1/n1-setup)

- Create a Node.js project and manage npm packages.
- Install and use dependencies.
- Configure npm scripts.

### N2 – Modular Calculator
[Open N2 Folder](set1/n2-calculator)

- Build a calculator using custom Node.js modules.
- Perform basic arithmetic operations.
- Handle invalid operations and division by zero.

### N3 – File Manager with fs and path
[Open N3 Folder](set1/n3-file-manager)

- Create, read, update, and delete text files.
- Display file information using Node.js `fs` and `path` modules.
- Handle errors when accessing nonexistent files.

---

## How to Run

### N1 – Project Setup and Package Management

```bash
cd set1/n1-setup
npm install
npm start
```

### N2 – Modular Calculator

```bash
cd set1/n2-calculator

node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 4
node index.js average 8 12
```

**Error Handling Tests**

```bash
node index.js divide 12 0
node index.js power 12 8
```

### N3 – File Manager with fs and path

```bash
cd set1/n3-file-manager

node index.js create sample.txt "Hello!"
node index.js read sample.txt
node index.js update sample.txt " Added text."
node index.js list
node index.js delete sample.txt
```

**Error Handling Tests**

```bash
node index.js read missing.txt
node index.js delete missing.txt
```

---

## Screenshots

### N1 – Project Setup and Package Management

**Node.js and npm Version Check**

![N1 Versions](set1/n1-setup/screenshots/n1_versions.png)

**Package JSON Configuration**

![N1 Package JSON](set1/n1-setup/screenshots/n1_package_json.png)

**Successful npm Start Output**

![N1 Output](set1/n1-setup/screenshots/n1_output.png)

---

### N2 – Modular Calculator

**Calculator Output**

![N2 Calculator Output](set1/n2-calculator/screenshots/n2_calculator_output.png)

**Error Handling**

![N2 Error Handling](set1/n2-calculator/screenshots/n2_error_handling.png)

---

### N3 – File Manager with fs and path

**Create Files**

![N3 Create](set1/n3-file-manager/screenshots/n3_create.png)

**Read File**

![N3 Read](set1/n3-file-manager/screenshots/n3_read.png)

**Update File**

![N3 Update](set1/n3-file-manager/screenshots/n3_update.png)

**Delete File**

![N3 Delete](set1/n3-file-manager/screenshots/n3_delete.png)

**List Files**

![N3 List](set1/n3-file-manager/screenshots/n3_list.png)

**Error Handling**

![N3 Error Handling](set1/n3-file-manager/screenshots/n3_error_handling.png)

---

## Set 2 Activities

### N4 – Basic HTTP Server

[Open N4 Folder](set2/n4-server)

- Create a basic HTTP server using Node.js built-in HTTP module.
- Handle Home, About, and Contact routes.
- Display a 404 error for unknown routes.
- Use appropriate HTTP status codes and Content-Type headers.

### How to Run N4

```bash
cd set2/n4-server
node server.js

### N5 – REST-style API

[Open N5 Folder](set2/n5-api)

- Create a REST-style API using Node.js built-in HTTP module.
- Manage student records using an array.
- Implement GET, POST, PUT, and DELETE methods.
- Return JSON responses with appropriate HTTP status codes.

### How to Run N5

```bash
cd set2/n5-api
node server.js
```

Server URL: `http://localhost:8001`

### N5 API Endpoints

| Method | Endpoint            | Description       |
|--------|---------------------|-------------------|
| GET    | `/api/students`     | Get all students  |
| GET    | `/api/students/:id` | Get student by ID |
| POST   | `/api/students`     | Add a student     |
| PUT    | `/api/students/:id` | Update a student  |
| DELETE | `/api/students/:id` | Delete a student  |

### N5 Screenshots

![N5 Terminal Tests](set2/n5-api/screenshots/N5_Terminal_Tests.png)

![N5 Get All Students](set2/n5-api/screenshots/N5_GET_All_Students.png)

![N5 Get Student By ID](set2/n5-api/screenshots/N5_GET_Student_By_ID.png)