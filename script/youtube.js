"https://www.googleapis.com/youtube/v3/search"

const YOUTUBE_KEY = "AIzaSyAr0GxuI8xcBajJjRw1ReQNkg-g9tTwVNc";

async function getYoutubeVideos(query) {
    const res = await fetch("https://www.googleapis.com/youtube/v3/search?part=snippet&key=" + YOUTUBE_KEY + "&order=rating&q=" + query + "&maxResults=50");
    const data = await res.json();

    if (!res.ok) return [];

    return data["items"].map(video => {
        return {
            id: video.id.videoId,
            channelId: video.snippet.channelId,
            title: video.snippet.title,
            description: video.snippet.description,
            thumbnail: video.snippet.thumbnails.default.url,
            publishedAt: video.snippet.publishedAt
        }
        
    });
}

document.addEventListener("DOMContentLoaded", async (e) => {
    const videos = await getYoutubeVideos("gaming");
    const videosGrid = document.getElementById("videos-grid");

    videos.forEach(video => {
        const template = `
            <div
          class="video-card bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105">
          <img src="${video.thumbnail}" alt="${video.title}" class="w-full h-48 object-cover">
          <div class="p-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-gray-200">${video.title}</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">${video.description}</p>
          </div>
        </div>
        `;

        videosGrid.innerHTML += template
    });
});
