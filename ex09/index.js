const getStudentSummary = (student) => {
  let sum = 0;
  let avg = 0;
  let { listMonHoc } = student;

  listMonHoc.forEach((monHoc) => {
    sum += monHoc.score;
  });
  avg = +(sum / listMonHoc.length).toFixed(2);

  let rank = "";
  if (avg >= 8.5) {
    rank = "Học sinh giỏi";
  } else if (avg >= 7) {
    rank = "Học sinh khá";
  } else if (avg >= 5) {
    rank = "Học sinh trung bình";
  } else {
    rank = "Học sinh yếu";
  }

  let best = listMonHoc[0];
  let worst = listMonHoc[0];

  listMonHoc.forEach((monHoc) => {
    if (monHoc.score > best.score) {
      best = monHoc;
    }
    if (monHoc.score < worst.score) {
      worst = monHoc;
    }
  });

  console.log(`
    ${student.name} is ${student.age} years old.
    Average score: ${student.avg} -> ${rank}
    Best subject: ${best.subject} (${best.score})
    Weakness subject: ${worst.subject} (${worst.score})
    `);
};

const student = {
  name: "Dev",
  age: 20,
  listMonHoc: [
    { subject: "Math", score: 9 },
    { subject: "English", score: 7.5 },
    { subject: "Physics", score: 6 },
    { subject: "Literature", score: 8.5 },
  ],
};

getStudentSummary(student);
