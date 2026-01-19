const data = JSON.parse(localStorage.getItem("payslipData"));

if (data) {
    // Fill text and labels
    document.getElementById("vEmpName").innerText = data.empName;
    document.getElementById("vSignName").innerText = data.empName; // Sync signature name
    document.getElementById("vEmpId").innerText = data.empId;
    document.getElementById("vPayPeriod").innerText = data.payPeriod;
    document.getElementById("vPaidDays").innerText = data.paidDays;
    document.getElementById("vLossDays").innerText = data.lossDays;
    document.getElementById("vPaymentDate").innerText = data.paymentDate;

    // Numeric formatting helper (Indian style: ₹ 18,000)
    const formatCurrency = (val) => Number(val).toLocaleString('en-IN');

    document.getElementById("vBasic").innerText = formatCurrency(data.basic);
    document.getElementById("vIncentive").innerText = formatCurrency(data.incentive);
    document.getElementById("vGross").innerText = formatCurrency(data.gross);
    document.getElementById("vTax").innerText = formatCurrency(data.tax);
    document.getElementById("vDeduction").innerText = formatCurrency(data.tax);
    document.getElementById("vNet").innerText = formatCurrency(data.net);
    document.getElementById("vWords").innerText = data.words;
}

// PDF Generation Logic
function downloadPDF() {
    const element = document.getElementById("payslip");
    const options = {
        margin: [10, 5, 10, 5],
        filename: `Payslip_${data ? data.empName : 'Vetri_IT'}.pdf`,
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 3, useCORS: true, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(element).save();
}