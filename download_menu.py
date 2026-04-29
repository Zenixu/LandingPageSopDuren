import json
import os
import requests
import re

menu_data = [
    {"name": "Sop Duren Ori Double", "price": 37400, "image_url": "https://images.gofood.co.id/img/item/110595514/1723521/1654571932549_SopDurenOriDouble_1654571932549.jpg", "category": "Sop Duren"},
    {"name": "Sop Duren Alpukat", "price": 24000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723514/1654571761805_SopDurenAlpukat_1654571761805.jpg", "category": "Sop Duren"},
    {"name": "Sop Duren Ketan", "price": 24000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723515/1654571790449_SopDurenKetan_1654571790449.jpg", "category": "Sop Duren"},
    {"name": "Sop Duren Original", "price": 23000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723511/1654571689255_SopDurenOriginal_1654571689255.jpg", "category": "Sop Duren"},
    {"name": "Ketan Susu Keju", "price": 14400, "image_url": "https://images.gofood.co.id/img/item/110595514/1723542/1654572591801_KetanSusuKeju_1654572591801.jpg", "category": "Ketan Susu"},
    {"name": "Jus Mangga", "price": 18000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723555/1654572912449_JusMangga_1654572912449.jpg", "category": "Jus Buah"},
    {"name": "Coffee Beer", "price": 16800, "image_url": "https://images.gofood.co.id/img/item/110595514/1723547/1654572712805_CoffeeBeer_1654572712805.jpg", "category": "Minuman"},
    {"name": "Ketan Susu Milo", "price": 15600, "image_url": "https://images.gofood.co.id/img/item/110595514/1723543/1654572612449_KetanSusuMilo_1654572612449.jpg", "category": "Ketan Susu"},
    {"name": "Sop Duren Roti", "price": 24000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723512/1654571712805_SopDurenRoti_1654571712805.jpg", "category": "Sop Duren"},
    {"name": "Ketan Susu Oreo", "price": 15600, "image_url": "https://images.gofood.co.id/img/item/110595514/1723544/1654572632549_KetanSusuOreo_1654572632549.jpg", "category": "Ketan Susu"},
    {"name": "Roti Bakar Cokelat", "price": 16800, "image_url": "https://images.gofood.co.id/img/item/110595514/1723526/1654572212449_RotiBakarCokelat_1654572212449.jpg", "category": "Roti Bakar"},
    {"name": "Jus Buah Naga Merah", "price": 18000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723557/1654572961805_JusBuahNagaMerah_1654572961805.jpg", "category": "Jus Buah"},
    {"name": "Roti Bakar Coklat Keju", "price": 18000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723527/1654572242549_RotiBakarCoklatKeju_1654572242549.jpg", "category": "Roti Bakar"},
    {"name": "Ketan Susu Duren", "price": 19200, "image_url": "https://images.gofood.co.id/img/item/110595514/1723545/1654572661805_KetanSusuDuren_1654572661805.jpg", "category": "Ketan Susu"},
    {"name": "Kinca Duren", "price": 18000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723546/1654572689255_KincaDuren_1654572689255.jpg", "category": "Ketan Susu"},
    {"name": "Roti Bakar Cokelat Keju Milo", "price": 20400, "image_url": "https://images.gofood.co.id/img/item/110595514/1723528/1654572261805_RotiBakarCokelatKejuMilo_1654572261805.jpg", "category": "Roti Bakar"},
    {"name": "Roti Bakar Coklat Stroberi", "price": 18000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723529/1654572292449_RotiBakarCoklatStroberi_1654572292449.jpg", "category": "Roti Bakar"},
    {"name": "Ketan Susu Meses", "price": 13200, "image_url": "https://images.gofood.co.id/img/item/110595514/1723541/1654572561805_KetanSusuMeses_1654572561805.jpg", "category": "Ketan Susu"},
    {"name": "Pisang Bakar Coklat", "price": 16800, "image_url": "https://images.gofood.co.id/img/item/110595514/1723534/1654572412449_PisangBakarCoklat_1654572412449.jpg", "category": "Pisang Bakar"},
    {"name": "Pisang Bakar Keju", "price": 16800, "image_url": "https://images.gofood.co.id/img/item/110595514/1723535/1654572432549_PisangBakarKeju_1654572432549.jpg", "category": "Pisang Bakar"},
    {"name": "Pisang Bakar Coklat Keju", "price": 18000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723536/1654572461805_PisangBakarCoklatKeju_1654572461805.jpg", "category": "Pisang Bakar"},
    {"name": "Durian Kupas", "price": 90000, "image_url": "https://images.gofood.co.id/img/item/110595514/1723571/1654573212449_DurianKupas_1654573212449.jpg", "category": "Durian"}
]

output_dir = "public/menu"
os.makedirs(output_dir, exist_ok=True)

final_menu = []

def slugify(text):
    text = text.lower()
    text = re.sub(r'[^a-z0-9]', '-', text)
    text = re.sub(r'-+', '-', text)
    return text.strip('-')

for item in menu_data:
    name = item["name"]
    url = item["image_url"]
    slug = slugify(name)
    filename = f"{slug}.jpg"
    filepath = os.path.join(output_dir, filename)
    
    print(f"Downloading {name}...")
    try:
        response = requests.get(url, timeout=10)
        if response.status_code == 200:
            with open(filepath, "wb") as f:
                f.write(response.content)
            item["image"] = f"/menu/{filename}"
        else:
            print(f"Failed to download {name}: {response.status_code}")
            item["image"] = ""
    except Exception as e:
        print(f"Error downloading {name}: {e}")
        item["image"] = ""
    
    # Remove image_url from final JSON to keep it clean, or keep it if needed.
    # User asked to put it in json, usually local paths are better for web apps.
    final_menu.append({
        "name": item["name"],
        "price": item["price"],
        "image": item["image"],
        "category": item["category"]
    })

with open("public/menu.json", "w") as f:
    json.dump(final_menu, f, indent=2)

print("Done! Menu saved to public/menu.json and images to public/menu/")
