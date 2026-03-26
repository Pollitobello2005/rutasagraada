import os
import requests
import re
from bs4 import BeautifulSoup

queries = [
    ("2_campo.jpg", "cancha de tierra futbol mexico"),
    ("4_tequila.jpg", "paisaje agave tequila jalisco hermoso"),
    ("5_santatere.jpg", "barrio santa tere guadalajara calles"),
    ("8_akron.jpg", "Estadio Akron chivas panoramica exterior")
]

dest_dir = "c:\\Users\\roberto\\Desktop\\rutasagrada\\public\\images"

def get_bing_image(query):
    url = f"https://www.bing.com/images/search?q={query}"
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/110.0.0.0 Safari/537.36"}
    res = requests.get(url, headers=headers)
    match = re.search(r'murl&quot;:&quot;(http.*?)&quot;', res.text)
    if match: return match.group(1)
    return None

for filename, query in queries:
    img_url = get_bing_image(query)
    if img_url:
        print(f"Found {img_url} for {filename}")
        try:
            r = requests.get(img_url, timeout=10, headers={"User-Agent": "Mozilla/5.0"})
            if r.status_code == 200 and len(r.content) > 10000:
                with open(os.path.join(dest_dir, filename), 'wb') as f:
                    f.write(r.content)
                print(f"Saved {filename}")
        except Exception as e:
            print(f"Failed to download from Bing: {e}")
    else:
        print(f"No Bing result for {query}")
