document.addEventListener('DOMContentLoaded', () => {
    const cardsArray = [
        { id: 1, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.00.jpeg', message: 'I love you, my rose!' },
        { id: 2, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.01.jpeg', message: 'You brighten my days like a tulip!' },
        { id: 3, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.02.jpeg', message: 'You are my sunshine!' },
        { id: 4, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.02%20(1).jpeg', message: 'You make everything bloom!' },
        { id: 5, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.02%20(2).jpeg', message: 'My heart beats for you!' },
        { id: 6, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.02%20(3).jpeg', message: 'You are my shining star!' },
        { id: 7, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.03%20(1).jpeg', message: 'Together forever!' },
        { id: 8, image: 'images/WhatsApp%20Image%202025-09-18%20at%2017.01.03.jpeg', message: 'A bouquet of love for you!' }
    ];

    let gameBoard = document.getElementById('gameBoard');
    let message = document.getElementById('message');
    let resetBtn = document.getElementById('resetBtn');

    let cards = [];
    let flippedCards = [];
    let matchedCards = [];

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function createBoard() {
        gameBoard.innerHTML = '';
        cards = shuffle([...cardsArray, ...cardsArray]); // duplicate and shuffle
        cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('card');
            cardElement.dataset.id = card.id;
            cardElement.dataset.index = index;

            cardElement.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">?</div>
                    <div class="card-back"><img src="${card.image}" alt="card image" style="width: 80px; height: 120px; border-radius: 8px;" /></div>
                </div>
            `;

            cardElement.addEventListener('click', () => flipCard(cardElement));
            gameBoard.appendChild(cardElement);
        });
        flippedCards = [];
        matchedCards = [];
        message.textContent = '';
    }

    function flipCard(cardElement) {
        if (flippedCards.length === 2 || matchedCards.includes(cardElement) || flippedCards.includes(cardElement)) {
            return;
        }
        cardElement.classList.add('flipped');
        flippedCards.push(cardElement);

        if (flippedCards.length === 2) {
            checkForMatch();
        }
    }

    function checkForMatch() {
        const [card1, card2] = flippedCards;
        if (card1.dataset.id === card2.dataset.id) {
            matchedCards.push(card1, card2);
            showMessage(card1.dataset.id);
            flippedCards = [];
            if (matchedCards.length === cards.length) {
                message.textContent = 'Congratulations! You matched all cards!';
                showCompletionVideo();
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                message.textContent = '';
            }, 1000);
        }
    }

    function showMessage(cardId) {
        const card = cardsArray.find(c => c.id == cardId);
        if (card) {
            message.textContent = card.message;
        }
    }

    resetBtn.addEventListener('click', createBoard);

    function showCompletionVideo() {
        const videoContainer = document.createElement('div');
        videoContainer.style.position = 'fixed';
        videoContainer.style.top = '0';
        videoContainer.style.left = '0';
        videoContainer.style.width = '100vw';
        videoContainer.style.height = '100vh';
        videoContainer.style.backgroundColor = 'rgba(0,0,0,0.8)';
        videoContainer.style.display = 'flex';
        videoContainer.style.justifyContent = 'center';
        videoContainer.style.alignItems = 'center';
        videoContainer.style.zIndex = '1000';

        const video = document.createElement('video');
        video.src = 'videos/completion.mp4'; // You can replace with your video path
        video.controls = true;
        video.autoplay = true;
        video.style.maxWidth = '80%';
        video.style.maxHeight = '80%';
        videoContainer.appendChild(video);

        const closeBtn = document.createElement('button');
        closeBtn.textContent = 'Close Video';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '20px';
        closeBtn.style.right = '20px';
        closeBtn.style.padding = '10px 20px';
        closeBtn.style.fontSize = '16px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.zIndex = '1001';
        closeBtn.addEventListener('click', () => {
            video.pause();
            document.body.removeChild(videoContainer);
            document.body.removeChild(closeBtn);
        });

        document.body.appendChild(videoContainer);
        document.body.appendChild(closeBtn);
    }

    createBoard();
});
