// Part 1: Create student object
const student = {
    name: "John Doe",
    age: 21,
    enrolled: true,
    courses: ["JavaScript Basics", "HTML & CSS", "Database Fundamentals"],
    
    // Method to display student info
    displayInfo: function() {
        return `${this.name} is ${this.age} years old and enrolled: ${this.enrolled}`;
    }
};

// Output name and age
console.log("Name:", student.name);
console.log("Age:", student.age);

// Call method
console.log(student.displayInfo());

// Convert object to JSON string
const studentJSON = JSON.stringify(student);
console.log("JSON String:", studentJSON);

// Convert JSON string back to object
const newStudentObject = JSON.parse(studentJSON);
console.log("New Object:", newStudentObject);

// Compare objects
console.log("Objects are same structure:", student.name === newStudentObject.name);

// Object destructuring
const { name, courses } = student;
console.log("Destructured Name:", name);
console.log("Destructured Courses:", courses);

// Array destructuring
const scores = [85, 92, 78, 90];
const [firstScore, secondScore] = scores;
console.log("First Score:", firstScore);
console.log("Second Score:", secondScore);

// Clone student object and add new property
const clonedStudent = { ...student, graduationYear: 2025 };
console.log("Cloned Student:", clonedStudent);

// Merge two arrays
const newCourses = ["Advanced JavaScript", "React Basics"];
const allCourses = [...student.courses, ...newCourses];
console.log("All Courses:", allCourses);

// Add new methods to student object
student.addCourse = function(courseName) {
    this.courses.push(courseName);
    console.log(`${courseName} added.`);
};

student.totalCourses = function() {
    return this.courses.length;
};

// Test methods
student.addCourse("Node.js Fundamentals");
console.log("Total Courses:", student.totalCourses());

// Calculate average score
const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
console.log("Average Score:", averageScore);
