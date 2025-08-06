const keywordGroups = {
  prizeScam: {
    keywords: [
      { word: "you've won", weight: 5 },
      { word: "claim your prize", weight: 5 },
      { word: "cash reward", weight: 4 },
      { word: "gift card", weight: 3 },
      { word: "congratulations", weight: 2 },
      { word: "lucky draw", weight: 3 }
    ],
    type: "Prize Scam"
  },
    phishing: {
    keywords: [
      { word: "click here", weight: 4 },
      { word: "verify your account", weight: 5 },
      { word: "login to your account", weight: 5 },
      { word: "update your bank", weight: 5 },
      { word: "security alert", weight: 4 },
      { word: "confirm otp", weight: 5 },
      { word: "log in with", weight: 5 },
      { word: "password reset", weight: 5 },
      { word: "update password", weight: 5 },
      { word: "document update", weight: 5 },
      { word: "benefits update", weight: 5 },
      { word: "payslip", weight: 5 },
      { word: "salary update", weight: 5 },
      { word: "policy update", weight: 5 },
      { word: "employee verification", weight: 5 },
      { word: "download pdf", weight: 5 },
      { word: "fake login", weight: 5 },
      { word: "attached document", weight: 5 },

      // NEW ADDITIONS
      { word: "verify now", weight: 5 },
      { word: "secure your account", weight: 5 },
      { word: "confirm your credit card", weight: 5 },
      { word: "account has been compromised", weight: 5 },
      { word: "fake link", weight: 4 },
      { word: "apple purchase", weight: 4 },
      { word: "your apple account", weight: 5 }
    ],
    type: "Phishing Fraud"
  },

  
  loanFraud: {
    keywords: [
      { word: "low interest rate", weight: 3 },
      { word: "fast loan", weight: 4 },
      { word: "instant approval", weight: 4 },
      { word: "loan offer", weight: 3 },
      { word: "bad credit ok", weight: 5 }
    ],
    type: "Loan Fraud"
  },
  investmentScam: {
    keywords: [
      { word: "make money fast", weight: 5 },
      { word: "double your money", weight: 5 },
      { word: "high returns", weight: 4 },
      { word: "limited seats", weight: 3 },
      { word: "crypto investment", weight: 5 }
    ],
    type: "Investment Scam"
  },
  ceoFraud: {
    keywords: [
      { word: "urgent transfer", weight: 5 },
      { word: "funds transfer", weight: 5 },
      { word: "transfer $", weight: 5 },
      { word: "bank transfer", weight: 5 },
      { word: "i am traveling", weight: 4 },
      { word: "spoofed", weight: 5 },
      { word: "impersonating ceo", weight: 5 },
      { word: "wire money", weight: 5 }
    ],
    type: "CEO Fraud (Business Email Compromise)"
  },
  urgency: {
    keywords: [
      { word: "urgent", weight: 3 },
      { word: "act now", weight: 3 },
      { word: "limited time", weight: 3 },
      { word: "offer expires", weight: 3 },
      { word: "action required", weight: 4 }
    ],
    type: "Urgency Tactic"
  }
};

function checkSpam() {
  const emailContent = document.getElementById('emailContent').value.trim().toLowerCase();
  const resultDiv = document.getElementById('result');
  const resultBox = document.getElementById('resultBox');

  if (emailContent === "") {
    resultBox.style.display = "block";
    resultDiv.innerHTML = "⚠️ Please enter something!";
    return;
  }

  let spamScore = 0;
  let detectedTypes = [];

  for (const group in keywordGroups) {
    const { keywords, type } = keywordGroups[group];
    for (const { word, weight } of keywords) {
      if (emailContent.includes(word) || emailContent.indexOf(word) !== -1) {
        spamScore += weight;
        detectedTypes.push(type);
      }
    }
  }

  const uniqueTypes = [...new Set(detectedTypes)];

  resultBox.style.display = "block";

  if (spamScore < 5) {
    resultDiv.innerHTML = `✅ This email seems normal.`;
  } else if (spamScore >= 5 && spamScore < 10) {
    resultDiv.innerHTML = `🤔 This email may be fraud or normal. Please verify carefully.<br>Detected tactics: ${uniqueTypes.join(', ')}`;
  } else {
    resultDiv.innerHTML = `🚨 This email is likely a fraud or scam!<br>Detected types: ${uniqueTypes.join(', ')}`;
  }
}

// Enable pressing Enter to check
const textarea = document.getElementById('emailContent');
textarea.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    checkSpam();
  }
});

document.getElementById('checkButton').addEventListener('click', checkSpam);
