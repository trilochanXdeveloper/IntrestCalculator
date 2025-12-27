function calculateCompound() {
 
  const principal = parseFloat(document.getElementById("principal-compound").value);
  const rate = parseFloat(document.getElementById("rate-compound").value);
  const years = parseFloat(document.getElementById("years-compound").value);

  if (principal < 0 || rate < 0 || years < 0) {
      alert('Please enter positive values');
      return;
  }

  // Calculate Compound Interest
  // Formula: A = P(1 + r/n)^(nt)
  // Where: A = final amount, P = principal, r = rate (as decimal), n = compounding frequency, t = time
  // For annual compounding: A = P(1 + r)^t

  const rateDecimal = rate / 100; // Convert percentage to decimal
  const amount = principal * Math.pow(1 + rateDecimal, years);


  // Display the result
  document.getElementById("total-compound").textContent = "₹"+amount.toFixed(2);
}
// Simple Interest Calculator
function calculateSimple() {
    const principal = parseFloat(document.getElementById('principal-simple').value);
    const rate = parseFloat(document.getElementById('rate-simple').value);
    const years = parseFloat(document.getElementById('years-simple').value);
    
    // Validate inputs
    if (isNaN(principal) || isNaN(rate) || isNaN(years)) {
        document.getElementById('total-simple').textContent = '₹0.00';
        return;
    }
    
    if (principal < 0 || rate < 0 || years < 0) {
        alert('Please enter positive values');
        return;
    }
    
    // Calculate Simple Interest
    // Formula: SI = (P × R × T) / 100
    // Where: SI = Intrest amount, P = principal, r = rate, n = compounding frequency, t = time
    const interest = (principal * rate * years) / 100;
    const amount = principal + interest;
    
    document.getElementById('total-simple').textContent ="₹"+amount;
}

