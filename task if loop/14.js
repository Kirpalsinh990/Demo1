let checkIn = "09:15";
let approvedLeave = false;

if (approvedLeave == true) {
    console.log("On Leave");
} else if (checkIn == "") {
    console.log("Absent");
} else if (checkIn <= "09:30") {
    console.log("On Time");
} else {
    console.log("Late");
}