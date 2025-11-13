// Function Name Must be resultReport()
function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }

    let totalScore = 0;
    let passedCount = 0;
    let failedCount = 0;

for (const mark of marks) {
        if (typeof mark !== "number" || mark < 0 || mark > 100) {
            return "Invalid";
        }

        totalScore += mark;

        if (mark >= 40) {
            passedCount++;
        } else {
            failedCount++;
        }
    }

    const numberOfSubjects = marks.length;

    let averageScore = 0;
    if (numberOfSubjects > 0) {
        averageScore = totalScore / numberOfSubjects;
    }
    const roundedFinalScore = Math.round(averageScore);
    return {
        finalScore: roundedFinalScore,
        pass: passedCount,
        fail: failedCount
    };
}

const student1Marks = [45, 67, 89, 90, 23, 33, 32, 78, 56, 49];
const student1MarksReport = resultReport(student1Marks);

console.log(student1MarksReport);