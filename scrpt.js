function countdownTimer() {
    const targetDate = new Date("December 9, 2025 00:00:00").getTime();

    const x = setInterval(function () {
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff < 0) {
            clearInterval(x);
            document.getElementById("countdown").innerHTML = "Happy Birthday, My Love! ❤️";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("countdown").innerHTML =
            `${days} Days : ${hours} Hours : ${minutes} Min : ${seconds} Sec`;
    }, 1000);
}

countdownTimer();
