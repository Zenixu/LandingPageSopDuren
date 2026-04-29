import json

menu_items = [
    {"name": "Sop Duren Ori Double", "price": 37400, "category": "Sop Duren", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723521/1654571932549_SopDurenOriDouble_1654571932549.jpg", "local_image": "/menu/sop-duren.png"},
    {"name": "Sop Duren Alpukat", "price": 24000, "category": "Sop Duren", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723514/1654571761805_SopDurenAlpukat_1654571761805.jpg", "local_image": "/menu/sop-duren-alpukat.png"},
    {"name": "Sop Duren Ketan", "price": 24000, "category": "Sop Duren", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723515/1654571790449_SopDurenKetan_1654571790449.jpg", "local_image": "/menu/sop-duren.png"},
    {"name": "Sop Duren Original", "price": 23000, "category": "Sop Duren", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723511/1654571689255_SopDurenOriginal_1654571689255.jpg", "local_image": "/menu/sop-duren.png"},
    {"name": "Ketan Susu Keju", "price": 14400, "category": "Ketan Susu", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723542/1654572591801_KetanSusuKeju_1654572591801.jpg", "local_image": "/menu/ketan-susu.png"},
    {"name": "Jus Mangga", "price": 18000, "category": "Jus Buah", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723555/1654572912449_JusMangga_1654572912449.jpg", "local_image": ""},
    {"name": "Coffee Beer", "price": 16800, "category": "Minuman", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723547/1654572712805_CoffeeBeer_1654572712805.jpg", "local_image": ""},
    {"name": "Ketan Susu Milo", "price": 15600, "category": "Ketan Susu", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723543/1654572612449_KetanSusuMilo_1654572612449.jpg", "local_image": "/menu/ketan-susu.png"},
    {"name": "Sop Duren Roti", "price": 24000, "category": "Sop Duren", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723512/1654571712805_SopDurenRoti_1654571712805.jpg", "local_image": "/menu/sop-duren.png"},
    {"name": "Ketan Susu Oreo", "price": 15600, "category": "Ketan Susu", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723544/1654572632549_KetanSusuOreo_1654572632549.jpg", "local_image": "/menu/ketan-susu.png"},
    {"name": "Roti Bakar Cokelat", "price": 16800, "category": "Roti Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723526/1654572212449_RotiBakarCokelat_1654572212449.jpg", "local_image": "/menu/roti-bakar.png"},
    {"name": "Jus Buah Naga Merah", "price": 18000, "category": "Jus Buah", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723557/1654572961805_JusBuahNagaMerah_1654572961805.jpg", "local_image": ""},
    {"name": "Roti Bakar Coklat Keju", "price": 18000, "category": "Roti Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723527/1654572242549_RotiBakarCoklatKeju_1654572242549.jpg", "local_image": "/menu/roti-bakar.png"},
    {"name": "Ketan Susu Duren", "price": 19200, "category": "Ketan Susu", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723545/1654572661805_KetanSusuDuren_1654572661805.jpg", "local_image": "/menu/ketan-susu.png"},
    {"name": "Kinca Duren", "price": 18000, "category": "Ketan Susu", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723546/1654572689255_KincaDuren_1654572689255.jpg", "local_image": "/menu/ketan-susu.png"},
    {"name": "Roti Bakar Cokelat Keju Milo", "price": 20400, "category": "Roti Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723528/1654572261805_RotiBakarCokelatKejuMilo_1654572261805.jpg", "local_image": "/menu/roti-bakar.png"},
    {"name": "Roti Bakar Coklat Stroberi", "price": 18000, "category": "Roti Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723529/1654572292449_RotiBakarCoklatStroberi_1654572292449.jpg", "local_image": "/menu/roti-bakar.png"},
    {"name": "Ketan Susu Meses", "price": 13200, "category": "Ketan Susu", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723541/1654572561805_KetanSusuMeses_1654572561805.jpg", "local_image": "/menu/ketan-susu.png"},
    {"name": "Pisang Bakar Coklat", "price": 16800, "category": "Pisang Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723534/1654572412449_PisangBakarCoklat_1654572412449.jpg", "local_image": "/menu/pisang-bakar.png"},
    {"name": "Pisang Bakar Keju", "price": 16800, "category": "Pisang Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723535/1654572432549_PisangBakarKeju_1654572432549.jpg", "local_image": "/menu/pisang-bakar.png"},
    {"name": "Pisang Bakar Coklat Keju", "price": 18000, "category": "Pisang Bakar", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723536/1654572461805_PisangBakarCoklatKeju_1654572461805.jpg", "local_image": "/menu/pisang-bakar.png"},
    {"name": "Durian Kupas", "price": 90000, "category": "Durian", "remote_url": "https://images.gofood.co.id/img/item/110595514/1723571/1654573212449_DurianKupas_1654573212449.jpg", "local_image": ""}
]

with open("public/menu.json", "w") as f:
    json.dump(menu_items, f, indent=2)
print("Updated menu.json")
