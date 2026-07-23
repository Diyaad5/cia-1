patients.push({ name: "Emma", age: 70 });

let oldest = patients[0];

for (let patient of patients) {
    if (patient.age > oldest.age) {
        oldest = patient;
    }
}

console.log("Oldest Patient:", oldest);