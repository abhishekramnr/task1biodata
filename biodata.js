const Name = document.getElementById("name");
const Dob = document.getElementById("dob");
const Gender = document.getElementById("gender");
const Email = document.getElementById("email");
const Phone = document.getElementById("phone");
const Address = document.getElementById("address");
const Nationality = document.getElementById("nationality");
const MaritalStatus = document.getElementById("maritalStatus");
const Photo = document.getElementById("photo");
const SubmitBtn = document.getElementById("submitBtn");
const ResetBtn = document.getElementById("resetBtn");

let validateForm = () => {
    if (Name.value === "" || /\d/.test(Name.value)) {
        alert("Please enter a valid name (letters only).");
        return false;
    }
    if (Dob.value === "") {
        alert("Please enter a valid date of birth.");
        return false;
    }
    if (Email.value === "" || !/\S+@\S+\.\S+/.test(Email.value)) {
        alert("Please enter a valid email address.");
        return false;
    }
    if (Phone.value === "" || !/^\d{10}$/.test(Phone.value)) {
        alert("Please enter a valid 10-digit phone number.");
        return false;
    }
    if (Address.value === "") {
        alert("Please enter your address.");
        return false;
    }
    if (Nationality.value === "") {
        alert("Please select your nationality.");
        return false;
    }
    if (MaritalStatus.value === "") {
        alert("Please select your marital status.");
        return false;
    }
    // Add more validation rules as needed
    return true;
};