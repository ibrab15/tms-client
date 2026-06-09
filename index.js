"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student_model_js_1 = require("./models/student.model.js");
// Type Guard Example
function processStudent(raw) {
    if ((0, student_model_js_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
// Valid student
processStudent({
    id: "STU-001",
    name: "Hana",
    gpa: 3.7
});
// Invalid data
processStudent(42);
console.log("\n--- Parse Student Tests ---");
// Valid parse
const student = (0, student_model_js_1.parseStudent)({
    id: "STU-001",
    name: "Hana"
});
console.log(student);
// Invalid parse
try {
    (0, student_model_js_1.parseStudent)({
        id: 42,
        name: "Test"
    });
}
catch (error) {
    if (error instanceof Error) {
        console.error(error.message);
    }
}
