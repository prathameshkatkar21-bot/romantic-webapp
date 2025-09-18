// Sample data for important dates and messages/videos
const timelineData = {
    2015: [
        {
            date: 'October 2',
            message: 'Our first special day together!',
            videoSrc: 'videos/oct2_2015.mp4'
        }
        // Add more dates as needed
    ],
    // Add other years similarly
};

document.addEventListener('DOMContentLoaded', () => {
    const years = document.querySelectorAll('.year');
    const datesContainer = document.getElementById('dates-container');
    const popup = document.getElementById('popup');
    const popupContent = document.getElementById('popup-content');
    const popupClose = document.getElementById('popup-close');
    const videoNote = document.getElementById('video-note');
    const video = document.getElementById('video');
    const videoClose = document.getElementById('video-close');

    years.forEach(yearBtn => {
        yearBtn.addEventListener('click', () => {
            const year = yearBtn.textContent;
            showDatesForYear(year);
        });
    });

    function showDatesForYear(year) {
        const dates = timelineData[year];
        if (!dates || dates.length === 0) {
            datesContainer.innerHTML = `<p>No important dates for ${year}.</p>`;
            return;
        }
        let html = '<ul>';
        dates.forEach((item, index) => {
            html += `<li><button class="date-btn" data-year="${year}" data-index="${index}">${item.date}</button></li>`;
        });
        html += '</ul>';
        datesContainer.innerHTML = html;

        // Add click listeners for date buttons
        const dateButtons = datesContainer.querySelectorAll('.date-btn');
        dateButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const year = btn.getAttribute('data-year');
                const index = btn.getAttribute('data-index');
                showPopup(year, index);
            });
        });
    }

    function showPopup(year, index) {
        const item = timelineData[year][index];
        popupContent.textContent = item.message;
        popup.style.display = 'block';

        popupClose.onclick = () => {
            popup.style.display = 'none';
            videoNote.style.display = 'none';
            video.pause();
            video.src = '';
        };

        // After showing message popup, show video popup
        setTimeout(() => {
            popup.style.display = 'none';
            video.src = item.videoSrc;
            videoNote.style.display = 'block';
            video.play();
        }, 3000); // Show message for 3 seconds before video
    }

    videoClose.onclick = () => {
        videoNote.style.display = 'none';
        video.pause();
        video.src = '';
    };
});
