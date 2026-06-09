

import { Temporal } from "@js-temporal/polyfill";

import {
    calculateGrade,
    type AssessmentItem
} from "./models/assessment.model.js";

import {
    isStudent,
    parseStudent
} from "./models/student.model.js";

import {
    describeEnrollment,
    type EnrollmentStatus
} from "./models/enrollment.model.js";

import {
    describeCourse,
    type CourseStatus
} from "./models/course.model.js";


import {
    renderResponse,
    type ApiResponse
} from "./models/api-response.model.js";

import type { Student } from "./models/student.model.js";

import type { Course } from "./models/course.model.js";


//
// Session 1 - Type Guard Test
//

function processStudent(raw: unknown): void {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";

    console.log(
      `Student ${raw.name} GPA: ${gpaDisplay}`
    );
  }
  else {
    console.error(
      "Invalid student data received"
    );
  }
}

processStudent({
  id: "STU-001",
  name: "Hana",
  gpa: 3.7
});

processStudent(42);

try {
  console.log("\nParsed student:");

  console.log(
    parseStudent({
      id: "STU-001",
      name: "Hana"
    })
  );

  console.log(
    parseStudent({
      id: 42,
      name: "Test"
    })
  );
}
catch (error) {
  console.log("\nParse error:");

  if (error instanceof Error) {
    console.log(error.message);
  }
}

//
// Session 2 - Exercise 4
// Discriminated Union Test
//

const quiz: AssessmentItem = {
  id: "QUIZ-001",
  kind: "quiz",
  title: "SQL Basics",
  correctAnswers: 8,
  totalQuestions: 10
};

const lab: AssessmentItem = {
  id: "LAB-001",
  kind: "lab",
  title: "REST API Project",
  functionalityScore: 85,
  codeQualityScore: 90
};

console.log(
  `\nQuiz grade: ${calculateGrade(quiz)}%`
);

console.log(
  `Lab grade: ${calculateGrade(lab)}%`
);

// Uncomment to test readonly enforcement
// quiz.id = "QUIZ-999";

//
// Exercise 5 - Enrollment Lifecycle
//

const pending: EnrollmentStatus = {
  status: "PENDING",
  requestedAt: Temporal.Now.instant(),
  studentId: "STU-001",
  courseId: "CRS-101"
};

console.log("\nEnrollment Status:");
console.log(describeEnrollment(pending));

//
// Exercise 5 Part B - Course Lifecycle
//

const webDev: CourseStatus = {
  status: "ACTIVE",
  enrolledCount: 28,
  startDate: Temporal.PlainDate.from("2026-09-01")
};

console.log("\nCourse Status:");
console.log(describeCourse(webDev));

//
// Exercise 6 - Generic API Response
//

const studentRes: ApiResponse<Student> = {
  status: "success",
  data: {
    id: "STU-001",
    name: "Dawit Bekele",
    enrollmentDate: Temporal.Now.instant(),
    gpa: 3.4
  },
  fetchedAt: Temporal.Now.instant()
};

console.log(
  renderResponse(
    studentRes,
    (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`
  )
);

const courseListRes: ApiResponse<Course[]> = {
  status: "success",
  data: [
    {
      id: "CRS-101",
      title: "Web Development Fundamentals",
      capacity: 30,
      startDate: Temporal.PlainDate.from(
        "2026-09-01"
      )
    }
  ],
  fetchedAt: Temporal.Now.instant()
};

console.log(
  renderResponse(
    courseListRes,
    (courses) =>
      courses
        .map((c) => c.title)
        .join(", ")
  )
);

//
// Exercise 7 - Temporal Timestamps
//

// 1. Record the exact moment an enrollment is approved (UTC)

const approvedAt = Temporal.Now.instant();

console.log("\n=== Temporal Demo ===");
console.log(`Approved at (UTC): ${approvedAt}`);

// 2. Display in local timezones

const addisTime =
  approvedAt.toZonedDateTimeISO(
    "Africa/Addis_Ababa"
  );

const londonTime =
  approvedAt.toZonedDateTimeISO(
    "Europe/London"
  );

console.log(
  `Addis: ${addisTime.toPlainTime()}`
);

console.log(
  `London: ${londonTime.toPlainTime()}`
);

// 3. Course start date (date only)

const courseStart =
  Temporal.PlainDate.from(
    "2026-09-01"
  );

const today =
  Temporal.Now.plainDateISO();

const daysUntilStart =
  today.until(courseStart)
       .total({ unit: "days" });

console.log(
  `${Math.floor(daysUntilStart)} days until course starts`
);

// 4. Assignment deadline duration

const deadline =
  Temporal.PlainDate.from(
    "2026-12-15"
  );

const remaining =
  today.until(deadline);

console.log(
  `${remaining.total({ unit: "days" })} days until assignment is due`
);