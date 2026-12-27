"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

/* ================= Types & data ================= */
export type Lang = "en" | "ar";
export type CatKey = "starters" | "mains" | "grill" | "desserts" | "drinks";
export type TagKey = "popular" | "spicy" | "veg" | "chef";
export type Dish = {
  id: number; cat: CatKey; price: number; img: string; tags: TagKey[];
  rating: number; mins: number; kcal: number; doneness?: boolean;
  name: Record<Lang, string>; desc: Record<Lang, string>; ing: Record<Lang, string>;
};
export const CATS: CatKey[] = ["starters", "mains", "grill", "desserts", "drinks"];
export const DISHES: Dish[] = [
  { id:1, cat:"starters", price:9, img:"/images/salad.jpg", tags:["veg","popular"], rating:4.8, mins:10, kcal:240,
    name:{en:"Al Dar Garden Salad",ar:"سلطة الدار الملونة"},
    desc:{en:"Crisp seasonal vegetables in garden colours with pomegranate-tahini dressing and a touch of sumac.",ar:"خضار موسمية مقرمشة بألوان الحديقة، مع صوص الرمان والطحينة الخفيفة ولمسة سمّاق."},
    ing:{en:"Lettuce, cherry tomato, cucumber, avocado, pomegranate, toasted walnuts",ar:"خس، طماطم كرزية، خيار، أفوكادو، رمان، جوز محمّص"} },
  { id:2, cat:"starters", price:8, img:"/images/soup.jpg", tags:["veg"], rating:4.7, mins:8, kcal:210,
    name:{en:"Roasted Tomato Soup",ar:"شوربة الطماطم المشوية"},
    desc:{en:"Slow-roasted tomatoes with fresh basil and light cream, served with garlic toast.",ar:"طماطم مشوية على نار هادئة مع ريحان طازج وكريمة خفيفة، تُقدَّم مع خبز محمّص بالثوم."},
    ing:{en:"Tomato, basil, garlic, cream, extra-virgin olive oil",ar:"طماطم، ريحان، ثوم، كريمة، زيت زيتون بكر"} },
  { id:3, cat:"starters", price:11, img:"/images/appetizer.jpg", tags:["veg","chef"], rating:4.9, mins:12, kcal:360,
    name:{en:"Grains & Greens Bowl",ar:"سلطانية الحبوب والخضار"},
    desc:{en:"A generous bowl of whole grains, roasted vegetables and herbs — a light yet satisfying start.",ar:"سلطانية غنية بالحبوب الكاملة والخضار المشوية والأعشاب، بداية خفيفة ومشبعة."},
    ing:{en:"Quinoa, chickpeas, sweet potato, spinach, lemon-herb dressing",ar:"كينوا، حمص، بطاطا حلوة، سبانخ، صوص الليمون والأعشاب"} },
  { id:4, cat:"starters", price:10, img:"/images/gallery3.jpg", tags:["popular"], rating:4.6, mins:10, kcal:320,
    name:{en:"Avocado & Egg Salad",ar:"سلطة الأفوكادو والبيض"},
    desc:{en:"Creamy avocado with boiled egg, leafy greens and honey-mustard dressing.",ar:"أفوكادو كريمي مع بيض مسلوق وخضار ورقية وتتبيلة خردل بالعسل."},
    ing:{en:"Avocado, egg, rocket, tomato, mustard, honey",ar:"أفوكادو، بيض، جرجير، طماطم، خردل، عسل"} },
  { id:5, cat:"mains", price:26, img:"/images/salmon.jpg", tags:["chef","popular"], rating:5.0, mins:25, kcal:540,
    name:{en:"Al Dar Signature Salmon",ar:"سلمون الدار الفاخر"},
    desc:{en:"Fresh salmon fillet cooked to perfection over seasonal vegetables with lemon-butter herb sauce.",ar:"فيليه سلمون طازج يُطهى بدقة فوق خضار موسمية مع صوص الزبدة والليمون والأعشاب."},
    ing:{en:"Salmon, asparagus, lemon, butter, dill, baby potatoes",ar:"سلمون، هليون، ليمون، زبدة، شبت، بطاطا صغيرة"} },
  { id:6, cat:"mains", price:17, img:"/images/pasta.jpg", tags:["veg"], rating:4.7, mins:18, kcal:620,
    name:{en:"Green Garden Pasta",ar:"باستا البستان الأخضر"},
    desc:{en:"Farfalle in fresh basil pesto with cherry tomatoes and parmesan shaved at the table.",ar:"باستا فارفاله بصوص البيستو الطازج مع طماطم كرزية وبارميزان مبشور لحظة التقديم."},
    ing:{en:"Pasta, basil pesto, cherry tomato, parmesan, pine nuts",ar:"باستا، بيستو ريحان، طماطم كرزية، بارميزان، صنوبر"} },
  { id:7, cat:"mains", price:19, img:"/images/rice.jpg", tags:["popular"], rating:4.8, mins:22, kcal:680,
    name:{en:"Lemon Chicken Rice",ar:"أرز الليمون بالدجاج"},
    desc:{en:"Lemon-herb rice with golden chicken pieces and vegetables, cooked country-style in one pan.",ar:"أرز متبّل بالليمون والأعشاب مع دجاج ذهبي وخضار، يُطهى في مقلاة واحدة."},
    ing:{en:"Basmati rice, chicken, lemon, peas, coriander, house spices",ar:"أرز بسمتي، دجاج، ليمون، بازيلاء، كزبرة، بهارات الدار"} },
  { id:8, cat:"mains", price:22, img:"/images/chicken.jpg", tags:["chef"], rating:4.9, mins:30, kcal:720,
    name:{en:"Herb-Roasted Chicken",ar:"دجاج محمّر بالأعشاب"},
    desc:{en:"Whole chicken marinated in garden herbs, roasted slowly until the skin is golden and crisp.",ar:"دجاج كامل متبّل بأعشاب الحديقة ويُحمَّر ببطء حتى يصبح الجلد ذهبياً مقرمشاً."},
    ing:{en:"Free-range chicken, rosemary, thyme, garlic, lemon, root vegetables",ar:"دجاج بلدي، روزماري، زعتر، ثوم، ليمون، خضار جذرية"} },
  { id:9, cat:"mains", price:16, img:"/images/burger.jpg", tags:["popular","spicy"], rating:4.8, mins:15, kcal:840,
    name:{en:"Smoked House Burger",ar:"برغر الدار المدخّن"},
    desc:{en:"Charcoal-grilled beef with melted cheese and our smoked sauce in a soft brioche bun.",ar:"لحم بقري مشوي على الفحم مع جبن ذائب وصوص مدخّن خاص في خبز بريوش طري."},
    ing:{en:"Beef, cheddar, lettuce, tomato, smoked sauce, brioche",ar:"لحم بقري، جبن شيدر، خس، طماطم، صوص مدخّن، بريوش"} },
  { id:10, cat:"grill", price:29, img:"/images/skewers.jpg", tags:["popular","spicy"], rating:5.0, mins:28, kcal:790, doneness:true,
    name:{en:"Mixed Grill Platter",ar:"مشاوي الدار المشكلة"},
    desc:{en:"Lamb, chicken and kofta skewers in our secret house marinade, charcoal-grilled with house dips.",ar:"أسياخ لحم ودجاج وكفتة بخلطة الدار السرية، تُشوى على الفحم مع صوصات البيت."},
    ing:{en:"Lamb, chicken, kofta, grilled onion, saj bread, garlic sauce",ar:"لحم ضأن، دجاج، كفتة، بصل مشوي، خبز صاج، صوص ثوم"} },
  { id:11, cat:"grill", price:32, img:"/images/ribs.jpg", tags:["chef"], rating:4.9, mins:35, kcal:910, doneness:true,
    name:{en:"Slow-Smoked Ribs",ar:"أضلاع مدخّنة ببطء"},
    desc:{en:"Ribs smoked for hours until they melt off the bone, glazed with house barbecue sauce.",ar:"أضلاع تُدخَّن لساعات حتى تذوب عن العظم، بصوص باربكيو منزلي وبطاطس ريفية."},
    ing:{en:"Beef ribs, barbecue sauce, potatoes, pickles, slaw",ar:"أضلاع بقرية، صوص باربكيو، بطاطس، مخلل، سلطة ملفوف"} },
  { id:12, cat:"grill", price:34, img:"/images/grillsteak.jpg", tags:["chef","popular"], rating:5.0, mins:26, kcal:760, doneness:true,
    name:{en:"Charcoal Steak Slices",ar:"شرائح لحم على الفحم"},
    desc:{en:"Premium steak grilled over oak charcoal and sliced before you, with smoked salt and herb butter.",ar:"شرائح لحم فاخرة على فحم البلوط تُقطَّع أمامك، مع ملح مدخّن وزبدة الأعشاب."},
    ing:{en:"Premium beef, herb butter, smoked salt, grilled vegetables",ar:"لحم بقري فاخر، زبدة أعشاب، ملح مدخّن، خضار مشوية"} },
  { id:13, cat:"desserts", price:12, img:"/images/dessert1.jpg", tags:["popular"], rating:4.9, mins:10, kcal:480,
    name:{en:"Royal Chocolate Dessert",ar:"حلوى الشوكولاتة الملكية"},
    desc:{en:"Dark chocolate layers with vanilla ice cream and hot caramel poured at your table.",ar:"طبقات شوكولاتة داكنة مع آيس كريم فانيليا وكاراميل ساخن يُسكب أمامك."},
    ing:{en:"Belgian chocolate, ice cream, caramel, toasted hazelnuts",ar:"شوكولاتة بلجيكية، آيس كريم، كاراميل، بندق محمّص"} },
  { id:14, cat:"desserts", price:11, img:"/images/dessert2.jpg", tags:["chef"], rating:4.8, mins:8, kcal:390,
    name:{en:"Wild Berry Cake",ar:"كيكة التوت البري"},
    desc:{en:"Light sponge filled with fresh berry cream and topped with glossy raspberries.",ar:"كيكة إسفنجية خفيفة بكريمة التوت الطازج وحبات توت عليق لامعة."},
    ing:{en:"Raspberries, cream, vanilla, lemon",ar:"توت عليق، كريمة، فانيليا، ليمون"} },
  { id:15, cat:"desserts", price:10, img:"/images/dessert3.jpg", tags:["veg"], rating:4.7, mins:8, kcal:310,
    name:{en:"Strawberry Panna Cotta",ar:"بانا كوتا الفراولة"},
    desc:{en:"Silky vanilla panna cotta crowned with fresh strawberries and a light berry coulis.",ar:"بانا كوتا حريرية بالفانيليا مع فراولة طازجة وصوص توت خفيف."},
    ing:{en:"Cream, Madagascar vanilla, strawberries, mint",ar:"كريمة، فانيليا مدغشقر، فراولة، نعناع"} },
  { id:16, cat:"drinks", price:7, img:"/images/drink1.jpg", tags:["veg","popular"], rating:4.8, mins:5, kcal:150,
    name:{en:"Fresh House Juices",ar:"عصائر الدار المنعشة"},
    desc:{en:"Freshly squeezed natural juices: pomegranate, lemon-mint, and orange-carrot-ginger.",ar:"عصائر طبيعية تُعصر طازجة: رمان، ليمون بالنعناع، وبرتقال بالجزر والزنجبيل."},
    ing:{en:"Pomegranate, lemon, mint, orange, fresh ginger",ar:"رمان، ليمون، نعناع، برتقال، زنجبيل طازج"} },
  { id:17, cat:"drinks", price:6, img:"/images/drink2.jpg", tags:["popular"], rating:4.9, mins:5, kcal:130,
    name:{en:"Velvet House Latte",ar:"لاتيه الدار المخملي"},
    desc:{en:"Specialty espresso with velvety steamed milk and latte art on top.",ar:"إسبريسو من حبوب مختصة مع حليب مبخّر بقوام مخملي ورسمة فنية."},
    ing:{en:"Specialty coffee, fresh milk, a hint of cinnamon",ar:"قهوة مختصة، حليب طازج، لمسة قرفة"} },
  { id:18, cat:"drinks", price:5, img:"/images/drink3.jpg", tags:["veg"], rating:4.6, mins:6, kcal:60,
    name:{en:"Royal Herbal Tea",ar:"شاي الأعشاب الملكي"},
    desc:{en:"An aromatic herbal blend steeped slowly, served with house butter biscuits and honey.",ar:"خلطة أعشاب عطرية تُنقع ببطء وتُقدَّم مع بسكويت الزبدة والعسل."},
    ing:{en:"Chamomile, mint, anise, natural honey",ar:"بابونج، نعناع، يانسون، عسل طبيعي"} },
  { id:19, cat:"starters", price:12, img:"/images/hummus.jpg", tags:["veg","chef"], rating:4.8, mins:16, kcal:420,
    name:{en:"Slow-Cooked Vegetable Tagine",ar:"طاجن خضار على نار هادئة"},
    desc:{en:"Garden vegetables simmered slowly with warm spices and olive oil, served bubbling in its clay pot.",ar:"خضار الحديقة تُطهى ببطء مع بهارات دافئة وزيت زيتون، وتُقدَّم في قدرها الفخاري."},
    ing:{en:"Carrot, zucchini, chickpeas, tomato, cumin, olive oil",ar:"جزر، كوسا، حمص، طماطم، كمون، زيت زيتون"} },
  { id:20, cat:"starters", price:15, img:"/images/gallery2.jpg", tags:["popular"], rating:4.9, mins:14, kcal:520,
    name:{en:"Al Dar Sharing Platter",ar:"صينية الدار للمشاركة"},
    desc:{en:"A generous sharing board of grilled bites, fresh salads and house dips for the whole table.",ar:"صينية مشاركة غنية بلقيمات مشوية وسلطات طازجة وصوصات الدار لكل الطاولة."},
    ing:{en:"Grilled chicken, beef strips, greens, herbs, house dips",ar:"دجاج مشوي، شرائح لحم، خضار ورقية، أعشاب، صوصات الدار"} },
  { id:21, cat:"mains", price:28, img:"/images/steak.jpg", tags:["popular"], rating:4.9, mins:28, kcal:890, doneness:true,
    name:{en:"Steak & Rustic Fries",ar:"ستيك وبطاطس ريفية"},
    desc:{en:"Char-grilled steak with golden rustic fries and herb butter, the house classic since day one.",ar:"ستيك مشوي على الفحم مع بطاطس ريفية ذهبية وزبدة أعشاب، كلاسيكية الدار منذ اليوم الأول."},
    ing:{en:"Beef steak, potatoes, herb butter, rosemary, sea salt",ar:"ستيك بقري، بطاطس، زبدة أعشاب، روزماري، ملح بحري"} },
  { id:22, cat:"grill", price:31, img:"/images/ribs.jpg", tags:["spicy","popular"], rating:4.8, mins:30, kcal:860, doneness:true,
    name:{en:"Charcoal Lamb Chops",ar:"ريش ضأن على الفحم"},
    desc:{en:"Tender lamb chops kissed by oak charcoal with a gentle chilli-herb rub and grilled tomatoes.",ar:"ريش ضأن طرية على فحم البلوط مع تتبيلة فلفل وأعشاب خفيفة وطماطم مشوية."},
    ing:{en:"Lamb chops, chilli, thyme, garlic, grilled tomato",ar:"ريش ضأن، فلفل، زعتر، ثوم، طماطم مشوية"} },
  { id:23, cat:"grill", price:21, img:"/images/skewers.jpg", tags:["spicy"], rating:4.7, mins:20, kcal:610, doneness:true,
    name:{en:"Chicken Tikka Skewers",ar:"أسياخ دجاج تكا"},
    desc:{en:"Yoghurt-marinated chicken tikka, charcoal-grilled and served with mint sauce and warm saj.",ar:"دجاج تكا متبّل باللبن والبهارات، مشوي على الفحم مع صوص نعناع وخبز صاج ساخن."},
    ing:{en:"Chicken, yoghurt, tikka spices, mint, saj bread",ar:"دجاج، لبن، بهارات تكا، نعناع، خبز صاج"} },
  { id:24, cat:"grill", price:38, img:"/images/grillsteak.jpg", tags:["chef"], rating:5.0, mins:32, kcal:820, doneness:true,
    name:{en:"Oak-Fired Ribeye",ar:"ريب آي على نار البلوط"},
    desc:{en:"Our finest ribeye, oak-fired and rested, sliced thick with smoked salt and grilled vegetables.",ar:"أفخر قطع الريب آي عندنا، على نار البلوط وتُقطَّع سميكة مع ملح مدخّن وخضار مشوية."},
    ing:{en:"Ribeye, smoked salt, herb butter, seasonal vegetables",ar:"ريب آي، ملح مدخّن، زبدة أعشاب، خضار موسمية"} },
  { id:25, cat:"desserts", price:12, img:"/images/dessert1.jpg", tags:["popular"], rating:4.9, mins:10, kcal:520,
    name:{en:"Caramel Chocolate Sundae",ar:"صنداي الشوكولاتة والكاراميل"},
    desc:{en:"Warm chocolate brownie, vanilla ice cream and hot caramel poured generously on top.",ar:"براوني شوكولاتة ساخن مع آيس كريم فانيليا وكاراميل ساخن يُسكب بسخاء."},
    ing:{en:"Chocolate brownie, vanilla ice cream, caramel, wafers",ar:"براوني شوكولاتة، آيس كريم فانيليا، كاراميل، ويفر"} },
  { id:26, cat:"desserts", price:11, img:"/images/dessert2.jpg", tags:["chef"], rating:4.8, mins:8, kcal:410,
    name:{en:"Raspberry Layer Cake",ar:"كيكة طبقات التوت"},
    desc:{en:"Delicate layers of sponge and raspberry cream, crowned with fresh raspberries.",ar:"طبقات رقيقة من الكيك وكريمة التوت، تعلوها حبات توت طازجة."},
    ing:{en:"Raspberries, cream, vanilla sponge, mint",ar:"توت عليق، كريمة، كيك فانيليا، نعناع"} },
  { id:27, cat:"desserts", price:9, img:"/images/dessert3.jpg", tags:["veg"], rating:4.7, mins:8, kcal:290,
    name:{en:"Strawberry Cream Cups",ar:"كؤوس كريمة الفراولة"},
    desc:{en:"Little glasses of silky cream and macerated strawberries, light and refreshing.",ar:"كؤوس صغيرة من الكريمة الحريرية والفراولة المنقوعة، خفيفة ومنعشة."},
    ing:{en:"Strawberries, cream, vanilla, lemon zest",ar:"فراولة، كريمة، فانيليا، برش ليمون"} },
  { id:28, cat:"drinks", price:7, img:"/images/drink1.jpg", tags:["popular","veg"], rating:4.8, mins:5, kcal:140,
    name:{en:"Pomegranate Mint Cooler",ar:"منعش الرمان والنعناع"},
    desc:{en:"Sparkling pomegranate and lemon-mint coolers, freshly mixed and ice-cold.",ar:"مشروبات منعشة بالرمان والليمون والنعناع، تُخلط طازجة وتُقدَّم مثلجة."},
    ing:{en:"Pomegranate, lemon, mint, soda, crushed ice",ar:"رمان، ليمون، نعناع، صودا، ثلج مجروش"} },
  { id:29, cat:"drinks", price:6, img:"/images/drink2.jpg", tags:["chef"], rating:4.9, mins:5, kcal:120,
    name:{en:"Cappuccino Art",ar:"كابتشينو فني"},
    desc:{en:"Specialty cappuccino with silky milk foam and hand-poured latte art.",ar:"كابتشينو مختص برغوة حليب حريرية ورسمة فنية تُسكب يدوياً."},
    ing:{en:"Specialty espresso, steamed milk, cocoa dust",ar:"إسبريسو مختص، حليب مبخّر، رشة كاكاو"} },
  { id:30, cat:"drinks", price:5, img:"/images/drink3.jpg", tags:["veg"], rating:4.6, mins:6, kcal:90,
    name:{en:"Tea & Butter Biscuits",ar:"شاي وبسكويت الزبدة"},
    desc:{en:"A warm cup of house tea with golden butter biscuits, the gentle end to any meal.",ar:"كوب شاي دافئ من خلطة الدار مع بسكويت زبدة ذهبي، خاتمة لطيفة لأي وجبة."},
    ing:{en:"House tea blend, butter biscuits, honey",ar:"خلطة شاي الدار، بسكويت زبدة، عسل"} },
];
export const EXTRAS = [
  { key:"cheese", price:2, name:{en:"Extra cheese",ar:"جبن إضافي"} },
  { key:"sauce", price:1.5, name:{en:"House special sauce",ar:"صوص الدار الخاص"} },
  { key:"fries", price:3, name:{en:"Crispy fries",ar:"بطاطس مقرمشة"} },
  { key:"bread", price:2, name:{en:"Garlic toast",ar:"خبز محمّص بالثوم"} },
  { key:"veg", price:3.5, name:{en:"Extra grilled vegetables",ar:"خضار مشوية إضافية"} },
];
export const REMOVALS = [
  { key:"onion", name:{en:"No onion",ar:"بدون بصل"} },
  { key:"garlic", name:{en:"No garlic",ar:"بدون ثوم"} },
  { key:"nuts", name:{en:"No nuts",ar:"بدون مكسرات"} },
  { key:"spicy", name:{en:"No spicy sauce",ar:"بدون صوص حار"} },
  { key:"cheese", name:{en:"No cheese",ar:"بدون جبن"} },
];
export const GALLERY = [
  { img:"/images/gallery1.jpg", cap:{en:"The terrace at sunset",ar:"الشرفة الخارجية وقت الغروب"} },
  { img:"/images/interior.jpg", cap:{en:"The main dining hall",ar:"الصالة الداخلية"} },
  { img:"/images/gallery2.jpg", cap:{en:"Dishes served with love",ar:"أطباق تُقدَّم بمحبة"} },
  { img:"/images/steak.jpg", cap:{en:"Steak & rustic potatoes",ar:"ستيك وبطاطس ريفية"} },
  { img:"/images/dessert1.jpg", cap:{en:"House desserts",ar:"حلويات الدار"} },
  { img:"/images/appetizer.jpg", cap:{en:"Fresh garden bowls",ar:"سلطانيات الحديقة الطازجة"} },
  { img:"/images/grillsteak.jpg", cap:{en:"Oak-charcoal grill",ar:"مشويات الدار على فحم البلوط"} },
];
export const REVIEWS = [
  { stars:5, who:{en:"Sara Al-Otaibi",ar:"سارة العتيبي"}, role:{en:"Regular guest",ar:"زبونة دائمة"},
    text:{en:"The finest dinner I have had in years. The grill melts in your mouth, and the warm burgundy ambience makes you never want to leave.",ar:"أفضل تجربة عشاء عشتها منذ سنوات. المشويات تذوب في الفم، والأجواء الخمرية الدافئة تجعلك لا تريد المغادرة."} },
  { stars:5, who:{en:"Mohammed Al-Shamsi",ar:"محمد الشامسي"}, role:{en:"Terrace guest",ar:"ضيف الشرفة"},
    text:{en:"I booked a family table online in a minute and everything was ready when we arrived. Refined service, food worth every dollar.",ar:"حجزت طاولة عائلية من الموقع خلال دقيقة، ووصلنا فوجدنا كل شيء جاهزاً. خدمة راقية وطعام يستحق كل دولار."} },
  { stars:5, who:{en:"Layan Haddad",ar:"ليان حداد"}, role:{en:"Delivery order",ar:"طلب توصيل"},
    text:{en:"My delivery arrived hot, as if it had just left the kitchen. Live order tracking is a delightful, trustworthy touch.",ar:"طلبت توصيلاً ووصل الطلب ساخناً وكأنه خرج من المطبخ للتو. تتبّع الطلب مباشرة تجربة ممتعة وموثوقة."} },
  { stars:5, who:{en:"Omar Farouk",ar:"عمر فاروق"}, role:{en:"Amateur food critic",ar:"ناقد طعام هاوٍ"},
    text:{en:"The royal chocolate dessert alone is reason enough to return. A restaurant that turns a meal into a memory.",ar:"حلوى الشوكولاتة الملكية وحدها سبب كافٍ للعودة. مطعم يعرف كيف يحوّل الوجبة إلى ذكرى."} },
];
export const TIMES = ["12:00","13:00","14:00","16:00","18:00","19:00","20:00","21:00","22:00","23:00"];
export const AREAS = [
  { key:"hall", ico:"", name:{en:"Indoor Hall",ar:"صالة داخلية"}, hint:{en:"Warm burgundy ambience",ar:"أجواء خمرية دافئة"} },
  { key:"terrace", ico:"", name:{en:"Outdoor Terrace",ar:"شرفة خارجية"}, hint:{en:"Fresh air & a view",ar:"هواء طلق وإطلالة"} },
  { key:"family", ico:"", name:{en:"Private Family Lounge",ar:"جلسة عائلية خاصة"}, hint:{en:"Complete privacy",ar:"خصوصية كاملة"} },
];

/* ================= i18n ================= */
export const T = {
  en: {
    brand:"Al Dar", brandSub:"AL DAR RESTAURANT",
    nav:{home:"Home",menu:"Menu",reserve:"Reservations",gallery:"Gallery",about:"Our Story",reviews:"Reviews",contact:"Contact",dashboard:"Dashboard",cart:"Cart",faq:"FAQ",login:"Login",privacy:"Privacy Policy",terms:"Terms of Use"},
    favTitle:"My favourites", cartTitle:"Order cart",
    heroEyebrow:"Welcome to the house of hospitality & flavour",
    heroTitleA:"Where stories are told", heroTitleB:"around a burgundy table",
    heroText:"Eastern flavours, charcoal grills and warm burgundy evenings — since 1998.",
    browseMenu:" Browse the Menu", bookNow:" Book Your Table",
    heroMeta:[" 4.9 from 2,400+ reviews"," Daily 12 pm – 12 am"," Delivery in 35 minutes"],
    dishToday:"Dish of the Day: Mixed Grill", dishTodayText:"Charcoal skewers in our secret marinade since 1998 — only",
    orderNow:"Order Now", scrollHint:"Scroll to discover Al Dar",
    marquee:["Oak-charcoal grills","Fresh ingredients daily","Terrace with a view","House desserts","Specialty coffee","Private family lounges","Fast, hot delivery"],
    stats:[[" years","of authentic hospitality"],[" dishes","on our seasonal menu"],["+","happy guests every year"],[" min","average delivery time"]],
    featuredEyebrow:"Guest favourites", featuredTitle:"Most loved at Al Dar", featuredText:"Our guests' favourites.", viewFullMenu:"View the full menu →",
    menuEyebrow:"Our Menu", menuTitle:"Flavours like home… fit for royalty",
    menuText:"30 dishes. Pick one, make it yours, order in minutes.",
    cats:{starters:"Starters",mains:"Main Courses",grill:"From the Grill",desserts:"Desserts",drinks:"Drinks"},
    tags:{popular:" Most Ordered",spicy:" Spicy",veg:" Vegetarian",chef:" Chef's Choice"},
    all:"All", browseMenuPlain:"Browse the Menu", maxPrice:"Max price $", apply:"Search", searchPh:"Search a dish or ingredient…",
    sort:{featured:"Sort: Featured",rating:"Top rated",asc:"Price: low to high",desc:"Price: high to low"},
    noDishes:"No matching dishes", noDishesText:"Try changing your search or filters.", resetFilters:"Reset filters",
    perDish:"/ dish", mins:"min", kcal:"kcal", quickAdd:"Quick add +", customise:"Customise", details:"View dish",
    added:(n:string)=>`“${n}” added to your cart `, favAdded:(n:string)=>`“${n}” added to favourites `,
    favRemoved:(n:string)=>`“${n}” removed from favourites`,
    favCount:(n:number)=>`You have ${n} favourite dish${n>1?"es":""} `, favEmpty:"No favourites yet — tap the heart on any dish",
    storyEyebrow:"Our Story", storyTitleA:"We began with one small table…", storyTitleB:"and became a house for everyone",
    storyP1:"Hajj Abu Samer opened our first small kitchen in 1998. Today Chef Samer cooks with the same spirit: fresh ingredients, house-ground spices, food made for family.",
    storyQuote:"“A successful dish here is not measured by its ingredients, but by the smile it draws on our guest's face.” — Chef Samer",
    features:[[" Local ingredients","Vegetables and meats from nearby farms, arriving at dawn."],[" Oak charcoal","Our grills burn natural charcoal for an unforgettable flavour."],[" Open kitchen","Watch your dish being prepared before your eyes."],[" Special occasions","Family lounges and birthdays arranged to perfection."]],
    liveIt:"Experience it yourself ", yearsPassion:"years of passion",
    galleryEyebrow:"The House Gallery", galleryTitle:"Ambience that whets the appetite", galleryText:"Tap a photo to enlarge it.",
    reserveEyebrow:"Table Reservations", reserveTitle:"Your table awaits at Al Dar",
    reserveText:"Pick a date and time. We will have your table ready.",
    date:" Date *", time:" Time *", guests:" Guests *", guestWord:(n:number)=>n===1?"guest":"guests",
    resName:" Reservation name *", resNamePh:"e.g. Sara Al-Otaibi", seating:" Seating area *", phone:" Phone number *",
    confirmRes:"Confirm reservation ", errDate:"Choose a date from today onwards", errResName:"Enter the reservation name",
    errPhone:"Enter a valid phone number (at least 8 digits)",
    resConfirmed:(n:string)=>` Your table is confirmed, ${n}!`, confCode:"Confirmation code",
    cDate:"Date", cTime:"Time", cGuests:"Guests", cArea:"Seating",
    resSaved:"Your booking is saved under My Reservations in the dashboard, where you can cancel it anytime. See you soon at Al Dar ",
    resToast:"Reservation confirmed  See you soon at Al Dar", viewDash:"Open dashboard",
    dashEyebrow:"Dashboard", dashTitle:"Your orders & reservations in one place",
    dashText:"Your orders and bookings, in one place.",
    myOrders:" My Orders", myRes:" My Reservations",
    ordersCount:(n:number)=>n?`You have ${n} saved order${n>1?"s":""}`:"No orders yet",
    resCount:(n:number)=>n?`You have ${n} saved reservation${n>1?"s":""}`:"No reservations yet",
    noOrders:"You have not ordered yet. Browse the menu and pick a favourite.",
    noRes:"No reservations yet. Book a table for an unforgettable evening.", bookTable:"Book a table",
    stages:["Received","Preparing","On its way"], stagesPickup:["Received","Preparing","Ready for pickup"],
    deliveryTo:" Delivery", pickupFrom:" Pickup", totalWord:"Total",
    liveTrack:"Live tracking", reorder:"Order again", confirmedPill:"Confirmed ", cancelRes:"Cancel reservation",
    resCancelled:"Reservation cancelled. We hope to see you another time ", guestsWord:"guests",
    reviewsEyebrow:"Guest Reviews", reviewsTitle:"What our guests say",
    contactEyebrow:"Contact Us", contactTitle:"Visit us… or let us come to you",
    contactText:"Hours, address and a quick message form.",
    address:"Address", addressVal:"12 Jasmine Street, Old Hospitality District",
    hours:"Opening hours", hoursVal:"Daily: 12:00 pm – 12:00 am\nFriday: 1:00 pm – 1:00 am",
    phoneLabel:"Phone & reservations", emailLabel:"Email", mapLabel:"Al Dar — Jasmine Street",
    sendMsg:" Send us a message", yourName:"Name *", yourNamePh:"Your name", email:"Email *", subject:"Subject",
    subjects:["General enquiry","Private event booking","Feedback on an order","Careers"],
    message:"Your message *", msgPh:"How can we help?", sendBtn:"Send message ",
    errName:"Enter your name", errEmail:"Enter a valid email address", errMsg:"Write your message (at least 5 characters)",
    msgSent:"Your message reached us  We will reply during opening hours",
    footerAbout:"Eastern flavours in warm burgundy ambience, since 1998.",
    quickLinks:"Quick links", infoLinks:"Good to know",
    policies:["Delivery policy","Cancellation & refunds","Frequently asked questions","Privacy & data"],
    newsletter:"The Al Dar newsletter", newsletterText:"Subscribe for the seasonal menu and special evening offers.",
    emailPh:"Your email address", subscribe:"Subscribe", subscribed:"Subscribed to the Al Dar newsletter  Welcome to the family",
    hoursShort:" Daily 12 pm – 12 am", rights:"Al Dar Restaurant — All rights reserved",
    crafted:"Crafted with passion by Al-Mu'tasim | Mister Code",
    socialToast:(n:string)=>`Follow us on ${n}: @aldar.restaurant`,
    cartPageTitle:"Your Order Cart", cartEmpty:"Your cart is empty", cartEmptyText:"Add dishes from the menu to start your order.",
    delivery:" Home delivery", pickup:" Pickup from branch",
    freeDel:" Congratulations! Delivery is free for your order",
    addForFree:(m:string)=>`Add ${m} more for free delivery`,
    remove:" Remove", clearCart:"Clear the whole cart", cartCleared:"Cart cleared", removed:(n:string)=>`“${n}” removed from cart`,
    subtotal:"Subtotal", deliveryFee:"Delivery fee", pickupFee:"Branch pickup", free:"Free ", grandTotal:"Grand total",
    toCheckout:"Proceed to checkout →", continueMenu:"← Continue browsing",
    checkoutTitle:"Checkout", fullName:"Full name *", fullNamePh:"e.g. Ahmed Al-Shami",
    phoneNum:"Phone number *", delAddress:"Delivery address *", delAddressPh:"District, street, building, landmark…",
    payment:"Payment method", payments:["Cash on delivery","Card on delivery","Online card (demo)"],
    etaDel:" Estimated delivery within 35 minutes of confirmation.", etaPick:" Your order will be ready for pickup within 20 minutes.",
    errFullName:"Enter your full name", errAddress:"Enter your full delivery address", fixFields:"Please complete the required fields ",
    back:"Back", confirmOrder:(m:string)=>`Confirm order ${m} `, orderSummary:"Order summary",
    trackTitle:"Order Tracking", thanksOrder:"Thank you! We received your order",
    onWay:"Your order is on its way!", readyPickup:"Your order is ready for pickup!",
    orderNo:"Order number", trackNote:"The status advances automatically here and in your dashboard — wait a few seconds and watch ",
    openDash:" Open dashboard", noOrderTrack:"No order to track yet", noOrderTrackText:"Place an order first, then follow it here live.",
    dishBack:"← Back to menu", ingredients:"Ingredients", doneness:" Doneness",
    donenessOpts:["Medium rare","Medium","Well done"], extras:" Make it yours", removals:" Remove ingredients",
    kitchenNote:" Special notes for the kitchen", kitchenNotePh:"e.g. sauce on the side, extra bread, sesame allergy…",
    addToCart:(m:string)=>`Add to cart — ${m}`, basePrep:"Classic preparation", related:"You may also love",
    favPageTitle:"My Favourites", favPageText:"Your beloved dishes, saved on this device.",
    faqEyebrow:"Help Centre", faqTitle:"Frequently asked questions & policies",
    faqText:"Everything about delivery, cancellations, privacy and visiting Al Dar.",
    policyBodies:[
      "We deliver across the city within 35 minutes on average. Delivery costs $3 and is free for orders over $60. Your food arrives hot in thermal packaging that keeps every dish as it left our kitchen.",
      "Reservations can be cancelled free of charge up to two hours before the time, from your dashboard. Delivery orders can be cancelled before preparation begins, with a full refund within 3 business days.",
      "Is there parking? Yes, free private parking beside the restaurant. Do you host events? Gladly — private family lounges seat up to 30 guests. Vegetarian options? Yes, look for the Vegetarian badge on the menu.",
      "Your data (cart, favourites, orders and reservations) is stored locally in your browser only and is never sent to a server. You can delete it anytime by clearing your browser data.",
    ],
    home:"Home",
    allDishes:"All Dishes", exploreCats:"Explore our menu", exploreText:"Choose a section.",
    aboutTeaserTitle:"A house built on hospitality", aboutTeaserText:"A family kitchen since 1998, led today by Chef Samer.",
    readStory:"Read our story", reserveCtaTitle:"An evening at Al Dar awaits", reserveCtaText:"Hall, terrace or family lounge — booked in a minute.",
    loginTitle:"Welcome back", loginText:"Log in for faster ordering. Demo login, stored on your device.",
    loginBtn:"Log in", logout:"Log out", password:"Password *", passwordPh:"At least 4 characters",
    errPassword:"Enter a password of at least 4 characters", loggedInAs:(n:string)=>`Logged in as ${n} `,
    loginToast:(n:string)=>`Welcome, ${n}  You are logged in`, logoutToast:"Logged out. See you soon ",
    guestNote:"No account? You can always check out as a guest.", continueGuest:"Continue as guest",
    signedInNote:(n:string)=>`You are ordering as ${n}. Your details are pre-filled.`,
    orWord:"or", loginForFaster:"Log in for faster checkout", myAccount:"My account",
    privacyTitle:"Privacy Policy", privacyText:"How Al Dar handles your data on this website.",
    privacyBody:[
      ["What we store","Your cart, favourites, orders, reservations and demo login are stored locally in your browser (localStorage) so the site works across pages. Nothing is sent to a server."],
      ["What we never do","We never sell your data, never track you across other websites, and never ask for real payment details on this demo website."],
      ["Your control","You can delete everything at any time by clearing your browser site data. Logging out removes your saved demo account from this device."],
      ["Contact","Questions about privacy? Write to us from the Contact page or at hello@aldar.example and we will reply during opening hours."],
    ],
    termsTitle:"Terms of Use", termsText:"The simple rules for using the Al Dar website.",
    termsBody:[
      ["Orders & prices","Prices are in US dollars and include the dish as described. Delivery costs $3 and is free for orders over $60. Demo orders do not create a real charge."],
      ["Reservations","A reservation is confirmed once you receive a confirmation code. Please arrive within 15 minutes of your time; cancellations are free up to two hours before."],
      ["Cancellations & refunds","Delivery orders can be cancelled before preparation begins, with a full refund within 3 business days to the original payment method."],
      ["Fair use","Please use the website kindly: no fake orders, no attempts to break the site, and respect our staff and other guests. We may refuse service that abuses these terms."],
    ],
    faqItems:[
      ["How long does delivery take?","35 minutes on average across the city, hot in thermal packaging. Delivery is $3, and free for orders over $60."],
      ["Can I cancel a reservation?","Yes — free of charge up to two hours before your time, from your dashboard with one tap."],
      ["Do you host private events?","Gladly. Our private family lounges seat up to 30 guests; book from the Reservations page or message us."],
      ["Are there vegetarian options?","Plenty — look for the Vegetarian badge on the menu, or filter by it."],
      ["Is there parking?","Yes, free private parking right beside the restaurant."],
      ["Do I need an account to order?","No. You can always check out as a guest; logging in only makes checkout faster."],
    ],
  },
  ar: {
    brand:"مطعم الدار", brandSub:"AL DAR RESTAURANT",
    nav:{home:"الرئيسية",menu:"القائمة",reserve:"احجز طاولة",gallery:"المعرض",about:"قصتنا",reviews:"آراء الزبائن",contact:"تواصل معنا",dashboard:"لوحة المتابعة",cart:"السلة",faq:"الأسئلة الشائعة",login:"تسجيل الدخول",privacy:"سياسة الخصوصية",terms:"شروط الاستخدام"},
    favTitle:"أطباقي المفضلة", cartTitle:"سلة الطلبات",
    heroEyebrow:"أهلاً بك في دار الضيافة والنكهات",
    heroTitleA:"حيث تُروى الحكايات", heroTitleB:"على مائدةٍ خمرية",
    heroText:"نكهات شرقية ومشويات على الفحم وأمسيات خمرية دافئة — منذ 1998.",
    browseMenu:" تصفح القائمة", bookNow:" احجز طاولتك الآن",
    heroMeta:[" 4.9 من أكثر من 2,400 تقييم"," يومياً 12 ظهراً – 12 منتصف الليل"," توصيل خلال 35 دقيقة"],
    dishToday:"طبق اليوم: مشاوي الدار", dishTodayText:"تشكيلة أسياخ على فحم البلوط بخلطة سرية منذ 1998 — فقط",
    orderNow:"اطلبه الآن", scrollHint:"مرّر للأسفل لاكتشاف الدار",
    marquee:["مشويات على فحم البلوط","مكونات طازجة يومياً","شرفة بإطلالة ساحرة","حلويات منزلية","قهوة مختصة","جلسات عائلية خاصة","توصيل سريع وساخن"],
    stats:[[" عاماً","من الضيافة الأصيلة"],[" طبقاً","في قائمتنا الموسمية"],["+","ضيف سعيد كل عام"],[" دقيقة","متوسط زمن التوصيل"]],
    featuredEyebrow:"مفضلات الضيوف", featuredTitle:"الأكثر حباً في الدار", featuredText:"الأكثر طلباً عند ضيوفنا.", viewFullMenu:"شاهد القائمة الكاملة ←",
    menuEyebrow:"قائمة الطعام", menuTitle:"نكهات تُشبه البيت… وتليق بالملوك",
    menuText:"30 طبقاً. اختر طبقك، خصّصه، واطلب بدقائق.",
    cats:{starters:"المقبلات",mains:"الأطباق الرئيسية",grill:"المشويات",desserts:"الحلويات",drinks:"المشروبات"},
    tags:{popular:" الأكثر طلباً",spicy:" حار",veg:" نباتي",chef:" اختيار الشيف"},
    all:"الكل", browseMenuPlain:"تصفح القائمة", maxPrice:"أقصى سعر $", apply:"بحث", searchPh:"ابحث عن طبق أو مكوّن…",
    sort:{featured:"الترتيب: المميز أولاً",rating:"الأعلى تقييماً",asc:"السعر: من الأقل",desc:"السعر: من الأعلى"},
    noDishes:"لا توجد أطباق مطابقة", noDishesText:"جرّب تغيير كلمة البحث أو الفلتر.", resetFilters:"إعادة تعيين الفلاتر",
    perDish:"/ طبق", mins:"دقيقة", kcal:"سعرة", quickAdd:"إضافة سريعة +", customise:"تخصيص الطبق", details:"عرض الطبق",
    added:(n:string)=>`أُضيف «${n}» إلى سلة الطلبات `, favAdded:(n:string)=>`أُضيف «${n}» إلى المفضلة `,
    favRemoved:(n:string)=>`أُزيل «${n}» من المفضلة`,
    favCount:(n:number)=>`عندك ${n} طبق في المفضلة `, favEmpty:"المفضلة فارغة بعد — اضغط قلب أي طبق",
    storyEyebrow:"قصتنا", storyTitleA:"بدأنا بمائدة صغيرة…", storyTitleB:"وصرنا داراً للجميع",
    storyP1:"افتتح الحاج أبو سامر مطبخنا الأول عام 1998. واليوم يطبخ الشيف سامر بالروح نفسها: مكونات طازجة وبهارات تُطحن عندنا وطعام كأنه للعائلة.",
    storyQuote:"«الطبق الناجح عندنا لا يُقاس بمكوناته، بل بالابتسامة التي يرسمها على وجه ضيفنا.» — الشيف سامر",
    features:[[" مكونات محلية","خضار ولحوم من مزارع قريبة تصلنا فجر كل يوم."],[" فحم البلوط","مشوياتنا على فحم طبيعي يمنحها نكهة لا تُنسى."],[" مطبخ مفتوح","شاهد طبقك يُحضَّر أمامك لحظة بلحظة."],[" مناسبات خاصة","جلسات عائلية وأعياد ميلاد بترتيب يليق بكم."]],
    liveIt:"عِش التجربة بنفسك ", yearsPassion:"عاماً من الشغف",
    galleryEyebrow:"معرض الدار", galleryTitle:"أجواء تفتح الشهية قبل الطبق", galleryText:"اضغط الصورة لتكبيرها.",
    reserveEyebrow:"حجز الطاولات", reserveTitle:"طاولتك بانتظارك في الدار",
    reserveText:"اختر التاريخ والوقت، وطاولتك بتكون جاهزة.",
    date:" التاريخ *", time:" الوقت *", guests:" عدد الأشخاص *", guestWord:(n:number)=>n===1?"شخص":n===2?"شخصان":"أشخاص",
    resName:" اسم صاحب الحجز *", resNamePh:"مثال: سارة العتيبي", seating:" مكان الجلوس *", phone:" رقم الهاتف *",
    confirmRes:"تأكيد الحجز ", errDate:"اختر تاريخاً من اليوم فصاعداً", errResName:"أدخل اسم صاحب الحجز",
    errPhone:"أدخل رقم هاتف صحيحاً (8 أرقام على الأقل)",
    resConfirmed:(n:string)=>` تم تأكيد حجزك يا ${n}!`, confCode:"رقم التأكيد",
    cDate:"التاريخ", cTime:"الوقت", cGuests:"الأشخاص", cArea:"مكان الجلوس",
    resSaved:"حجزك محفوظ في «حجوزاتي» بلوحة المتابعة، ويمكنك إلغاؤه من هناك في أي وقت. نراك قريباً في الدار ",
    resToast:"تم تأكيد حجزك بنجاح  نراك قريباً في الدار", viewDash:"فتح لوحة المتابعة",
    dashEyebrow:"لوحة المتابعة", dashTitle:"طلباتك وحجوزاتك في مكان واحد",
    dashText:"طلباتك وحجوزاتك بمكان واحد.",
    myOrders:" طلباتي", myRes:" حجوزاتي",
    ordersCount:(n:number)=>n?`لديك ${n} طلب محفوظ`:"لا توجد طلبات بعد",
    resCount:(n:number)=>n?`لديك ${n} حجز محفوظ`:"لا توجد حجوزات بعد",
    noOrders:"لم تطلب بعد. تصفح القائمة واختر طبقك المفضل.",
    noRes:"لا حجوزات حالياً. احجز طاولتك لأمسية لا تُنسى.", bookTable:"احجز طاولة",
    stages:["تم الاستلام","جاري التحضير","في الطريق إليك"], stagesPickup:["تم الاستلام","جاري التحضير","جاهز للاستلام"],
    deliveryTo:" توصيل للمنزل", pickupFrom:" استلام من الفرع", totalWord:"المجموع",
    liveTrack:"تتبّع مباشر", reorder:"إعادة الطلب", confirmedPill:"مؤكد ", cancelRes:"إلغاء الحجز",
    resCancelled:"تم إلغاء الحجز. نتمنى رؤيتك في وقت آخر ", guestsWord:"أشخاص",
    reviewsEyebrow:"آراء ضيوفنا", reviewsTitle:"ماذا يقول أهل الدار؟",
    contactEyebrow:"تواصل معنا", contactTitle:"زرنا… أو دعنا نصل إليك",
    contactText:"العنوان وساعات العمل ونموذج رسالة سريع.",
    address:"العنوان", addressVal:"شارع الياسمين 12، حي الضيافة القديم",
    hours:"ساعات العمل", hoursVal:"يومياً: 12:00 ظهراً – 12:00 منتصف الليل\nالجمعة: 1:00 ظهراً – 1:00 فجراً",
    phoneLabel:"الهاتف والحجوزات", emailLabel:"البريد الإلكتروني", mapLabel:"مطعم الدار — شارع الياسمين",
    sendMsg:" أرسل لنا رسالة", yourName:"الاسم *", yourNamePh:"اسمك الكريم", email:"البريد الإلكتروني *", subject:"الموضوع",
    subjects:["استفسار عام","حجز مناسبة خاصة","ملاحظة على طلب","فرص عمل"],
    message:"رسالتك *", msgPh:"كيف نقدر نخدمك؟", sendBtn:"إرسال الرسالة ",
    errName:"أدخل اسمك", errEmail:"أدخل بريداً إلكترونياً صحيحاً", errMsg:"اكتب رسالتك (5 أحرف على الأقل)",
    msgSent:"وصلتنا رسالتك  سنرد عليك خلال ساعات العمل",
    footerAbout:"نكهات شرقية بأجواء خمرية دافئة، منذ 1998.",
    quickLinks:"روابط سريعة", infoLinks:"معلومات تهمك",
    policies:["سياسة التوصيل","سياسة الإلغاء والاسترجاع","الأسئلة الشائعة","الخصوصية والبيانات"],
    newsletter:"نشرة الدار البريدية", newsletterText:"اشترك ليصلك جديد القائمة الموسمية وعروض الأمسيات الخاصة.",
    emailPh:"بريدك الإلكتروني", subscribe:"اشترك", subscribed:"تم الاشتراك في نشرة الدار  أهلاً بك بين أهلنا",
    hoursShort:" يومياً 12 ظهراً – 12 منتصف الليل", rights:"مطعم الدار — جميع الحقوق محفوظة",
    crafted:"صُنع بشغف بواسطة المعتصم بالله | Mister Code",
    socialToast:(n:string)=>`تابعنا على ${n}: @aldar.restaurant`,
    cartPageTitle:"سلة طلباتك", cartEmpty:"سلتك فارغة", cartEmptyText:"أضف أطباقاً من القائمة لتبدأ طلبك.",
    delivery:" توصيل للمنزل", pickup:" استلام من الفرع",
    freeDel:" مبروك! التوصيل مجاني لطلبك",
    addForFree:(m:string)=>`أضف ${m} لتحصل على توصيل مجاني`,
    remove:" حذف", clearCart:"إفراغ السلة بالكامل", cartCleared:"أُفرغت السلة", removed:(n:string)=>`حُذف «${n}» من السلة`,
    subtotal:"المجموع الفرعي", deliveryFee:"رسوم التوصيل", pickupFee:"الاستلام من الفرع", free:"مجاني ", grandTotal:"المجموع الكلي",
    toCheckout:"متابعة إتمام الطلب ←", continueMenu:"تابع التصفح ←",
    checkoutTitle:"إتمام الطلب", fullName:"الاسم الكامل *", fullNamePh:"مثال: أحمد الشامي",
    phoneNum:"رقم الهاتف *", delAddress:"عنوان التوصيل *", delAddressPh:"الحي، الشارع، رقم البناء، علامة مميزة…",
    payment:"طريقة الدفع", payments:["نقداً عند الاستلام","بطاقة عند الاستلام","بطاقة أونلاين (تجريبي)"],
    etaDel:" التوصيل المتوقع خلال 35 دقيقة من تأكيد الطلب.", etaPick:" سيكون طلبك جاهزاً للاستلام من الفرع خلال 20 دقيقة.",
    errFullName:"أدخل الاسم الكريم", errAddress:"أدخل عنوان التوصيل بالتفصيل", fixFields:"يرجى إكمال الحقول المطلوبة ",
    back:"رجوع", confirmOrder:(m:string)=>`تأكيد الطلب ${m} `, orderSummary:"ملخص الطلب",
    trackTitle:"تتبع الطلب", thanksOrder:"شكراً! استلمنا طلبك",
    onWay:"طلبك في الطريق إليك!", readyPickup:"طلبك جاهز للاستلام!",
    orderNo:"رقم الطلب", trackNote:"تتقدم الحالة تلقائياً هنا وفي لوحة المتابعة — جرّب الانتظار ثوانيَ وراقبها ",
    openDash:" فتح لوحة المتابعة", noOrderTrack:"لا يوجد طلب لتتبعه بعد", noOrderTrackText:"اطلب أولاً ثم تابع طلبك هنا مباشرة.",
    dishBack:"عودة إلى القائمة ←", ingredients:"المكونات", doneness:" درجة الاستواء",
    donenessOpts:["نصف استواء","متوسط الاستواء","استواء كامل"], extras:" إضافات على ذوقك", removals:" إزالة مكونات",
    kitchenNote:" ملاحظات خاصة للمطبخ", kitchenNotePh:"مثال: الصوص على جنب، خبز إضافي، حساسية من السمسم…",
    addToCart:(m:string)=>`إضافة إلى السلة — ${m}`, basePrep:"التحضير الأساسي", related:"قد يعجبك أيضاً",
    favPageTitle:"أطباقي المفضلة", favPageText:"أطباقك المحببة، محفوظة على جهازك.",
    faqEyebrow:"مركز المساعدة", faqTitle:"الأسئلة الشائعة والسياسات",
    faqText:"كل ما يخص التوصيل والإلغاء والخصوصية وزيارة الدار.",
    policyBodies:[
      "نوصل داخل المدينة خلال 35 دقيقة وسطياً. رسوم التوصيل 3 دولارات، ومجانية للطلبات فوق 60 دولاراً. يصلك الطلب ساخناً في عبوات حرارية تحافظ على جودة الطبق كما في المطعم.",
      "يمكن إلغاء الحجز مجاناً حتى ساعتين قبل الموعد من لوحة المتابعة. طلبات التوصيل يمكن إلغاؤها قبل بدء التحضير، ويُعاد المبلغ كاملاً خلال 3 أيام عمل.",
      "هل توجد مواقف؟ نعم، موقف خاص مجاني بجوار المطعم. هل تستقبلون المناسبات؟ بكل سرور، لدينا جلسات عائلية خاصة تتسع حتى 30 ضيفاً. هل توجد خيارات نباتية؟ نعم، ابحث عن علامة «نباتي» في القائمة.",
      "بياناتك (السلة والمفضلة والطلبات والحجوزات) تُحفظ محلياً على متصفحك فقط ولا تُرسل إلى أي خادم. يمكنك حذفها في أي وقت بمسح بيانات المتصفح.",
    ],
    home:"الرئيسية",
    allDishes:"كل الأطباق", exploreCats:"استكشف قائمتنا", exploreText:"اختر القسم اللي بتحبه.",
    aboutTeaserTitle:"دار بُنيت على الضيافة", aboutTeaserText:"مطبخ عائلي منذ 1998، يقوده اليوم الشيف سامر.",
    readStory:"اقرأ قصتنا", reserveCtaTitle:"أمسية في الدار بانتظارك", reserveCtaText:"صالة أو شرفة أو جلسة عائلية — الحجز بدقيقة.",
    loginTitle:"أهلاً بعودتك", loginText:"سجّل دخولك لطلب أسرع. دخول تجريبي على جهازك فقط.",
    loginBtn:"تسجيل الدخول", logout:"تسجيل الخروج", password:"كلمة المرور *", passwordPh:"4 أحرف على الأقل",
    errPassword:"أدخل كلمة مرور من 4 أحرف على الأقل", loggedInAs:(n:string)=>`مسجّل دخولك باسم ${n} `,
    loginToast:(n:string)=>`أهلاً بك يا ${n}  تم تسجيل دخولك`, logoutToast:"تم تسجيل الخروج. نراك قريباً ",
    guestNote:"ليس لديك حساب؟ يمكنك دائماً إتمام الطلب كضيف.", continueGuest:"المتابعة كضيف",
    signedInNote:(n:string)=>`أنت تطلب باسم ${n}، وبياناتك معبّأة مسبقاً.`,
    orWord:"أو", loginForFaster:"سجّل دخولك لدفع أسرع", myAccount:"حسابي",
    privacyTitle:"سياسة الخصوصية", privacyText:"كيف يتعامل مطعم الدار مع بياناتك على هذا الموقع.",
    privacyBody:[
      ["ماذا نخزّن","سلتك ومفضلاتك وطلباتك وحجوزاتك ودخولك التجريبي تُحفظ محلياً في متصفحك حتى يعمل الموقع بين الصفحات. لا يُرسل أي شيء إلى خادم."],
      ["ماذا لا نفعل أبداً","لا نبيع بياناتك، ولا نتتبّعك في مواقع أخرى، ولا نطلب بيانات دفع حقيقية على هذا الموقع التجريبي."],
      ["تحكّمك الكامل","يمكنك حذف كل شيء في أي وقت بمسح بيانات الموقع من المتصفح. وتسجيل الخروج يزيل حسابك التجريبي من هذا الجهاز."],
      ["تواصل معنا","أسئلة عن الخصوصية؟ راسلنا من صفحة التواصل أو على hello@aldar.example وسنرد خلال ساعات العمل."],
    ],
    termsTitle:"شروط الاستخدام", termsText:"القواعد البسيطة لاستخدام موقع مطعم الدار.",
    termsBody:[
      ["الطلبات والأسعار","الأسعار بالدولار الأمريكي وتشمل الطبق كما هو موصوف. التوصيل 3 دولارات ومجاني للطلبات فوق 60 دولاراً. الطلبات التجريبية لا تُنشئ أي خصم حقيقي."],
      ["الحجوزات","يُؤكَّد الحجز عند حصولك على رقم التأكيد. يرجى الوصول خلال 15 دقيقة من موعدك، والإلغاء مجاني حتى ساعتين قبل الموعد."],
      ["الإلغاء والاسترجاع","يمكن إلغاء طلب التوصيل قبل بدء التحضير، مع إعادة كاملة للمبلغ خلال 3 أيام عمل لوسيلة الدفع الأصلية."],
      ["الاستخدام العادل","استخدم الموقع بلطف: بلا طلبات وهمية وبلا محاولات لكسر الموقع، واحترم فريقنا وضيوفنا. قد نرفض خدمة تسيء لهذه الشروط."],
    ],
    faqItems:[
      ["كم يستغرق التوصيل؟","35 دقيقة وسطياً داخل المدينة، ساخناً في عبوات حرارية. التوصيل 3 دولارات ومجاني فوق 60 دولاراً."],
      ["هل يمكنني إلغاء الحجز؟","نعم، مجاناً حتى ساعتين قبل موعدك، من لوحة المتابعة بضغطة واحدة."],
      ["هل تستقبلون المناسبات الخاصة؟","بكل سرور. جلساتنا العائلية الخاصة تتسع حتى 30 ضيفاً؛ احجز من صفحة الحجز أو راسلنا."],
      ["هل توجد خيارات نباتية؟","الكثير — ابحث عن علامة «نباتي» في القائمة أو صفِّ بها."],
      ["هل توجد مواقف؟","نعم، موقف خاص مجاني بجوار المطعم مباشرة."],
      ["هل أحتاج حساباً للطلب؟","لا. يمكنك دائماً إتمام الطلب كضيف؛ تسجيل الدخول يجعل الدفع أسرع فقط."],
    ],
  },
} as const;
export type Dict = typeof T.en;

/* ================= Store ================= */
export type CartItem = { key:string; dishId:number; img:string; unit:number; qty:number;
  doneness:number; extras:string[]; removals:string[]; note:string };
export type Order = { id:string; items:CartItem[]; total:number; mode:"delivery"|"pickup";
  name:string; phone:string; address:string; payment:number; createdAt:number };
export type Reservation = { id:string; date:string; time:string; guests:number; area:string;
  name:string; phone:string; createdAt:number };
export type User = { name:string; email:string };
export const money = (n:number) => `$${n.toFixed(2)}`;
export const phoneOk = (p:string) => p.replace(/[^\d]/g,"").length >= 8;
export const orderStage = (o:Order, now:number) => { const s=(now-o.createdAt)/1000; return s<7?0:s<18?1:2; };
export const fmtTime = (t:string, lang:Lang) => {
  const [h,m] = t.split(":").map(Number);
  if (lang==="en") { const ap = h>=12?"PM":"AM"; const hh = h%12===0?12:h%12; return `${hh}:${String(m).padStart(2,"0")} ${ap}`; }
  const period = h<12?"ظهراً":h<16?"ظهراً":h<19?"عصراً":"مساءً";
  const hh = h%12===0?12:h%12; return `${hh}:${String(m).padStart(2,"0")} ${period}`;
};
const load = <T,>(key:string, fb:T):T => { try { const v=localStorage.getItem(key); return v?JSON.parse(v) as T:fb; } catch { return fb; } };
const save = (key:string, v:unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };

type Store = {
  lang:Lang; t:Dict; setLang:(l:Lang)=>void;
  favs:number[]; cart:CartItem[]; orders:Order[]; reservations:Reservation[];
  cartCount:number; subtotal:number; toast:(m:string)=>void;
  addToCart:(i:CartItem)=>void; quickAdd:(d:Dish)=>void; toggleFav:(d:Dish)=>void;
  setCart:(c:CartItem[])=>void; addOrder:(o:Order)=>void; addReservation:(r:Reservation)=>void;
  cancelReservation:(id:string)=>void;
  user:User|null; login:(u:User)=>void; logout:()=>void;
};
const Ctx = createContext<Store | null>(null);
export const useStore = () => { const s = useContext(Ctx); if (!s) throw new Error("store"); return s; };

export function StoreProvider({ children }:{ children:React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [favs, setFavs] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [user, setUser] = useState<User|null>(null);
  const [toastMsg, setToastMsg] = useState("");
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>|null>(null);
  const t = T[lang] as Dict;

  useEffect(() => {
    // English is always the default on a fresh visit. Arabic is session-only:
    // ignore and clear any language saved by older versions.
    try { localStorage.removeItem("dar-lang"); } catch {}
    setLangState("en");
    setFavs(load("dar-favs",[])); setCart(load("dar-cart",[]));
    setOrders(load("dar-orders",[])); setReservations(load("dar-reservations",[]));
    setUser(load<User|null>("dar-user",null));
    setReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang==="ar" ? "rtl" : "ltr";
    document.title = lang==="ar" ? "مطعم الدار | تجربة طعام فاخرة" : "Al Dar Restaurant | A Fine Dining Experience";
  }, [lang]);
  useEffect(() => { if (ready) save("dar-favs", favs); }, [favs, ready]);
  useEffect(() => { if (ready) save("dar-cart", cart); }, [cart, ready]);
  useEffect(() => { if (ready) save("dar-orders", orders); }, [orders, ready]);
  useEffect(() => { if (ready) save("dar-reservations", reservations); }, [reservations, ready]);
  useEffect(() => { if (ready) save("dar-user", user); }, [user, ready]);

  const toast = (m:string) => { setToastMsg(m); if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(()=>setToastMsg(""), 3400); };
  const addToCart = (item:CartItem) => {
    setCart(c => { const ex=c.find(i=>i.key===item.key);
      return ex ? c.map(i=>i.key===item.key?{...i,qty:i.qty+item.qty}:i) : [...c,item]; });
    const d = DISHES.find(x=>x.id===item.dishId);
    toast(t.added(d ? d.name[lang] : ""));
  };
  const store: Store = {
    lang, t, setLang:setLangState, favs, cart, orders, reservations,
    cartCount: cart.reduce((s,i)=>s+i.qty,0),
    subtotal: cart.reduce((s,i)=>s+i.unit*i.qty,0),
    toast, addToCart,
    quickAdd:(d)=>addToCart({key:`${d.id}-base`,dishId:d.id,img:d.img,unit:d.price,qty:1,doneness:1,extras:[],removals:[],note:""}),
    toggleFav:(d)=>{ const on=favs.includes(d.id);
      setFavs(f=>on?f.filter(x=>x!==d.id):[...f,d.id]);
      toast(on?t.favRemoved(d.name[lang]):t.favAdded(d.name[lang])); },
    setCart,
    addOrder:(o)=>{ setOrders(x=>[o,...x]); setCart([]); },
    addReservation:(r)=>setReservations(x=>[r,...x]),
    cancelReservation:(id)=>setReservations(x=>x.filter(y=>y.id!==id)),
    user, login:(u)=>setUser(u), logout:()=>setUser(null),
  };
  return <Ctx.Provider value={store}>{children}{toastMsg && <div className="toast" role="status">{toastMsg}</div>}</Ctx.Provider>;
}

/* ================= Shared UI ================= */
export function Reveal({ children, variant="", delay=0 }:{ children:React.ReactNode; variant?:string; delay?:number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const el=ref.current; if(!el) return;
    const io=new IntersectionObserver(([e])=>{ if(e.isIntersecting){ el.classList.add("visible"); io.disconnect(); } },{threshold:.12});
    io.observe(el); return ()=>io.disconnect(); }, []);
  return <div ref={ref} className={`reveal ${variant}`} style={{transitionDelay:`${delay}ms`}}>{children}</div>;
}
export function Counter({ to, suffix="" }:{ to:number; suffix?:string }) {
  const { lang } = useStore();
  const ref = useRef<HTMLSpanElement>(null); const [val,setVal]=useState(0);
  useEffect(() => { const el=ref.current; if(!el) return;
    const io=new IntersectionObserver(([e])=>{ if(!e.isIntersecting) return; io.disconnect();
      const start=performance.now();
      const tick=(now:number)=>{ const p=Math.min(1,(now-start)/1600);
        setVal(Math.round(to*(1-Math.pow(1-p,3)))); if(p<1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); },{threshold:.4});
    io.observe(el); return ()=>io.disconnect(); }, [to]);
  return <span ref={ref}>{val.toLocaleString(lang==="ar"?"ar-EG":"en-US")}{suffix}</span>;
}
export function PageHead({ eyebrow, title, text }:{ eyebrow:string; title:string; text?:string }) {
  return <section className="page-hero"><div className="wrap"><Reveal><div className="sec-head" style={{marginBottom:0}}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </div></Reveal></div></section>;
}
export const plainTag=(s:string)=>s.replace(/^[^\p{L}]+/u,"");
export function DishCard({ d, i=0, home=false }:{ d:Dish; i?:number; home?:boolean }) {
  const { lang, t, favs, toggleFav, quickAdd } = useStore();
  return <Reveal delay={(i%3)*110}><article className="dish">
    <div className="dish-img-wrap">
      <Link href={`/dish/${d.id}`} aria-label={d.name[lang]}><img src={d.img} alt={d.name[lang]} loading="lazy" /></Link>
      <div className="badges">{d.tags.map(tag=><span key={tag} className={`badge ${tag==="chef"?"silver":tag==="spicy"?"hot":""}`}>{home?t.tags[tag]:plainTag(t.tags[tag])}</span>)}</div>
      <button className={`fav-btn ${favs.includes(d.id)?"on":""}`} aria-label={t.favTitle} onClick={()=>toggleFav(d)}><svg className="svg-ico" viewBox="0 0 24 24" fill={favs.includes(d.id)?"currentColor":"none"} stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 20s-7-4.6-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.4-9 9-9 9z"/></svg></button>
    </div>
    <div className="dish-body">
      <div className="dish-top"><h3><Link href={`/dish/${d.id}`}>{d.name[lang]}</Link></h3>
        <span className="price">{money(d.price)} <small>{t.perDish}</small></span></div>
      <p className="dish-desc">{d.desc[lang]}</p>
      <p className="ingredients">{d.ing[lang]}</p>
      <div className="dish-meta"><span>{d.rating.toFixed(1)} / 5</span><span> {d.mins} {t.mins}</span><span> {d.kcal} {t.kcal}</span></div>
      <div className="dish-actions">
        <button className="btn btn-primary" onClick={()=>quickAdd(d)}>{t.quickAdd}</button>
        <Link className="btn btn-ghost" href={`/dish/${d.id}`}>{t.customise}</Link>
      </div>
    </div>
  </article></Reveal>;
}
export const optsText = (i:CartItem, lang:Lang, t:Dict) => {
  const d = DISHES.find(x=>x.id===i.dishId);
  const parts:string[] = [];
  if (d?.doneness) parts.push(t.donenessOpts[i.doneness] ?? t.donenessOpts[1]);
  i.extras.forEach(k=>{ const e=EXTRAS.find(x=>x.key===k); if(e) parts.push(e.name[lang]); });
  i.removals.forEach(k=>{ const r=REMOVALS.find(x=>x.key===k); if(r) parts.push(r.name[lang]); });
  return parts.join(lang==="ar"?"، ":", ") || t.basePrep;
};

/* ================= Header / Footer ================= */
const NAV = [
  ["/","home"],["/menu","menu"],["/reservations","reserve"],["/about","about"],["/contact","contact"],
] as const;
const DRAWER_NAV = [
  ["/","home",""],["/menu","menu",""],["/reservations","reserve",""],["/gallery","gallery",""],
  ["/about","about",""],["/reviews","reviews",""],["/dashboard","dashboard",""],
  ["/favourites","fav",""],["/cart","cart",""],["/login","login",""],
  ["/contact","contact",""],["/faq","faq",""],["/privacy","privacy",""],["/terms","terms",""],
] as const;

const Ico=({d}:{d:string})=>(<svg className="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>);
const GlobeIco=()=>(<svg className="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>);
const ClocheIco=()=>(<svg className="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M4 17h16M5 17a7 7 0 0 1 14 0M12 10V8.5M10.5 8.5h3M3 20h18"/></svg>);
export function Header() {
  const { lang, t, setLang, favs, cartCount, subtotal, user } = useStore();
  const path = usePathname();
  const [scrolled,setScrolled]=useState(false);
  const [hidden,setHidden]=useState(false);
  const [open,setOpen]=useState(false);
  const [drawerQ,setDrawerQ]=useState("");
  const router=useRouter();
  const lastY=useRef(0);
  const [langOpen,setLangOpen]=useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  useEffect(()=>{ const f=()=>{ const y=window.scrollY; setScrolled(y>40);
      setHidden(y>160 && y>lastY.current+4); if(Math.abs(y-lastY.current)>4) lastY.current=y; }; f();
    window.addEventListener("scroll",f,{passive:true}); return ()=>window.removeEventListener("scroll",f); },[]);
  useEffect(()=>{ setOpen(false); setLangOpen(false); },[path]);
  useEffect(()=>{
    document.body.style.overflow = open ? "hidden" : "";
    const onKey=(e:KeyboardEvent)=>{ if(e.key==="Escape"){ setOpen(false); setLangOpen(false); } };
    const onClick=(e:MouseEvent)=>{ if(langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener("keydown",onKey);
    document.addEventListener("mousedown",onClick);
    return ()=>{ document.body.style.overflow="";
      document.removeEventListener("keydown",onKey);
      document.removeEventListener("mousedown",onClick); };
  },[open]);
  const active = (href:string)=> href==="/" ? path==="/" : path.startsWith(href);
  const drawerLabel = (key:string)=> key==="fav" ? t.favTitle : t.nav[key as keyof typeof t.nav];
  return <>
    <header className={`${scrolled?"scrolled":""} ${hidden&&!open?"header-hidden":""}`}>
      <div className="wrap"><div className="nav">
        <Link href="/" className="logo"><span className="logo-mark"><ClocheIco/></span>
          <span>{t.brand}<small>{t.brandSub}</small></span></Link>
        <nav className="nav-links" aria-label="Main">
          {NAV.map(([href,key])=><Link key={href} href={href} className={active(href)?"active":""}>{t.nav[key]}</Link>)}
        </nav>
        <div className="nav-actions">
          <div className="lang-wrap hide-mobile" ref={langRef}>
            <button className="icon-btn" aria-label="Language / اللغة" aria-haspopup="menu" aria-expanded={langOpen}
              title="Language" onClick={()=>setLangOpen(v=>!v)}><GlobeIco/></button>
            {langOpen && <div className="lang-menu" role="menu">
              <button role="menuitem" className={lang==="en"?"active":""}
                onClick={()=>{ setLang("en"); setLangOpen(false); }}>English {lang==="en"?"":""}</button>
              <button role="menuitem" className={lang==="ar"?"active":""}
                onClick={()=>{ setLang("ar"); setLangOpen(false); }}>العربية {lang==="ar"?"":""}</button>
            </div>}
          </div>
          <Link className="icon-btn hide-mobile" href="/login" aria-label={user?t.myAccount:t.nav.login} title={user?user.name:t.nav.login}><Ico d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5"/></Link>
          <Link className="icon-btn hide-mobile" href="/favourites" aria-label={t.favTitle} title={t.favTitle}><Ico d="M12 20s-7-4.6-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.4-9 9-9 9z"/>{favs.length>0&&<span className="count-badge">{favs.length}</span>}</Link>
          <Link className="icon-btn hide-mobile" href="/cart" aria-label={t.cartTitle} title={t.cartTitle}><Ico d="M4 5h2l2.4 11h9.8L20 8H7M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/>{cartCount>0&&<span className="count-badge">{cartCount}</span>}</Link>
          <button className="icon-btn burger" aria-label={open?"Close menu":"Open menu"} aria-expanded={open}
            onClick={()=>setOpen(v=>!v)}>{open?"✕":<svg className="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}</button>
        </div>
      </div></div>
    </header>
    {open && <div className="drawer-overlay" onClick={()=>setOpen(false)} />}
    <aside className={`side-drawer ${open?"open":""}`} aria-hidden={!open}>
      <div className="drawer-top">
        <Link href="/" className="logo" onClick={()=>setOpen(false)}><span className="logo-mark"><ClocheIco/></span>
          <span>{t.brand}<small>{t.brandSub}</small></span></Link>
        <button className="icon-btn" aria-label="Close menu" onClick={()=>setOpen(false)}>✕</button>
      </div>
      {user && <p className="drawer-user">{t.loggedInAs(user.name)}</p>}
      <form className="drawer-search" onSubmit={e=>{e.preventDefault(); setOpen(false);
        router.push(drawerQ.trim()?`/menu?q=${encodeURIComponent(drawerQ.trim())}`:"/menu");}}>
        <input value={drawerQ} onChange={e=>setDrawerQ(e.target.value)} placeholder={t.searchPh} aria-label={t.searchPh} />
        <button type="submit">{t.apply}</button>
      </form>
      <nav className="drawer-links" aria-label="Side menu">
        {DRAWER_NAV.map(([href,key,ico])=>
          <Link key={href} href={href} className={active(href)?"active":""} onClick={()=>setOpen(false)}>
            {drawerLabel(key)}
            {href==="/cart"&&cartCount>0&&<span className="count-badge inline">{cartCount}</span>}
            {href==="/favourites"&&favs.length>0&&<span className="count-badge inline">{favs.length}</span>}
          </Link>)}
      </nav>
      <div className="drawer-foot">
        <GlobeIco/>
        <button className={lang==="en"?"active":""} onClick={()=>setLang("en")}>English</button>
        <button className={lang==="ar"?"active":""} onClick={()=>setLang("ar")}>العربية</button>
      </div>
    </aside>
    {cartCount>0 && !path.startsWith("/cart") && !path.startsWith("/checkout") &&
      <Link className="float-cart" href="/cart">{t.cartTitle} ({cartCount}) — {money(subtotal)}</Link>}
    <ToTop />
  </>;
}
function ToTop(){
  const [show,setShow]=useState(false);
  useEffect(()=>{ const f=()=>setShow(window.scrollY>700); f();
    window.addEventListener("scroll",f,{passive:true}); return ()=>window.removeEventListener("scroll",f); },[]);
  return show ? <button className="to-top" aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button> : null;
}
export function Footer() {
  const { t, toast } = useStore();
  return <footer><div className="wrap">
    <div className="footer-grid">
      <div>
        <Link href="/" className="logo"><span className="logo-mark"><ClocheIco/></span><span>{t.brand}<small>{t.brandSub}</small></span></Link>
        <p>{t.footerAbout}</p>
        <div className="socials">
          {[["","Instagram"],["","Facebook"],["","X"],["","YouTube"]].map(([ico,name])=>
            <button key={name} className="social-link" aria-label={name} title={name} onClick={()=>toast(t.socialToast(name))}>{name}</button>)}
        </div>
      </div>
      <div><h4>{t.quickLinks}</h4><div className="footer-links">
        {NAV.map(([href,key])=><Link key={href} href={href}>{t.nav[key]}</Link>)}
        <Link href="/favourites">{t.favTitle}</Link><Link href="/cart">{t.cartTitle}</Link>
      </div></div>
      <div><h4>{t.infoLinks}</h4><div className="footer-links">
        <Link href="/privacy">{t.nav.privacy}</Link>
        <Link href="/terms">{t.nav.terms}</Link>
        <Link href="/faq">{t.nav.faq}</Link>
        <Link href="/login">{t.nav.login}</Link>
        <Link href="/dashboard">{t.nav.dashboard}</Link>
        <Link href="/contact">{t.nav.contact}</Link>
      </div></div>
      <div><h4>{t.newsletter}</h4><p>{t.newsletterText}</p>
        <Newsletter />
        <p style={{marginTop:16}}>{t.hoursShort}<br/><span dir="ltr">+90 555 123 45 67</span></p>
      </div>
    </div>
    <div className="footer-bottom">© {new Date().getFullYear()} {t.rights}<br/><b>{t.crafted}</b></div>
  </div></footer>;
}
export function Newsletter(){
  const { t, toast } = useStore();
  const [email,setEmail]=useState(""); const [err,setErr]=useState("");
  const submit=()=>{ if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ setErr(t.errEmail); return; }
    setErr(""); setEmail(""); toast(t.subscribed); };
  return <div><div className="newsletter">
    <input value={email} onChange={e=>setEmail(e.target.value)} placeholder={t.emailPh} dir="ltr"
      style={{textAlign:"start"}} onKeyDown={e=>e.key==="Enter"&&submit()} />
    <button onClick={submit}>{t.subscribe}</button></div>
    {err && <span className="err" style={{color:"#ff9db4",fontSize:".82rem"}}>{err}</span>}</div>;
}

/* ================= Forms & sections ================= */
export function ReservationForm(){
  const { lang, t, addReservation, toast } = useStore();
  const today = new Date().toISOString().split("T")[0];
  const [form,setForm]=useState({date:today,time:"20:00",guests:2,area:"hall",name:"",phone:""});
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [confirmed,setConfirmed]=useState<Reservation|null>(null);
  const submit=()=>{ const e:Record<string,string>={};
    if(!form.date||form.date<today) e.date=t.errDate;
    if(form.name.trim().length<2) e.name=t.errResName;
    if(!phoneOk(form.phone)) e.phone=t.errPhone;
    setErrors(e); if(Object.keys(e).length) return;
    const r:Reservation={id:"RSV-"+Math.floor(1000+Math.random()*9000),...form,createdAt:Date.now()};
    setConfirmed(r); addReservation(r); toast(t.resToast); };
  const areaName=(k:string)=>AREAS.find(a=>a.key===k)?.name[lang]??k;
  return <div className="panel"><div className="form-grid">
    <div className="field"><label>{t.date}</label>
      <input type="date" min={today} value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
      {errors.date&&<span className="err">{errors.date}</span>}</div>
    <div className="field"><label>{t.time}</label>
      <select value={form.time} onChange={e=>setForm({...form,time:e.target.value})}>
        {TIMES.map(x=><option key={x} value={x}>{fmtTime(x,lang)}</option>)}</select></div>
    <div className="field"><label>{t.guests}</label>
      <select value={form.guests} onChange={e=>setForm({...form,guests:Number(e.target.value)})}>
        {[1,2,3,4,5,6,8,10,12].map(n=><option key={n} value={n}>{n} {t.guestWord(n)}</option>)}</select></div>
    <div className="field"><label>{t.resName}</label>
      <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={t.resNamePh} />
      {errors.name&&<span className="err">{errors.name}</span>}</div>
    <div className="field full"><label>{t.seating}</label><div className="area-options">
      {AREAS.map(a=><button key={a.key} type="button" className={`area-opt ${form.area===a.key?"active":""}`}
        onClick={()=>setForm({...form,area:a.key})}>{a.name[lang]}<small>{a.hint[lang]}</small></button>)}
    </div></div>
    <div className="field"><label>{t.phone}</label>
      <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="05xx xxx xx xx" inputMode="tel" />
      {errors.phone&&<span className="err">{errors.phone}</span>}</div>
    <div className="field" style={{justifyContent:"flex-end"}}>
      <button className="btn btn-primary" style={{width:"100%"}} onClick={submit}>{t.confirmRes}</button></div>
  </div>
  {confirmed && <div className="confirm-card">
    <h3>{t.resConfirmed(confirmed.name.split(" ")[0])}</h3>
    <span className="code-pill">{t.confCode}: {confirmed.id}</span>
    <div className="confirm-grid">
      <div><span>{t.cDate}</span><b>{confirmed.date}</b></div>
      <div><span>{t.cTime}</span><b>{fmtTime(confirmed.time,lang)}</b></div>
      <div><span>{t.cGuests}</span><b>{confirmed.guests}</b></div>
      <div><span>{t.cArea}</span><b>{areaName(confirmed.area)}</b></div>
    </div>
    <p style={{marginBottom:12}}>{t.resSaved}</p>
    <Link className="btn btn-primary" href="/dashboard">{t.viewDash}</Link>
  </div>}
  </div>;
}
export function ContactForm(){
  const { t, toast } = useStore();
  const [form,setForm]=useState({name:"",email:"",subject:0,msg:""});
  const [errors,setErrors]=useState<Record<string,string>>({});
  const submit=()=>{ const e:Record<string,string>={};
    if(form.name.trim().length<2) e.name=t.errName;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email=t.errEmail;
    if(form.msg.trim().length<5) e.msg=t.errMsg;
    setErrors(e); if(Object.keys(e).length) return;
    setForm({name:"",email:"",subject:0,msg:""}); toast(t.msgSent); };
  return <div className="panel" style={{padding:34}}>
    <h3 style={{color:"#fff",fontSize:"1.6rem",margin:"0 0 20px"}}>{t.sendMsg}</h3>
    <div className="form-grid">
      <div className="field"><label>{t.yourName}</label>
        <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={t.yourNamePh} />
        {errors.name&&<span className="err">{errors.name}</span>}</div>
      <div className="field"><label>{t.email}</label>
        <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@email.com" dir="ltr" style={{textAlign:"start"}} />
        {errors.email&&<span className="err">{errors.email}</span>}</div>
      <div className="field full"><label>{t.subject}</label>
        <select value={form.subject} onChange={e=>setForm({...form,subject:Number(e.target.value)})}>
          {t.subjects.map((s,i)=><option key={s} value={i}>{s}</option>)}</select></div>
      <div className="field full"><label>{t.message}</label>
        <textarea rows={4} value={form.msg} onChange={e=>setForm({...form,msg:e.target.value})} placeholder={t.msgPh} />
        {errors.msg&&<span className="err">{errors.msg}</span>}</div>
    </div>
    <button className="btn btn-primary" style={{width:"100%",marginTop:18}} onClick={submit}>{t.sendBtn}</button>
  </div>;
}
export function GalleryGrid(){
  const { lang } = useStore();
  const [lb,setLb]=useState<number|null>(null);
  useEffect(()=>{ document.body.style.overflow = lb!==null?"hidden":"";
    return ()=>{ document.body.style.overflow=""; }; },[lb]);
  return <>
    <div className="gallery">{GALLERY.map((g,i)=>
      <Reveal key={g.img+i} variant="zoom" delay={(i%4)*100}>
        <button className="g-item" onClick={()=>setLb(i)} aria-label={g.cap[lang]}>
          <img src={g.img} alt={g.cap[lang]} loading="lazy" /><span>{g.cap[lang]}</span></button>
      </Reveal>)}</div>
    {lb!==null && <div className="modal-wrap">
      <div className="overlay" onClick={()=>setLb(null)} />
      <div className="modal" style={{padding:22}}>
        <button className="close-x" onClick={()=>setLb(null)} aria-label="Close"></button>
        <img className="lightbox-img" src={GALLERY[lb].img} alt={GALLERY[lb].cap[lang]} />
        <div className="lb-nav">
          <button className="mini-btn" onClick={()=>setLb((lb-1+GALLERY.length)%GALLERY.length)}>‹</button>
          <span>{GALLERY[lb].cap[lang]} — {lb+1} / {GALLERY.length}</span>
          <button className="mini-btn" onClick={()=>setLb((lb+1)%GALLERY.length)}>›</button>
        </div></div></div>}
  </>;
}
export function ReviewsBox(){
  const { lang } = useStore();
  const [idx,setIdx]=useState(0);
  useEffect(()=>{ const id=setInterval(()=>setIdx(i=>(i+1)%REVIEWS.length),6000);
    return ()=>clearInterval(id); },[]);
  const r=REVIEWS[idx];
  return <Reveal variant="zoom"><div className="review-box">
    
    <p className="review-text">“{r.text[lang]}”</p>
    <div className="review-who"><b style={{color:"#fff"}}>{r.who[lang]}</b> — {r.role[lang]}</div>
    <div className="review-nav">
      <button className="icon-btn" aria-label="Previous" onClick={()=>setIdx((idx-1+REVIEWS.length)%REVIEWS.length)}>‹</button>
      {REVIEWS.map((_,i)=><button key={i} className={`dot ${i===idx?"active":""}`} aria-label={`${i+1}`} onClick={()=>setIdx(i)} />)}
      <button className="icon-btn" aria-label="Next" onClick={()=>setIdx((idx+1)%REVIEWS.length)}>›</button>
    </div></div></Reveal>;
}
export function useNow(){
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{ const id=setInterval(()=>setNow(Date.now()),1000); return ()=>clearInterval(id); },[]);
  return now;
}
export function OrderCard({ o }:{ o:Order }){
  const { lang, t, addToCart } = useStore();
  const now=useNow(); const st=orderStage(o,now);
  const stages=o.mode==="delivery"?t.stages:t.stagesPickup;
  const name=(i:CartItem)=>DISHES.find(d=>d.id===i.dishId)?.name[lang]??"";
  return <div className="record">
    <div className="record-head"><b>{t.orderNo} {o.id}</b>
      <span className={`status-pill ${st===2?"done":""}`}>{stages[st]}</span></div>
    <p>{o.items.map(i=>`${name(i)} ×${i.qty}`).join(lang==="ar"?"، ":", ")}<br/>
      {o.mode==="delivery"?t.deliveryTo:t.pickupFrom} • {t.totalWord} {money(o.total)} • {t.payments[o.payment]}</p>
    <div className="progress"><i style={{width:`${(st+1)*33.33}%`}} /></div>
    <div className="steps">{stages.map((s,i)=><span key={s} className={st>=i?"on":""}>{s}</span>)}</div>
    <div style={{marginTop:14,display:"flex",gap:9,flexWrap:"wrap"}}>
      <Link className="mini-btn" href={`/tracking?id=${o.id}`}>{t.liveTrack}</Link>
      <button className="mini-btn" onClick={()=>o.items.forEach(i=>addToCart({...i,key:i.key+"-re"+Date.now()}))}>{t.reorder}</button>
    </div></div>;
}
export function DashboardGrid(){
  const { lang, t, orders, reservations, cancelReservation, toast } = useStore();
  return <div className="dash-grid">
    <Reveal variant="from-right"><div className="dash-card">
      <h3>{t.myOrders}</h3><p className="sub">{t.ordersCount(orders.length)}</p>
      {orders.length===0
        ? <div className="empty" style={{padding:36}}><p>{t.noOrders}</p>
            <Link className="btn btn-primary" href="/menu">{t.browseMenuPlain}</Link></div>
        : orders.map(o=><OrderCard key={o.id} o={o} />)}
    </div></Reveal>
    <Reveal variant="from-left"><div className="dash-card">
      <h3>{t.myRes}</h3><p className="sub">{t.resCount(reservations.length)}</p>
      {reservations.length===0
        ? <div className="empty" style={{padding:36}}><p>{t.noRes}</p>
            <Link className="btn btn-primary" href="/reservations">{t.bookTable}</Link></div>
        : reservations.map(r=><div className="record" key={r.id}>
            <div className="record-head"><b>{t.confCode} {r.id}</b><span className="status-pill">{t.confirmedPill}</span></div>
            <p>{r.name} • {r.guests} {t.guestsWord}<br/>{r.date} — {fmtTime(r.time,lang)}<br/>
               {AREAS.find(a=>a.key===r.area)?.name[lang]}</p>
            <button className="mini-btn danger" onClick={()=>{cancelReservation(r.id); toast(t.resCancelled);}}>{t.cancelRes}</button>
          </div>)}
    </div></Reveal>
  </div>;
}

/* ================= Cart / checkout / tracking ================= */
export function CartItems(){
  const { lang, t, cart, setCart, toast } = useStore();
  const setQty=(key:string,qty:number)=>setCart(qty<=0?cart.filter(i=>i.key!==key)
    :cart.map(i=>i.key===key?{...i,qty}:i));
  if(!cart.length) return <div className="empty">
    <h3>{t.cartEmpty}</h3><p>{t.cartEmptyText}</p>
    <Link className="btn btn-primary" href="/menu">{t.browseMenuPlain}</Link></div>;
  return <div>
    {cart.map(i=>{ const d=DISHES.find(x=>x.id===i.dishId); const nm=d?.name[lang]??"";
      return <div className="cart-item" key={i.key}>
        <img src={i.img} alt={nm} />
        <div style={{flex:1}}><h4>{nm}</h4>
          <p className="opts">{optsText(i,lang,t)}{i.note?` •  ${i.note}`:""}</p>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,flexWrap:"wrap"}}>
            <span className="qty">
              <button aria-label="-" onClick={()=>setQty(i.key,i.qty-1)}>−</button>
              <b style={{minWidth:20,textAlign:"center"}}>{i.qty}</b>
              <button aria-label="+" onClick={()=>setQty(i.key,Math.min(20,i.qty+1))}>+</button>
            </span><b style={{color:"var(--rose-soft)"}}>{money(i.unit*i.qty)}</b>
          </div>
          <button className="remove-btn" onClick={()=>{setQty(i.key,0); toast(t.removed(nm));}}>{t.remove}</button>
        </div></div>; })}
    <button className="mini-btn danger" onClick={()=>{setCart([]); toast(t.cartCleared);}}>{t.clearCart}</button>
  </div>;
}
export function Totals({ mode }:{ mode:"delivery"|"pickup" }){
  const { t, subtotal } = useStore();
  const fee = mode==="pickup"||subtotal>=60||subtotal===0 ? 0 : 3;
  return <div className="totals">
    <div><span>{t.subtotal}</span><span>{money(subtotal)}</span></div>
    <div><span>{mode==="delivery"?t.deliveryFee:t.pickupFee}</span><span>{fee===0?t.free:money(fee)}</span></div>
    <div className="grand"><span>{t.grandTotal}</span><span>{money(subtotal+fee)}</span></div>
  </div>;
}
export function ModeSeg({ mode, setMode }:{ mode:"delivery"|"pickup"; setMode:(m:"delivery"|"pickup")=>void }){
  const { t } = useStore();
  return <div className="seg">
    <button className={mode==="delivery"?"active":""} onClick={()=>setMode("delivery")}>{t.delivery}</button>
    <button className={mode==="pickup"?"active":""} onClick={()=>setMode("pickup")}>{t.pickup}</button>
  </div>;
}
export function CheckoutForm(){
  const { t, cart, subtotal, addOrder, toast, user } = useStore();
  const router=useRouter();
  const [mode,setMode]=useState<"delivery"|"pickup">("delivery");
  const [form,setForm]=useState({name:"",phone:"",address:"",payment:0});
  useEffect(()=>{ if(user) setForm(f=>({...f,name:f.name||user.name})); },[user]);
  const [errors,setErrors]=useState<Record<string,string>>({});
  const fee=mode==="pickup"||subtotal>=60?0:3; const total=subtotal+fee;
  const place=()=>{ const e:Record<string,string>={};
    if(form.name.trim().length<2) e.name=t.errFullName;
    if(!phoneOk(form.phone)) e.phone=t.errPhone;
    if(mode==="delivery"&&form.address.trim().length<8) e.address=t.errAddress;
    setErrors(e); if(Object.keys(e).length){ toast(t.fixFields); return; }
    const o:Order={id:"DAR-"+Math.floor(1000+Math.random()*9000),items:cart,total,mode,
      name:form.name,phone:form.phone,address:form.address,payment:form.payment,createdAt:Date.now()};
    addOrder(o); router.push(`/tracking?id=${o.id}`); };
  if(!cart.length) return <CartItems/>;
  return <div className="dash-grid">
    <div className="dash-card">
      {user
        ? <p className="auth-note">{t.signedInNote(user.name)}</p>
        : <p className="auth-note">{t.guestNote} <Link href="/login">{t.loginForFaster}</Link></p>}
      <ModeSeg mode={mode} setMode={setMode} />
      <div className="form-grid" style={{gridTemplateColumns:"1fr"}}>
        <div className="field"><label>{t.fullName}</label>
          <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder={t.fullNamePh} />
          {errors.name&&<span className="err">{errors.name}</span>}</div>
        <div className="field"><label>{t.phoneNum}</label>
          <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="05xx xxx xx xx" inputMode="tel" />
          {errors.phone&&<span className="err">{errors.phone}</span>}</div>
        {mode==="delivery" && <div className="field"><label>{t.delAddress}</label>
          <textarea rows={2} value={form.address} onChange={e=>setForm({...form,address:e.target.value})} placeholder={t.delAddressPh} />
          {errors.address&&<span className="err">{errors.address}</span>}</div>}
        <div className="field"><label>{t.payment}</label>
          <select value={form.payment} onChange={e=>setForm({...form,payment:Number(e.target.value)})}>
            {t.payments.map((p,i)=><option key={p} value={i}>{p}</option>)}</select></div>
        <p style={{color:"var(--silver-3)",fontSize:".9rem",lineHeight:1.8,margin:0}}>{mode==="delivery"?t.etaDel:t.etaPick}</p>
      </div>
    </div>
    <div className="dash-card">
      <h3>{t.orderSummary}</h3><p className="sub">{t.cartTitle}</p>
      <CartItems/>
      <div style={{marginTop:18}}><Totals mode={mode}/></div>
      <div style={{display:"flex",gap:10,marginTop:16,flexWrap:"wrap"}}>
        <Link className="btn btn-ghost" href="/cart">{t.back}</Link>
        <button className="btn btn-primary" style={{flex:1}} onClick={place}>{t.confirmOrder(money(total))}</button>
      </div>
    </div>
  </div>;
}
export function TrackingView({ id }:{ id:string|null }){
  const { lang, t, orders } = useStore();
  const now=useNow();
  const order=useMemo(()=>orders.find(o=>o.id===id)??orders[0]??null,[orders,id]);
  if(!order) return <div className="empty">
    <h3>{t.noOrderTrack}</h3><p>{t.noOrderTrackText}</p>
    <Link className="btn btn-primary" href="/menu">{t.browseMenuPlain}</Link></div>;
  const st=orderStage(order,now);
  const stages=order.mode==="delivery"?t.stages:t.stagesPickup;
  const name=(i:CartItem)=>DISHES.find(d=>d.id===i.dishId)?.name[lang]??"";
  return <div className="panel" style={{maxWidth:760,marginInline:"auto"}}>
    <div className="track-hero">
      
      <h3 style={{color:"#fff",fontSize:"2rem",margin:"8px 0"}}>
        {st===2?(order.mode==="delivery"?t.onWay:t.readyPickup):t.thanksOrder}</h3>
      <p style={{color:"var(--silver-2)"}}>{t.orderNo} <span className="code-pill">{order.id}</span> • {order.name}</p>
    </div>
    <div className="progress" style={{height:12}}><i style={{width:`${(st+1)*33.33}%`}} /></div>
    <div className="steps" style={{fontSize:".95rem"}}>
      {stages.map((s,i)=><span key={s} className={st>=i?"on":""}>{st>=i?" ":"• "}{s}</span>)}
    </div>
    <div className="record" style={{marginTop:24}}>
      <p style={{margin:0}}>{order.items.map(i=>`${name(i)} ×${i.qty}`).join(lang==="ar"?"، ":", ")}<br/>
        {order.mode==="delivery"?` ${order.address}`:` ${t.addressVal}`}<br/>
         {t.payments[order.payment]} • {t.totalWord} <b style={{color:"#fff"}}>{money(order.total)}</b></p>
    </div>
    <p style={{color:"var(--silver-3)",textAlign:"center",fontSize:".92rem"}}>{t.trackNote}</p>
    <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
      <Link className="btn btn-primary" style={{flex:1}} href="/dashboard">{t.openDash}</Link>
      <Link className="btn btn-ghost" href="/menu">{t.browseMenuPlain}</Link>
    </div>
  </div>;
}
