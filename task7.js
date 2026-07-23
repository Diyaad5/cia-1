for (let patient of patients) {
    if (patient.age < 18) {
        continue;
    }
    console.log(patient.name, patient.age);
}