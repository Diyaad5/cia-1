patients.pop();   // Removes last patient

patients.sort((a, b) => a.age - b.age);

console.log("Sorted Patients:");
console.log(patients);