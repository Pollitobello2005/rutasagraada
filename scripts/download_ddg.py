import os
import requests
from duckduckgo_search import DDGS

queries = [
    ("1_atemajac.jpg", "Parroquia de Atemajac del Valle jalisco"),
    ("2_campo.jpg", "cancha de tierra futbol llanero mexico"),
    ("3_jalisco.jpg", "Estadio Jalisco panoramica alta resolucion"),
    ("4_tequila.jpg", "paisaje agave tequila jalisco hermoso"),
    ("5_santatere.jpg", "barrio santa tere guadalajara"),
    ("6_carne.jpg", "carne en su jugo guadalajara platillo"),
    ("7_minerva.jpg", "La Minerva guadalajara atardecer"),
    ("8_akron.jpg", "Estadio Akron chivas panoramica exterior")
]

dest_dir = "c:\\Users\\roberto\\Desktop\\rutasagrada\\public\\images"

ddgs = DDGS()

for filename, query in queries:
    try:
        results = ddgs.images(query, max_results=5)
    except Exception as e:
        print(f"Could not search {query}: {e}")
        continue
    
    for res in results:
        url = res.get('image')
        if not url: continue
        try:
            print(f"Downloading {filename} from {url}")
            response = requests.get(url, timeout=10, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"})
            if response.status_code == 200 and len(response.content) > 10000: # at least 10KB
                filepath = os.path.join(dest_dir, filename)
                with open(filepath, 'wb') as f:
                    f.write(response.content)
                print(f"Saved {filename} ({len(response.content)} bytes)")
                break
            else:
                print(f"Skipping {url} (status {response.status_code}, size {len(response.content)})")
        except Exception as e:
            print(f"Failed {url}: {e}")
