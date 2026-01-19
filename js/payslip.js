function calculate() {
  const basic = Number(document.getElementById("basic").value || 0);
  const incentive = Number(document.getElementById("incentive").value || 0);
  const tax = Number(document.getElementById("tax").value || 0);

  const gross = basic + incentive;
  const net = gross - tax;

  document.getElementById("gross").innerText = `₹ ${gross.toLocaleString()}`;
  document.getElementById("deduction").innerText = `₹ ${tax.toLocaleString()}`;
  document.getElementById("net").innerText = `₹ ${net.toLocaleString()}`;

  document.getElementById("amountWords").innerText = numberToWords(net);
}

function numberToWords(num) {
  if (num === 0) return "Indian Rupee Zero Only";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function convert(n) {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    if (n < 1000) return ones[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + convert(n % 100) : "");
    if (n < 100000) return convert(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + convert(n % 1000) : "");
    if (n < 10000000) return convert(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + convert(n % 100000) : "");
    return convert(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + convert(n % 10000000) : "");
  }
  return "Indian Rupee " + convert(num) + " Only";
}

document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", calculate);
});

function generatePayslip() {
  // Ensure we capture current values
  const payslipData = {
    empName: document.getElementById("empName").value || "N/A",
    empId: document.getElementById("empId").value || "N/A",
    payPeriod: document.getElementById("payPeriod").value || "N/A",
    paidDays: document.getElementById("paidDays").value || "0",
    lossDays: document.getElementById("lossDays").value || "0",
    paymentDate: document.getElementById("paymentDate").value || "N/A",
    basic: Number(document.getElementById("basic").value || 0),
    incentive: Number(document.getElementById("incentive").value || 0),
    tax: Number(document.getElementById("tax").value || 0)
  };

  payslipData.gross = payslipData.basic + payslipData.incentive;
  payslipData.net = payslipData.gross - payslipData.tax;
  payslipData.words = numberToWords(payslipData.net);

  localStorage.setItem("payslipData", JSON.stringify(payslipData));
  window.location.href = "payslip-view.html";
}

calculate();