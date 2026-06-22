الاول

// const styodant = [45, 88, 50, 32, 95, 60]
// const passstyodant = styodant.filter(function (styodant) {
//     return styodant >= 60
// })
// console.log(passstyodant);

// const styodantarray = styodant.map(function(styodant){
//     if(styodant>=60){
//         return 'ناجح'
//     }else{
//         return 'راسب'
//     }
// })
// console.log(styodantarray);

// const totalsam = styodant.reduce(function(totalsam , styodant){
//     return totalsam + styodant
// })
//  const totl = totalsam/styodant.length;
//  console.log(totl);

 الثاني 

//  const oldprices =[10, 25, 50, 100]
//   const nawprices= oldprices.map(function(oldprices){
//     return oldprices * 1.15
//   })
//   console.log(nawprices);

   الرابع

// const styodant =['ahmed' , 'Mohamed' , 'sara' , 'ali']
// const cleanstyodn =styodant
// .map(name => name.trim().toLocaleLowerCase())
// .map(name => name.charAt(0).toLocaleUpperCase() + name.slice(1))
// .sort()

// console.log(cleanstyodn);


الخامس
// let alHamsDiplomas = ["دبلوم البرمجة", "التصميم الجرافيكي", "التسويق الرقمي"];


// alHamsDiplomas.unshift("الذكاء الاصطناعي");
// console.log("بعد الإضافة في البداية:", alHamsDiplomas);


// let deletedDiploma = alHamsDiplomas.pop();
// alert(`تم حذف دبلوم: ${deletedDiploma}`); 
// console.log("المصفوفة بعد الحذف:", alHamsDiplomas);


// let hasProgramming = alHamsDiplomas.includes("دبلوم البرمجة");
// console.log("هل دبلوم البرمجة موجود؟", hasProgramming); 

السادس

// const students = [
//     { id: 1, name: "أحمد", track: "برمجة الويب", score: 85 },
//     { id: 2, name: "سارة", track: "التصميم الجرافيكي", score: 92 },
//     { id: 3, name: "علي", track: "برمجة الويب", score: 40 },
//     { id: 4, name: "ليلى", track: "صيانة الهواتف", score: 78 }
// ];


// const webPassingStudents = students.filter(student => student.track === "برمجة الويب" && student.score >= 50);
// console.log("الناجحون في برمجة الويب:", webPassingStudents);


// const studentWithId2 = students.find(student => student.id === 2);
// console.log("بيانات الطالب id: 2 هو:", studentWithId2);


// const creativeStudents = students.map(student => `${student.name} مبدع/ة`);
// console.log("مصفوفة المبدعين:", creativeStudents);


// const totalScores = students.reduce((sum, student) => sum + student.score, 0);
// console.log("مجموع الدرجات:", totalScores);


// const averageScore = totalScores / students.length;
// console.log("متوسط الدرجات الكلي:", averageScore);
