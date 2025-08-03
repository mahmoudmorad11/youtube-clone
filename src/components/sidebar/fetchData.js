export const fetchData = async () => {
  try {
    const apiKey = import.meta.env.VITE_API_KEY;
    const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=0&key=[AIzaSyDHovly9SK1bAwz0DoQSZl8hzLbtyGJdgs] HTTP/1.1`;
    const response = await fetch(videoList_url);
    return response.json();
  } catch (err) {
    console.log(err.message);
  }
};
