const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  { name: '1_atemajac.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:Parroquia_de_Nuestra_Señora_del_Rosario_(Atemajac_del_Valle).jpg&format=json" },
  { name: '2_campo.jpg', directUrl: "https://images.unsplash.com/photo-1518605368461-1ee7c50a0665?q=80&w=800&auto=format&fit=crop" }, // Unsplash might not work, I'll provide a backup direct url logic
  { name: '3_jalisco.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:Jalisco_Stadium_panoramic.jpg&format=json" },
  { name: '4_tequila.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:Agave_tequilana,_Tequila_Jalisco,_Mexico,_landscape_(cropped).jpg&format=json" },
  { name: '5_santatere.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:Mercado_Libertad_o_San_Juan_de_Dios_3.jpg&format=json" },
  { name: '6_carne.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:Carne_en_su_jugo_con_frijoles_y_cebolla.jpg&format=json" },
  { name: '7_minerva.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:La_Minerva_Guadalajara.jpg&format=json" },
  { name: '8_akron.jpg', apiUrl: "https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&titles=File:EstadioAkron.jpg&format=json" }
];

const dir = 'c:\\\\Users\\\\roberto\\\\Desktop\\\\rutasagrada\\\\public\\\\images';

function getUrlFromApi(apiUrl) {
  return new Promise((resolve, reject) => {
    https.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = json.query.pages;
          const pageId = Object.keys(pages)[0];
          const url = pages[pageId].imageinfo[0].url;
          resolve(url);
        } catch (e) {
          reject('Failed to parse ' + apiUrl);
        }
      });
    }).on('error', reject);
  });
}

function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) browser' } }, response => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return downloadImage(response.headers.location, destPath).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error('Failed to get ' + url + ' (' + response.statusCode + ')'));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', err => {
      fs.unlink(destPath, () => reject(err));
    });
  });
}

async function run() {
  for (const img of images) {
    let url = img.directUrl;
    if (img.apiUrl) {
      console.log('Fetching true URL from API for ' + img.name);
      try {
        url = await getUrlFromApi(img.apiUrl);
      } catch (e) {
        console.error(e);
        continue;
      }
    }
    console.log('Downloading ' + img.name + ' from ' + url);
    const dest = path.join(dir, img.name);
    try {
      await downloadImage(url, dest);
      console.log('Saved ' + img.name + ' size: ' + fs.statSync(dest).size);
    } catch(e) {
      console.error('Error downloading ' + img.name, e.message);
    }
  }
}

run();
