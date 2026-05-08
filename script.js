function PongGame(canvas) {
    const FRAMES_PER_SECOND = 60;
    const FRAME_RATE_ADJUST = 30 / FRAMES_PER_SECOND;

    const WINNING_SCORE = 10;
    const PADDLE_THICKNESS = 10;
    const PADDLE_HEIGHT = 100;
    const COMPUTER_MOVE_SPEED = 6 * FRAME_RATE_ADJUST;

    var canvasContext = canvas.getContext('2d');

    var ballX = 100, ballY = 100;
    var ballSpeedX = 10 * FRAME_RATE_ADJUST, ballSpeedY = 4 * FRAME_RATE_ADJUST;
    var player1Score = 0, player2Score = 0;
    var paddle1Y = 250, paddle2Y = 250;
    var showingWinScreen = false;

    var startTime = new Date().getTime();
    var totalFramesRendered = 0;
    var avgFrameRate = 0;

    setInterval(function () {
        moveEverything();
        drawEverything();

        totalFramesRendered++;
        avgFrameRate = Math.round(
            totalFramesRendered /
            ((new Date().getTime() - startTime) / 1000) * 10
        ) / 10.0;

        canvasContext.font = "10px Arial";
        canvasContext.fillStyle = "white";
        canvasContext.fillText(avgFrameRate + ' fps', canvas.width - 60, 10);

    }, 1000 / FRAMES_PER_SECOND);

    canvas.addEventListener('mousedown', function () {
        if (showingWinScreen) {
            player1Score = 0;
            player2Score = 0;
            showingWinScreen = false;
        }
    });

    canvas.addEventListener('mousemove', function (evt) {
        var rect = canvas.getBoundingClientRect();
        var mouseY = evt.clientY - rect.top;
        paddle1Y = mouseY - (PADDLE_HEIGHT / 2);
    });

    function ballReset() {
        if (player1Score >= WINNING_SCORE || player2Score >= WINNING_SCORE) {
            showingWinScreen = true;
        }

        ballSpeedX = -ballSpeedX;
        ballX = canvas.width / 2;
        ballY = canvas.height / 2;
    }

    function computerMovement() {
        var paddle2YCenter = paddle2Y + (PADDLE_HEIGHT / 2);

        if (paddle2YCenter < ballY - 35) {
            paddle2Y += COMPUTER_MOVE_SPEED;
        } else if (paddle2YCenter > ballY + 35) {
            paddle2Y -= COMPUTER_MOVE_SPEED;
        }
    }

    function moveEverything() {
        if (showingWinScreen) return;

        computerMovement();

        ballX += ballSpeedX;
        ballY += ballSpeedY;

        // paddle esquerda
        if (ballX < PADDLE_THICKNESS &&
            ballY > paddle1Y &&
            ballY < paddle1Y + PADDLE_HEIGHT) {

            ballSpeedX = -ballSpeedX;

            var deltaY = ballY - (paddle1Y + PADDLE_HEIGHT / 2);
            ballSpeedY = deltaY * 0.35 * FRAME_RATE_ADJUST;

        } else if (ballX < 0) {
            player2Score++;
            ballReset();
        }

        // paddle direita
        if (ballX > canvas.width - PADDLE_THICKNESS &&
            ballY > paddle2Y &&
            ballY < paddle2Y + PADDLE_HEIGHT) {

            ballSpeedX = -ballSpeedX;

            var deltaY = ballY - (paddle2Y + PADDLE_HEIGHT / 2);
            ballSpeedY = deltaY * 0.35 * FRAME_RATE_ADJUST;

        } else if (ballX > canvas.width) {
            player1Score++;
            ballReset();
        }

        if (ballY < 0) ballSpeedY = -ballSpeedY;
        if (ballY > canvas.height) ballSpeedY = -ballSpeedY;
    }

    function drawEverything() {
        // fundo
        canvasContext.fillStyle = "black";
        canvasContext.fillRect(0, 0, canvas.width, canvas.height);

        if (showingWinScreen) {
            canvasContext.fillStyle = "white";

            if (player1Score >= WINNING_SCORE) {
                canvasContext.fillText("Jogador da Esquerda Venceu", 300, 200);
            } else {
                canvasContext.fillText("Jogador da Direita Venceu", 300, 200);
            }

            canvasContext.fillText("Clique para continuar", 300, 500);
            return;
        }

        // rede
        for (var i = 0; i < canvas.height; i += 40) {
            canvasContext.fillStyle = "white";
            canvasContext.fillRect(canvas.width / 2 - 1, i, 2, 20);
        }

        // paddles
        canvasContext.fillRect(0, paddle1Y, PADDLE_THICKNESS, PADDLE_HEIGHT);
        canvasContext.fillRect(canvas.width - PADDLE_THICKNESS, paddle2Y, PADDLE_THICKNESS, PADDLE_HEIGHT);

        // bola
        canvasContext.beginPath();
        canvasContext.arc(ballX, ballY, 10, 0, Math.PI * 2);
        canvasContext.fill();

        // score
        canvasContext.font = "20px Arial";
        canvasContext.fillText(player1Score, 100, 100);
        canvasContext.fillText(player2Score, canvas.width - 100, 100);
    }
}

// INICIALIZAÇÃO SEGURA (SEM ERRO DE TELA BRANCA)
window.onload = function () {
    const canvas = document.getElementById("gameCanvas");

    if (!canvas) {
        console.error("Canvas não encontrado");
        return;
    }

    new PongGame(canvas);
};