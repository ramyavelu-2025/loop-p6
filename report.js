const students = [
      {
        name: "Arjun",
        age: 15,
        marks: { Math: 85, Science: 78, English: 92 },
        isPresent: true
      },
      {
        name: "Priya",
        age: 14,
        marks: { Math: 0, Science: 0, English: 0 },
        isPresent: true
      },
      {
        name: "Rahul",
        age: 16,
        marks: { Math: 65, Science: 70, English: 60 },
        isPresent: false
      }
    ];

    const subjects = ["Math", "Science", "English"];
    let report = '';

    // 1. for loop to iterate over students
    for (let i = 0; i < students.length; i++) {
      const student = students[i];

      // 6. continue to skip absent students
      if (!student.isPresent) {
        report += `🚫 ${student.name} is absent. Skipping...\n\n`;
        continue;
      }

      report += `👤 Student ${i + 1}:\n`;

      // 4. for...in loop to print student properties
      for (let key in student) {
        if (key !== 'marks') {
          report += `   ${key}: ${student[key]}\n`;
        }
      }

      // 2. while loop to calculate average
      let total = 0, count = 0;
      while (count < subjects.length) {
        total += student.marks[subjects[count]];
        count++;
      }
      const average = total / subjects.length;
      report += `   Average Marks: ${average.toFixed(2)}\n`;

      // 5. for...of loop to print subject-wise marks
      report += `   Subject Marks:\n`;
      for (let subject of subjects) {
        report += `     ${subject}: ${student.marks[subject]}\n`;
      }

      // 7. break if student failed all subjects
      const allZero = subjects.every(sub => student.marks[sub] === 0);
      if (allZero) {
        report += `❌ ${student.name} failed all subjects. Stopping report.\n`;
        break;
      }

      // 3. do...while loop to print summary at least once
      let printed = false;
      do {
        report += `📌 Summary: ${student.name} scored ${average.toFixed(2)} on average.\n\n`;
        printed = true;
      } while (!printed);
    }

    document.getElementById('output').innerText = report;