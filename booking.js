
// عناصر الصفحة
const bookingDate = document.getElementById("bookingDate");
const timeSlots = document.querySelectorAll(".time-slot");

const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");

const confirmBooking = document.getElementById("confirmBooking");

// سعر الملعب
const pitchPrice = 500;
const serviceFee = pitchPrice * 0.05;
const totalPrice = pitchPrice + serviceFee;

// تحديد أقل تاريخ وهو اليوم
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// اختيار التاريخ
bookingDate.addEventListener("change", function() {
    const selectedDate = new Date(this.value + "T00:00:00");

    if (this.value) {
        summaryDate.textContent =
            selectedDate.toLocaleDateString("ar-EG");
    } else {
        summaryDate.textContent = "لم يتم الاختيار";
    }
});

// اختيار الميعاد
timeSlots.forEach(function(button) {

    button.addEventListener("click", function() {

        timeSlots.forEach(function(slot) {
            slot.classList.remove("active");
        });

        button.classList.add("active");

        summaryTime.textContent = button.textContent;

    });

});

// تأكيد الحجز
confirmBooking.addEventListener("click", function() {

    const selectedDate = bookingDate.value;
    const selectedTime = summaryTime.textContent;

    if (!selectedDate) {
        alert("من فضلك اختار يوم الحجز");
        return;
    }

    if (selectedTime === "لم يتم الاختيار") {
        alert("من فضلك اختار ميعاد الحجز");
        return;
    }

    alert(
        "تم اختيار بيانات الحجز بنجاح ⚽\n" +
        "التاريخ: " + summaryDate.textContent +
        "\nالميعاد: " + selectedTime +
        "\nالإجمالي: " + totalPrice + " جنيه"
    );

});
