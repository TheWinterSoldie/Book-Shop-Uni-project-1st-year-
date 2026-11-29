document.getElementById("payButton").addEventListener("click", async function(event)
{
    //Prevent page refresh
    event.preventDefault();
    //Get user input values
    const cardNumber = document.getElementById("CardNumber").value;
    const expMonth = parseInt(document.getElementById("ExpMonth").value);
    const expYear = parseInt(document.getElementById("ExpYear").value);
    const cvv = document.getElementById("CVV").value;
    const message = document.getElementById("message");
    //MasterCard regex:
    //Starts with 51-55 and contains exactly 16 digits
    const mastercardRegex = /^5[1-5][0-9]{14}$/;
    //CVV regex:
    //3 or 4 digits
    const cvvRegex = /^[0-9]{3,4}$/;
    //Current date for expiry validation
    const today = new Date();
    const currentMonth = today.getMonth() + 1;
    const currentYear = today.getFullYear();
    //Validate card number
    if (!mastercardRegex.test(cardNumber))
    {
        message.textContent = "Invalid MasterCard number. Must start with 51-55 and contain 16 digits.";
        return;
    }
    //Validate expiry date
    if ( expYear < currentYear || (expYear === currentYear && expMonth < currentMonth))
    {
        message.textContent = "Card has expired.";
        return;
    }
    //Validate CVV
    if (!cvvRegex.test(cvv))
    {
        message.textContent = "Invalid CVV code. Must be 3 or 4 digits.";
        return;
    }
    //Build JSON object for server
    const paymentData =
    {
        master_card: parseInt(cardNumber),
        exp_year: expYear,
        exp_month: expMonth,
        cvv_code: cvv
    };
    //Send POST request to server
    const response = await fetch("https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard",             
        {
            method: "POST",
            headers:
            {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(paymentData)
        }
    );
     //Convert server response to JSON
    const result = await response.json();
    //Check for successful response
    if (response.ok)
    {
        //Save last 4 digits for success page
        sessionStorage.setItem("last4Digits", cardNumber.slice(-4));
        //Redirect to success page
        window.location.href = "success.html";
    }
    else
    {
        message.textContent = "Payment failed.";
    }
});