const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

function renderTemplate(res, viewName, data) {
  const filePath = path.join(__dirname, "views", viewName);
  
  fs.readFile(filePath, "utf8", (err, templateData) => {
    if (err) {
      res.statusCode = 500;
      res.end("Error interno del servidor");
      return;
    }
    const template = handlebars.compile(templateData);
    const html = template(data);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(html);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    renderTemplate(res, "home.hbs", {
      title: "Servidor con Handlebars 🚀",
      welcomeMessage: "Bienvenido al laboratorio de Node.js",
      day: new Date().toLocaleDateString("es-PE"),
      students: ["Ana", "Luis", "Pedro", "María"]
    });

  } else if (req.url === "/about") {
    renderTemplate(res, "about.hbs", {
      course: "Desarrollo de Aplicaciones Web Avanzado",
      professor: "Coello",
      date: new Date().toLocaleDateString("es-PE")
    });

  } else if (req.url === "/students") {
    const studentsData = [
      { name: "Ana", grade: 18, destacado: true },
      { name: "Luis", grade: 14, destacado: false },
      { name: "Pedro", grade: 16, destacado: true },
      { name: "María", grade: 12, destacado: false }
    ];
    
    renderTemplate(res, "students.hbs", { students: studentsData });

  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});