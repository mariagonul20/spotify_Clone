// Api Classı
class API {
  // Kurucu metothttps://shazam.p.rapidapi.com
  constructor() {
    this.baseUrl = "https://shazam.p.rapidapi.com";

    this.options = {
      method: "GET",
      headers: {'x-rapidapi-key': '45b72b93dcmsh667fb17e383357bp1d0e66jsn4addfd16fc2c',
		'x-rapidapi-host': 'shazam.p.rapidapi.com'
      },
    };
    // müzik verisi
    this.musics = [];
  }

  // Popüler müzikleri alacak fonksiyon
  async getPopularMusics() {
    try {
      const response = await fetch(
        `${this.baseUrl}/search?term=inna`,
        this.options
      );
      const data = await response.json();
      console.log(data);

      // Güvenli veri formatlama
      const formatted = data.tracks?.hits?.map((item) => item.track) || [];

      this.musics = formatted;
      return formatted;
    } catch (error) {
      alert("Şarkılar alınırken bir hata oluştu!!");
      return [];
    }
  }

  // Aratılan şarkıları alacak fonksiyon
  async getSearchMusic(query) {
    try {
      const response = await fetch(
        `${this.baseUrl}/search?term=${query}`,
        this.options
      );
      const data = await response.json();

      console.log(data);
      // Güvenli veri formatlama
      const formatted = data.tracks?.hits?.map((item) => item.track) || [];

      this.musics = formatted;
      return formatted;
    } catch (error) {
      alert(
        "Arama işlemi sırasında bir hata oluştu.Lüften daha sonra tekrar deneyiniz."
      );
      return [];
    }
  }
}

export default API;
