# DHCP - Diabetes Health Care Programme

An educational screening, risk assessment, and AI-assisted wellness guidance platform for diabetes health literacy.

## Features
- **Diabetes Screening Risk Check**: Instant screening risk analysis (HbA1c, Glucose, BMI, Blood Pressure, Age) based on clinically derived screening thresholds.
- **Capsule AI Chat**: Conversational health educator powered by Google's Gemini API (`gemini-3.5-flash-lite`) providing lifestyle guidance and educational health support.
- **Lightweight ML Scoring Module**: Local explainable screening algorithm (`ml/riskModel.js`).
- **Responsive UI**: Built with modern semantic HTML5, CSS variables, and native Fetch API.

---

## Tech Stack
- **Frontend**: HTML5, Custom CSS3, Vanilla JS
- **Backend**: Node.js, Express
- **AI / ML**: `@google/genai` (Gemini API), custom rule-based clinical scoring module
- **Environment**: `dotenv`

---

## Installation & Local Development

1. **Clone the repository**:
   ```bash
   git clone [https://github.com/divyanshidivyanshi/dhcp-js-website.git](https://github.com/divyanshidivyanshi/dhcp-js-website.git)
   cd dhcp-js-website