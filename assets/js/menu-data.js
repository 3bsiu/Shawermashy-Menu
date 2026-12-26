// بيانات المنيو: عدّل الأسماء والأسعار والصور من هنا.
// options: مفتاح من SHAWERMASHY_OPTIONS (على القسم كله أو على صنف واحد) ويجعل الاختيار إجباريًا.
window.SHAWERMASHY_OPTIONS = {
  bread:  { label: 'نوع الخبز', choices: ['خبز فرنسي', 'تورتيلا'] },
  flavor: { label: 'النكهة', choices: ['جبنة', 'مكسيكي'] },
  style:  { label: 'النوع', choices: ['عادي', 'مكسيكي'] }
};

window.SHAWERMASHY_MENU = [
  { "id": "shawarma", "title": "وجبات الشاورما", "products": [
    {"name": "وجبة شاورما عادي", "price": 2.0, "image": "assets/images/shawarma/shawarma-regular.webp", "id": "shawarma-1", "tag": "", "description": ""},
    {"name": "وجبة شاورما سوبر", "price": 2.6, "image": "assets/images/shawarma/shawarma-super.webp", "id": "shawarma-2", "tag": "الأكثر طلباً", "description": ""},
    {"name": "وجبة شاورما الدبل", "price": 3.0, "image": "assets/images/shawarma/shawarma-double.webp", "id": "shawarma-3", "tag": "الأكثر طلباً", "description": ""},
    {"name": "وجبة شاورما التربل", "price": 4.0, "image": "assets/images/shawarma/shawarma-double.webp", "id": "shawarma-4", "tag": "", "description": ""},
    {"name": "وجبة عائلي عادي", "price": 7.5, "image": "assets/images/shawarma/family-regular.webp", "description": "40 قطعة شاورما + 3 بطاطا + 2 سيرفس + كاتشب", "id": "shawarma-5", "tag": ""},
    {"name": "وجبة عائلي سوبر", "price": 10.0, "image": "assets/images/shawarma/family-super.webp", "description": "56 قطعة شاورما + 4 بطاطا + 3سيرفس + كاتشب", "id": "shawarma-6", "tag": ""},
    {"name": "وجبة شاورما فرنسي", "price": 2.25, "image": "assets/images/shawarma/shawarma-french.jpg", "id": "shawarma-7", "tag": "", "description": ""},
    {"name": "وجبة شاورما إيطالي", "price": 3.5, "image": "assets/images/shawarma/shawarma-italian.webp", "id": "shawarma-8", "tag": "", "description": ""},
    {"name": "وجبة شاورما حلبي", "price": 3.5, "image": "assets/images/shawarma/shawarma-halabi.webp", "id": "shawarma-9", "tag": "", "description": ""},
    {"name": "وقية شاورما 250 غ", "price": 3.0, "image": "assets/images/shawarma/shawarma-250g.webp", "id": "shawarma-10", "tag": "", "description": ""}
  ] },
  { "id": "mexican", "title": "وجبات الشاورما مكسيكي او جبنة", "options": "flavor", "products": [
    {"name": "وجبة عادي جبنة / مكسيكي", "price": 2.0, "image": "assets/images/cheese-mexican/meal.webp", "id": "mexican-1", "tag": "", "description": ""},
    {"name": "وجبة سوبر جبنة / مكسيكي", "price": 2.6, "image": "assets/images/cheese-mexican/meal.webp", "id": "mexican-2", "tag": "", "description": ""},
    {"name": "وجبة دبل جبنة / مكسيكي", "price": 3.2, "image": "assets/images/cheese-mexican/meal.webp", "id": "mexican-3", "tag": "", "description": ""},
    {"name": "وجبة تريبل جبنة / مكسيكي", "price": 4.25, "image": "assets/images/cheese-mexican/meal.webp", "id": "mexican-4", "tag": "", "description": ""},
    {"name": "وجبة شاورما ايطالي مكسيكي", "price": 3.75, "image": "assets/images/shawarma/shawarma-italian.webp", "id": "mexican-5", "tag": "", "description": ""},
    {"name": "وجبة شاورما حلبي مكسيكي", "price": 3.75, "image": "assets/images/cheese-mexican/halabi.jpg", "id": "mexican-6", "tag": "", "description": ""},
    {"name": "وجبة عادي عائلي جبنة / مكسيكي", "price": 8.0, "image": "assets/images/cheese-mexican/family-regular.webp", "description": "40 قطعة شاورما + 3 بطاطا + 2 سيرفس + كاتشب", "id": "mexican-7", "tag": ""},
    {"name": "وجبة عائلي سوبر جبنة / مكسيكي", "price": 10.5, "image": "assets/images/cheese-mexican/family-super.webp", "description": "56 قطعة شاورما + 4 بطاطا + 3سيرفس + كاتشب", "id": "mexican-8", "tag": ""}
  ] },
  { "id": "sandwiches", "title": "سندويشات شاورما", "products": [
    {"name": "ساندويش شاورما صغير", "price": 0.6, "image": "assets/images/shawarma/shawarma-sandwich.webp", "id": "shawarma-11", "tag": "", "description": ""},
    {"name": "ساندويش شاورما كبير", "price": 1.1, "image": "assets/images/shawarma/shawarma-sandwich.webp", "id": "shawarma-12", "tag": "", "description": ""},
    {"name": "ساندويش شاورما صغير مكسيكي | جبنة", "price": 0.6, "image": "assets/images/cheese-mexican/sandwich.webp", "id": "mexican-9", "tag": "", "description": "", "options": "flavor"},
    {"name": "ساندويش شاورما كبير مكسيكي | جبنة", "price": 1.1, "image": "assets/images/cheese-mexican/sandwich.webp", "id": "mexican-10", "tag": "", "description": "", "options": "flavor"},
    {"name": "ساندويش شاورما فرنسي", "price": 1.25, "image": "assets/images/shawarma/shawarma-french-sandwich.jpg", "id": "sandwiches-1", "tag": "", "description": "", "options": "style"}
  ] },
  { "id": "shilla-box", "title": "بوكس الشلة", "products": [
    {"name": "بوكس الشلة", "price": 7.0, "image": "assets/images/boxes/shilla-box.jpg", "id": "shilla-box-1", "tag": "", "description": "2 ساندويش شاورما (حار وكلاسيك) + 1 تشكن مكس + 1 زنجر"}
  ] },
  { "id": "snacks", "title": "سناكات ساندويش", "products": [
    {"name": "ساندويش تشيكن مكس", "price": 2.0, "image": "assets/images/snacks/chicken-mix-sandwich.webp", "id": "snacks-1", "tag": "", "description": ""},
    {"name": "ساندويش زنجر", "price": 1.5, "image": "assets/images/snacks/zinger.webp", "id": "snacks-2", "tag": "", "description": "", "options": "bread"},
    {"name": "ساندويش زنجر بالكريمة", "price": 2.0, "image": "assets/images/snacks/zinger.webp", "id": "snacks-3", "tag": "", "description": "", "options": "bread"},
    {"name": "ساندويش فاهيتا", "price": 1.5, "image": "assets/images/snacks/fajita.jpg", "id": "snacks-4", "tag": "", "description": "", "options": "bread"},
    {"name": "ساندويش برغر 150 غ", "price": 2.0, "image": "assets/images/snacks/burger.jpg", "id": "snacks-5", "tag": "", "description": ""},
    {"name": "ساندويش سكالوب", "price": 1.0, "image": "assets/images/snacks/scallop-sandwich.jpg", "id": "snacks-6", "tag": "", "description": ""}
  ] },
  { "id": "meal-snacks", "title": "سناكات وجبات", "products": [
    {"name": "وجبة تشيكن مكس", "price": 3.0, "image": "assets/images/snacks/chicken-mix-meal.webp", "id": "meal-snacks-1", "tag": "الأكثر طلباً", "description": ""},
    {"name": "وجبة زنجر", "price": 2.25, "image": "assets/images/snacks/zinger.webp", "id": "meal-snacks-2", "tag": "", "description": ""},
    {"name": "وجبة زنجر بالكريمة", "price": 3.0, "image": "assets/images/snacks/zinger.webp", "id": "meal-snacks-3", "tag": "", "description": ""},
    {"name": "وجبة فاهيتا", "price": 2.75, "image": "assets/images/snacks/fajita.jpg", "id": "meal-snacks-4", "tag": "", "description": ""},
    {"name": "وجبة برغر 150 غ", "price": 2.75, "image": "assets/images/snacks/burger.jpg", "id": "meal-snacks-5", "tag": "", "description": ""},
    {"name": "وجبة سكالوب", "price": 1.95, "image": "assets/images/snacks/scallop-meal.webp", "id": "meal-snacks-6", "tag": "", "description": ""}
  ] },
  { "id": "extras", "title": "مقبلات | اضافات", "products": [
    {"name": "علبة بطاطا صغير", "price": 0.5, "image": "assets/images/extras/fries.jpg", "id": "extras-1", "tag": "", "description": ""},
    {"name": "علبة بطاطا صغير مع مثومة", "price": 0.6, "image": "assets/images/extras/fries.jpg", "id": "extras-2", "tag": "", "description": ""},
    {"name": "علبة بطاطا كبير", "price": 1.0, "image": "assets/images/extras/fries.jpg", "id": "extras-3", "tag": "", "description": ""},
    {"name": "علبة مثومة  صغير", "price": 0.2, "image": "assets/images/extras/garlic-sauce.jpg", "id": "extras-4", "tag": "", "description": ""},
    {"name": "علبة مثومة  كبير", "price": 0.5, "image": "assets/images/extras/garlic-sauce.jpg", "id": "extras-5", "tag": "", "description": ""},
    {"name": "علبة مخلل", "price": 0.5, "image": "assets/images/extras/pickles.jpg", "id": "extras-6", "tag": "", "description": ""},
    {"name": "صوص كوكتيل صغير", "price": 0.25, "image": "assets/images/extras/cocktail-sauce.jpg", "id": "extras-7", "tag": "", "description": ""},
    {"name": "صوص كوكتيل كبير", "price": 1.0, "image": "assets/images/extras/cocktail-sauce.jpg", "id": "extras-8", "tag": "", "description": ""},
    {"name": "صوص مكسيكي صغير", "price": 0.5, "image": "assets/images/extras/mexican-sauce.jpg", "id": "extras-9", "tag": "", "description": ""}
  ] }
];
