// Lightweight, explainable screening scorer inspired by clinical risk factors
// (HbA1c, Glucose, BMI, Blood Pressure, Age, Pregnancies, Insulin, SkinThickness, Pedigree).
function predictDiabetesRisk(input) {
  const hba1c = Number(input.hba1c ?? 5.7);
  const pregnancies = Number(input.pregnancies ?? 0);
  const glucose = Number(input.glucose ?? 110);
  const bloodPressure = Number(input.bloodPressure ?? 72);
  const skinThickness = Number(input.skinThickness ?? 20);
  const insulin = Number(input.insulin ?? 80);
  const bmi = Number(input.bmi ?? 24.5);
  const pedigree = Number(input.pedigree ?? 0.45);
  const age = Number(input.age ?? 30);

  let score = 0;

  if (hba1c >= 6.5) score += 0.35;
  else if (hba1c >= 5.7) score += 0.2;

  if (glucose >= 126) score += 0.25;
  else if (glucose >= 100) score += 0.12;

  if (bmi >= 30) score += 0.15;
  else if (bmi >= 25) score += 0.08;

  if (age >= 45) score += 0.1;
  if (pedigree >= 0.8) score += 0.08;
  if (bloodPressure >= 90) score += 0.04;
  if (pregnancies >= 3) score += 0.03;
  if (skinThickness > 35 || insulin > 200) score += 0.02;

  const probability = Math.min(0.99, Math.max(0.01, Number(score.toFixed(2))));
  const highRisk = probability >= 0.5;

  return {
    prediction: highRisk ? 1 : 0,
    riskLabel: highRisk ? "Elevated Risk (Screening)" : "Lower Risk (Screening)",
    probability,
    disclaimer:
      "Educational screening only. Not a medical diagnosis—consult a qualified clinician."
  };
}

module.exports = { predictDiabetesRisk };