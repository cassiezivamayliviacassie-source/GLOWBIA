// DATA LOCAL STORAGE

let users = JSON.parse(localStorage.getItem("glowbiaUsers")) || [];

let bookings = JSON.parse(localStorage.getItem("glowbiaBookings")) || [];

let currentUser = JSON.parse(localStorage.getItem("glowbiaCurrentUser"));


// LOGIN POPUP

function openLogin() {
    document.getElementById("loginPopup").classList.remove("hidden");
}

function closeLogin() {
    document.getElementById("loginPopup").classList.add("hidden");
}


// REGISTER POPUP

function showRegister() {
    closeLogin();
    document.getElementById("registerPopup").classList.remove("hidden");
}

function closeRegister() {
    document.getElementById("registerPopup").classList.add("hidden");
}

function showLogin() {
    closeRegister();
    openLogin();
}


// REGISTER

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim().toLowerCase();
    let password = document.getElementById("registerPassword").value;

    if (users.some(user => user.email === email)) {
        alert("Email sudah terdaftar!");
        return;
    }

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("glowbiaUsers", JSON.stringify(users));

    alert("Register berhasil! Silakan login.");

    document.getElementById("registerForm").reset();

    showLogin();

});


// LOGIN

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim().toLowerCase();
    let password = document.getElementById("loginPassword").value;

    let user = users.find(user =>
        user.email === email && user.password === password
    );

    if (!user) {
        alert("Email atau password salah!");
        return;
    }

    currentUser = user;

    localStorage.setItem("glowbiaCurrentUser", JSON.stringify(user));

    closeLogin();

    alert("Login berhasil! Selamat datang di GLOWBIA.");

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

    displayBookings();

});


// PILIH LAYANAN DARI KARTU

function bookService(serviceName) {

    document.getElementById("service").value = serviceName;

    if (!currentUser) {
        openLogin();
        alert("Silakan login terlebih dahulu untuk melakukan booking.");
        return;
    }

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("customerName").value = currentUser.name;
    document.getElementById("customerEmail").value = currentUser.email;

}


// BOOKING

document.getElementById("bookingForm").addEventListener("submit", function(e) {

    e.preventDefault();

    if (!currentUser) {
        alert("Silakan login terlebih dahulu!");
        openLogin();
        return;
    }

    let name = document.getElementById("customerName").value;
    let email = document.getElementById("customerEmail").value;
    let phone = document.getElementById("phone").value;
    let service = document.getElementById("service").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    if (email.toLowerCase() !== currentUser.email) {
        alert("Gunakan email akun yang sedang login.");
        return;
    }

    let selectedDate = new Date(date + "T00:00:00");
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Tanggal appointment tidak boleh di masa lalu.");
        return;
    }

    let newBooking = {
        id: Date.now(),
        name: name,
        email: email,
        phone: phone,
        service: service,
        date: date,
        time: time
    };

    bookings.push(newBooking);

    localStorage.setItem("glowbiaBookings", JSON.stringify(bookings));

    alert("Appointment berhasil dibuat! Terima kasih telah memilih GLOWBIA.");

    document.getElementById("bookingForm").reset();

    displayBookings();

    document.getElementById("history").scrollIntoView({
        behavior: "smooth"
    });

});


// RIWAYAT BOOKING

function displayBookings() {

    let history = document.getElementById("bookingHistory");

    if (!currentUser) {
        history.innerHTML = "<p>Please login to see your appointments.</p>";
        return;
    }

    let myBookings = bookings.filter(booking =>
        booking.email === currentUser.email
    );

    if (myBookings.length === 0) {
        history.innerHTML = "<p>You don't have any appointments yet.</p>";
        return;
    }

    history.innerHTML = "";

    myBookings.forEach(booking => {

        let item = document.createElement("div");
        item.className = "booking-item";

        let title = document.createElement("h3");
        title.textContent = booking.service;

        let name = document.createElement("p");
        name.textContent = "Name: " + booking.name;

        let date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        let time = document.createElement("p");
        time.textContent = "Time: " + booking.time;

        let cancel = document.createElement("button");
        cancel.className = "cancel-button";
        cancel.textContent = "Cancel Appointment";

        cancel.addEventListener("click", function() {
            cancelBooking(booking.id);
        });

        item.append(title, name, date, time, cancel);
        history.appendChild(item);

    });

}


// CANCEL BOOKING

function cancelBooking(id) {

    let confirmCancel = confirm("Are you sure you want to cancel this appointment?");

    if (!confirmCancel) return;

    bookings = bookings.filter(booking => booking.id !== id);

    localStorage.setItem("glowbiaBookings", JSON.stringify(bookings));

    displayBookings();

    alert("Appointment berhasil dibatalkan.");

}


// LOGOUT

function logout() {

    localStorage.removeItem("glowbiaCurrentUser");

    currentUser = null;

    displayBookings();

    alert("Kamu berhasil logout.");
}


// CEK TANGGAL APPOINTMENT

let dateInput = document.getElementById("date");

let today = new Date();
let localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;


// SAAT WEBSITE DIBUKA

window.addEventListener("load", function() {

    currentUser = JSON.parse(localStorage.getItem("glowbiaCurrentUser"));

    displayBookings();

});