const starfield = document.getElementById("starfield");

if (starfield) {
    const starCtx = starfield.getContext("2d");
    const stars = [];
    const starCount = 140;

    function resizeStarfield() {
        starfield.width = window.innerWidth;
        starfield.height = window.innerHeight;
    }

    function createStars() {
        stars.length = 0;

        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * starfield.width,
                y: Math.random() * starfield.height,
                radius: Math.random() * 1.8 + 0.3,
                speed: Math.random() * 0.6 + 0.15,
                alpha: Math.random() * 0.6 + 0.2
            });
        }
    }

    function drawStars() {
        starCtx.clearRect(0, 0, starfield.width, starfield.height);

        for (const star of stars) {
            star.y += star.speed;

            if (star.y > starfield.height) {
                star.y = -4;
                star.x = Math.random() * starfield.width;
            }

            starCtx.beginPath();
            starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            starCtx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            starCtx.shadowBlur = 10;
            starCtx.shadowColor = "rgba(0, 145, 255, 0.6)";
            starCtx.fill();
        }

        requestAnimationFrame(drawStars);
    }

    resizeStarfield();
    createStars();
    drawStars();

    window.addEventListener("resize", function() {
        resizeStarfield();
        createStars();
    });
}
