import { isStudent, parseStudent } from "./models/student.model.js";

// Type Guard Example
function processStudent(raw: unknown) {
    if (isStudent(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    } else {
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
const student = parseStudent({
    id: "STU-001",
    name: "Hana"
});

console.log(student);

// Invalid parse
try {
    parseStudent({
        id: 42,
        name: "Test"
    });
}
catch (error) {
    if (error instanceof Error) {
        console.error(error.message);
    }
}