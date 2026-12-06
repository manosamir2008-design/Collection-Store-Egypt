import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  CircleAlert,
  Facebook,
  Instagram,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from "lucide-react";

type Locale = "ar" | "en" | "fr" | "de" | "es" | "ru" | "tr";
type Category = "women" | "men" | "kids";
type Photo = { url: string; note: string };
type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  detail: string;
  photos: Photo[];
  cover: number;
};
type CartLine = { productId: string; quantity: number };
type Dictionary = Record<string, string>;

const translations: Record<Locale, Dictionary> = {
  ar: {
    tagline: "اختيارات تليق بك",
    newCollection: "تشكيلة جديدة",
    heroTitle: "أسلوبك،",
    heroAccent: "على طريقتك.",
    heroBody: "قطع مختارة بعناية لترافقك كل يوم. اكتشف تشكيلتنا الجديدة واستمتع بتجربة تسوّق أسهل.",
    shopNow: "تسوق التشكيلة",
    discover: "اكتشف المزيد",
    products: "المنتجات",
    women: "حريمي",
    men: "رجالي",
    kids: "أطفالي",
    all: "الكل",
    whyUs: "ليه إحنا",
    contact: "تواصل معنا",
    orderNow: "اطلب الآن",
    searchPlaceholder: "ابحث عن منتج...",
    featured: "اختياراتنا لك",
    featuredBody: "قطع مميزة تجمع بين الراحة والتفاصيل الجميلة.",
    allProducts: "عرض كل المنتجات",
    addToCart: "أضف للسلة",
    details: "تفاصيل المنتج",
    cart: "سلة التسوق",
    emptyCart: "سلتك لسه فاضية",
    emptyCartHint: "اختار القطع اللي بتحبها وإحنا نجهزها لك.",
    total: "الإجمالي",
    continueShopping: "مواصلة التسوق",
    secureTitle: "شحن آمن وسريع",
    secureText: "شحن آمن وسريع لجميع محافظات مصر.",
    qualityTitle: "جودة مضمونة",
    qualityText: "خامات مضمونة وعالية الجودة تناسب ذوقك تماماً.",
    priceTitle: "أسعار تناسب الجميع",
    priceText: "أسعارنا تناسب الجميع، الحق العروض ومتفكرش كتير.",
    returnTitle: "تنويه مهم",
    returnText: "الاسترجاع والاستبدال خلال وجود المندوب فقط. برجاء معاينة المنتجات جيداً قبل مغادرة المندوب.",
    whyLead: "تجربة تسوّق على مزاجك",
    contactLead: "إحنا دايماً قريبين منك",
    contactDesc: "لأي استفسار أو مساعدة في اختيار مقاسك، كلمنا على الرقم:",
    callUs: "اتصل بنا",
    whatsappUs: "راسلنا على واتساب",
    name: "الاسم",
    address: "العنوان بالتفصيل",
    phone: "رقم الهاتف",
    governorate: "المحافظة",
    chooseGovernorate: "اختر المحافظة",
    chooseProduct: "ابحث واختر المنتج",
    height: "الطول (سم)",
    weight: "الوزن (كجم)",
    foundUs: "عرفتنا منين؟",
    otherInfo: "معلومات أخرى",
    placeOrder: "أرسل الطلب على واتساب",
    orderHint: "هنراجع طلبك ونتواصل معاك لتأكيد التفاصيل.",
    chooseAtLeastOne: "أضف منتجاً واحداً على الأقل لإتمام الطلب.",
    selectProduct: "اختر منتجاً",
    orderSent: "تم تجهيز طلبك ليرسل عبر واتساب.",
    admin: "إدارة المتجر",
    adminTitle: "إدارة Collection Store",
    adminNote: "لوحة تجريبية: التغييرات محفوظة على هذا المتصفح فقط. إدارة آمنة ومتاحة لكل العملاء تتطلب خادماً.",
    addProduct: "إضافة منتج",
    editProduct: "تعديل المنتج",
    productName: "اسم المنتج",
    productDetail: "تفاصيل المنتج",
    price: "السعر بالجنيه",
    oldPrice: "السعر قبل الخصم (اختياري)",
    category: "القسم",
    productPhotos: "صور المنتج (حتى 10 صور)",
    photoUrl: "رابط الصورة",
    uploadImage: "رفع صورة",
    primaryPhoto: "الصورة الرئيسية",
    photoNote: "وصف الصورة (اختياري)",
    save: "حفظ المنتج",
    cancel: "إلغاء",
    delete: "حذف",
    links: "روابط التواصل",
    addLink: "إضافة رابط",
    linkName: "اسم الرابط",
    linkUrl: "الرابط",
    admins: "المشرفون",
    addAdmin: "إضافة مشرف",
    adminEmail: "البريد الإلكتروني للمشرف",
    saved: "تم الحفظ",
    added: "تمت الإضافة إلى السلة",
    storageError: "تعذر حفظ التغييرات في هذا المتصفح. قد تكون مساحة التخزين ممتلئة.",
    deleteConfirm: "هل أنت متأكد من حذف هذا المنتج؟",
    noProducts: "لا توجد منتجات في هذا القسم حالياً.",
    sale: "عرض",
    egp: "ج.م",
    collection: "تشكيلة مختارة",
    productsCount: "منتجات مختارة بعناية",
    shipment: "توصيل لجميع المحافظات",
    photos: "صور",
    rights: "كل الحقوق محفوظة.",
  },
  en: {
    tagline: "Pieces that feel like you",
    newCollection: "NEW COLLECTION",
    heroTitle: "Your style,",
    heroAccent: "your way.",
    heroBody: "Thoughtfully selected pieces for every day. Explore our latest collection and enjoy a simpler way to shop.",
    shopNow: "Shop the collection",
    discover: "Discover more",
    products: "Shop",
    women: "Women",
    men: "Men",
    kids: "Kids",
    all: "All",
    whyUs: "Why us",
    contact: "Contact",
    orderNow: "Order now",
    searchPlaceholder: "Search products...",
    featured: "Selected for you",
    featuredBody: "Special pieces that bring comfort and thoughtful detail together.",
    allProducts: "View all products",
    addToCart: "Add to bag",
    details: "Product details",
    cart: "Your bag",
    emptyCart: "Your bag is empty",
    emptyCartHint: "Find something you love and we'll get it ready for you.",
    total: "Total",
    continueShopping: "Continue shopping",
    secureTitle: "Fast, secure delivery",
    secureText: "Fast, secure shipping to every governorate in Egypt.",
    qualityTitle: "Quality you can trust",
    qualityText: "Dependable, high-quality fabrics chosen to suit your taste.",
    priceTitle: "Something for every budget",
    priceText: "Fair prices for everyone. Catch a great offer while it lasts.",
    returnTitle: "A quick reminder",
    returnText: "Returns and exchanges are available only while the courier is present. Please inspect your items before the courier leaves.",
    whyLead: "A shopping experience made for you",
    contactLead: "We're always here to help",
    contactDesc: "Questions or need help choosing a size? Call us at:",
    callUs: "Call us",
    whatsappUs: "Chat on WhatsApp",
    name: "Full name",
    address: "Full address",
    phone: "Phone number",
    governorate: "Governorate",
    chooseGovernorate: "Choose a governorate",
    chooseProduct: "Search and choose a product",
    height: "Height (cm)",
    weight: "Weight (kg)",
    foundUs: "How did you hear about us?",
    otherInfo: "Additional information",
    placeOrder: "Send order on WhatsApp",
    orderHint: "We'll review your order and contact you to confirm the details.",
    chooseAtLeastOne: "Add at least one product to place an order.",
    selectProduct: "Select a product",
    orderSent: "Your order is ready to send via WhatsApp.",
    admin: "Store admin",
    adminTitle: "Collection Store management",
    adminNote: "Demo dashboard: changes are saved in this browser only. Secure customer-wide management requires a server.",
    addProduct: "Add a product",
    editProduct: "Edit product",
    productName: "Product name",
    productDetail: "Product details",
    price: "Price (EGP)",
    oldPrice: "Original price (optional)",
    category: "Category",
    productPhotos: "Product photos (up to 10)",
    photoUrl: "Image URL",
    uploadImage: "Upload image",
    primaryPhoto: "Main photo",
    photoNote: "Photo description (optional)",
    save: "Save product",
    cancel: "Cancel",
    delete: "Delete",
    links: "Contact links",
    addLink: "Add a link",
    linkName: "Link label",
    linkUrl: "Link URL",
    admins: "Administrators",
    addAdmin: "Add administrator",
    adminEmail: "Administrator email",
    saved: "Saved",
    added: "Added to your bag",
    storageError: "Changes could not be saved in this browser. Storage may be full.",
    deleteConfirm: "Are you sure you want to delete this product?",
    noProducts: "There are no products in this category yet.",
    sale: "SALE",
    egp: "EGP",
    collection: "CURATED COLLECTION",
    productsCount: "Thoughtfully selected pieces",
    shipment: "Delivery across Egypt",
    photos: "photos",
    rights: "All rights reserved.",
  },
  fr: {
    tagline: "Des pièces qui vous ressemblent",
    newCollection: "NOUVELLE COLLECTION",
    heroTitle: "Votre style,",
    heroAccent: "à votre façon.",
    heroBody: "Des pièces soigneusement choisies pour vous accompagner chaque jour. Découvrez notre nouvelle collection et profitez d’un shopping plus simple.",
    shopNow: "Découvrir la collection",
    discover: "En savoir plus",
    products: "Boutique",
    women: "Femme",
    men: "Homme",
    kids: "Enfant",
    all: "Tout",
    whyUs: "Pourquoi nous",
    contact: "Contact",
    orderNow: "Commander",
    searchPlaceholder: "Rechercher un article...",
    featured: "Notre sélection",
    featuredBody: "Des pièces uniques qui allient confort et beaux détails.",
    allProducts: "Voir tous les articles",
    addToCart: "Ajouter au panier",
    details: "Détails de l’article",
    cart: "Votre panier",
    emptyCart: "Votre panier est vide",
    emptyCartHint: "Choisissez vos articles préférés et nous les préparons pour vous.",
    total: "Total",
    continueShopping: "Continuer vos achats",
    secureTitle: "Livraison rapide et sûre",
    secureText: "Livraison rapide et sûre dans tous les gouvernorats d’Égypte.",
    qualityTitle: "Qualité garantie",
    qualityText: "Des matières fiables et de haute qualité, choisies selon vos goûts.",
    priceTitle: "Des prix pour tous",
    priceText: "Des prix accessibles à tous : profitez de nos offres sans attendre.",
    returnTitle: "Information importante",
    returnText: "Les retours et échanges sont possibles uniquement en présence du livreur. Veuillez vérifier vos articles avant son départ.",
    whyLead: "Une expérience shopping qui vous ressemble",
    contactLead: "Nous sommes toujours à votre écoute",
    contactDesc: "Une question ou besoin d’aide pour choisir une taille ? Appelez-nous au :",
    callUs: "Appelez-nous",
    whatsappUs: "Écrivez-nous sur WhatsApp",
    name: "Nom complet",
    address: "Adresse détaillée",
    phone: "Téléphone",
    governorate: "Gouvernorat",
    chooseGovernorate: "Choisir un gouvernorat",
    chooseProduct: "Rechercher et choisir un article",
    height: "Taille (cm)",
    weight: "Poids (kg)",
    foundUs: "Comment nous avez-vous connus ?",
    otherInfo: "Autres informations",
    placeOrder: "Envoyer la commande sur WhatsApp",
    orderHint: "Nous vérifierons votre commande et vous contacterons pour la confirmer.",
    chooseAtLeastOne: "Ajoutez au moins un article pour commander.",
    selectProduct: "Choisir un article",
    orderSent: "Votre commande est prête à être envoyée sur WhatsApp.",
    admin: "Gestion de la boutique",
    adminTitle: "Gestion de Collection Store",
    adminNote: "Démo : les changements sont enregistrés uniquement dans ce navigateur. Une gestion sécurisée nécessite un serveur.",
    addProduct: "Ajouter un article",
    editProduct: "Modifier l’article",
    productName: "Nom de l’article",
    productDetail: "Détails de l’article",
    price: "Prix (EGP)",
    oldPrice: "Prix initial (facultatif)",
    category: "Catégorie",
    productPhotos: "Photos de l’article (jusqu’à 10)",
    photoUrl: "Lien de l’image",
    uploadImage: "Importer une image",
    primaryPhoto: "Photo principale",
    photoNote: "Description de la photo (facultatif)",
    save: "Enregistrer l’article",
    cancel: "Annuler",
    delete: "Supprimer",
    links: "Liens de contact",
    addLink: "Ajouter un lien",
    linkName: "Nom du lien",
    linkUrl: "Adresse du lien",
    admins: "Administrateurs",
    addAdmin: "Ajouter un administrateur",
    adminEmail: "E-mail de l’administrateur",
    saved: "Enregistré",
    added: "Ajouté au panier",
    storageError: "Impossible d’enregistrer les changements dans ce navigateur. L’espace de stockage est peut-être plein.",
    deleteConfirm: "Voulez-vous vraiment supprimer cet article ?",
    noProducts: "Aucun article dans cette catégorie pour le moment.",
    sale: "PROMO",
    egp: "EGP",
    collection: "COLLECTION CHOISIE",
    productsCount: "Des pièces choisies avec soin",
    shipment: "Livraison dans toute l’Égypte",
    photos: "photos",
    rights: "Tous droits réservés.",
  },
  de: {
    tagline: "Stücke, die zu dir passen",
    newCollection: "NEUE KOLLEKTION",
    heroTitle: "Dein Stil,",
    heroAccent: "dein Weg.",
    heroBody: "Sorgfältig ausgewählte Stücke für jeden Tag. Entdecke unsere neue Kollektion und genieße ein einfacheres Einkaufserlebnis.",
    shopNow: "Kollektion entdecken",
    discover: "Mehr erfahren",
    products: "Shop",
    women: "Damen",
    men: "Herren",
    kids: "Kinder",
    all: "Alle",
    whyUs: "Warum wir",
    contact: "Kontakt",
    orderNow: "Jetzt bestellen",
    searchPlaceholder: "Produkte suchen...",
    featured: "Unsere Auswahl",
    featuredBody: "Besondere Stücke, die Komfort und liebevolle Details verbinden.",
    allProducts: "Alle Produkte ansehen",
    addToCart: "In den Warenkorb",
    details: "Produktdetails",
    cart: "Dein Warenkorb",
    emptyCart: "Dein Warenkorb ist leer",
    emptyCartHint: "Finde deine Lieblingsstücke – wir bereiten sie für dich vor.",
    total: "Gesamt",
    continueShopping: "Weiter einkaufen",
    secureTitle: "Schnelle, sichere Lieferung",
    secureText: "Schneller und sicherer Versand in alle Gouvernements Ägyptens.",
    qualityTitle: "Verlässliche Qualität",
    qualityText: "Hochwertige, verlässliche Materialien passend zu deinem Geschmack.",
    priceTitle: "Preise für jedes Budget",
    priceText: "Faire Preise für alle. Sichere dir unsere Angebote, solange sie gelten.",
    returnTitle: "Wichtiger Hinweis",
    returnText: "Rückgabe und Umtausch sind nur möglich, solange der Kurier anwesend ist. Bitte prüfe die Ware, bevor er geht.",
    whyLead: "Ein Einkaufserlebnis ganz nach deinem Geschmack",
    contactLead: "Wir sind immer für dich da",
    contactDesc: "Fragen oder Hilfe bei der Größenwahl? Ruf uns an unter:",
    callUs: "Ruf uns an",
    whatsappUs: "Schreib uns auf WhatsApp",
    name: "Vollständiger Name",
    address: "Vollständige Adresse",
    phone: "Telefonnummer",
    governorate: "Gouvernement",
    chooseGovernorate: "Gouvernement auswählen",
    chooseProduct: "Produkt suchen und auswählen",
    height: "Größe (cm)",
    weight: "Gewicht (kg)",
    foundUs: "Wie hast du von uns erfahren?",
    otherInfo: "Weitere Informationen",
    placeOrder: "Bestellung über WhatsApp senden",
    orderHint: "Wir prüfen deine Bestellung und melden uns zur Bestätigung.",
    chooseAtLeastOne: "Füge mindestens ein Produkt hinzu, um zu bestellen.",
    selectProduct: "Produkt auswählen",
    orderSent: "Deine Bestellung kann jetzt über WhatsApp gesendet werden.",
    admin: "Shop-Verwaltung",
    adminTitle: "Collection Store verwalten",
    adminNote: "Demo: Änderungen werden nur in diesem Browser gespeichert. Für eine sichere Verwaltung ist ein Server nötig.",
    addProduct: "Produkt hinzufügen",
    editProduct: "Produkt bearbeiten",
    productName: "Produktname",
    productDetail: "Produktdetails",
    price: "Preis (EGP)",
    oldPrice: "Alter Preis (optional)",
    category: "Kategorie",
    productPhotos: "Produktfotos (bis zu 10)",
    photoUrl: "Bild-URL",
    uploadImage: "Bild hochladen",
    primaryPhoto: "Hauptbild",
    photoNote: "Bildbeschreibung (optional)",
    save: "Produkt speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    links: "Kontaktlinks",
    addLink: "Link hinzufügen",
    linkName: "Linkname",
    linkUrl: "Link-URL",
    admins: "Administratoren",
    addAdmin: "Administrator hinzufügen",
    adminEmail: "E-Mail-Adresse",
    saved: "Gespeichert",
    added: "Zum Warenkorb hinzugefügt",
    storageError: "Änderungen konnten nicht gespeichert werden. Möglicherweise ist der Speicher voll.",
    deleteConfirm: "Möchtest du dieses Produkt wirklich löschen?",
    noProducts: "In dieser Kategorie gibt es noch keine Produkte.",
    sale: "ANGEBOT",
    egp: "EGP",
    collection: "AUSGEWÄHLTE KOLLEKTION",
    productsCount: "Sorgfältig ausgewählte Stücke",
    shipment: "Lieferung in ganz Ägypten",
    photos: "Fotos",
    rights: "Alle Rechte vorbehalten.",
  },
  es: {
    tagline: "Prendas que hablan de ti",
    newCollection: "NUEVA COLECCIÓN",
    heroTitle: "Tu estilo,",
    heroAccent: "a tu manera.",
    heroBody: "Prendas seleccionadas con cuidado para acompañarte cada día. Descubre nuestra nueva colección y disfruta de una forma más fácil de comprar.",
    shopNow: "Ver colección",
    discover: "Descubrir más",
    products: "Tienda",
    women: "Mujer",
    men: "Hombre",
    kids: "Niños",
    all: "Todo",
    whyUs: "Por qué elegirnos",
    contact: "Contacto",
    orderNow: "Pedir ahora",
    searchPlaceholder: "Buscar productos...",
    featured: "Nuestra selección",
    featuredBody: "Prendas especiales que combinan comodidad y buenos detalles.",
    allProducts: "Ver todos los productos",
    addToCart: "Añadir a la cesta",
    details: "Detalles del producto",
    cart: "Tu cesta",
    emptyCart: "Tu cesta está vacía",
    emptyCartHint: "Elige tus prendas favoritas y las prepararemos para ti.",
    total: "Total",
    continueShopping: "Seguir comprando",
    secureTitle: "Envío rápido y seguro",
    secureText: "Envío rápido y seguro a todas las gobernaciones de Egipto.",
    qualityTitle: "Calidad garantizada",
    qualityText: "Tejidos fiables y de gran calidad que se adaptan a tu estilo.",
    priceTitle: "Precios para todos",
    priceText: "Precios para todos los bolsillos. Aprovecha nuestras ofertas.",
    returnTitle: "Aviso importante",
    returnText: "Solo se admiten cambios y devoluciones mientras esté presente el repartidor. Revisa bien los productos antes de que se marche.",
    whyLead: "Una experiencia de compra a tu gusto",
    contactLead: "Siempre estamos aquí para ayudarte",
    contactDesc: "¿Tienes preguntas o necesitas ayuda con la talla? Llámanos al:",
    callUs: "Llámanos",
    whatsappUs: "Escríbenos por WhatsApp",
    name: "Nombre completo",
    address: "Dirección detallada",
    phone: "Teléfono",
    governorate: "Gobernación",
    chooseGovernorate: "Elige una gobernación",
    chooseProduct: "Busca y elige un producto",
    height: "Altura (cm)",
    weight: "Peso (kg)",
    foundUs: "¿Cómo nos conociste?",
    otherInfo: "Información adicional",
    placeOrder: "Enviar pedido por WhatsApp",
    orderHint: "Revisaremos tu pedido y contactaremos contigo para confirmarlo.",
    chooseAtLeastOne: "Añade al menos un producto para hacer el pedido.",
    selectProduct: "Selecciona un producto",
    orderSent: "Tu pedido está listo para enviarse por WhatsApp.",
    admin: "Administrar tienda",
    adminTitle: "Administración de Collection Store",
    adminNote: "Demo: los cambios se guardan solo en este navegador. La gestión segura requiere un servidor.",
    addProduct: "Añadir producto",
    editProduct: "Editar producto",
    productName: "Nombre del producto",
    productDetail: "Detalles del producto",
    price: "Precio (EGP)",
    oldPrice: "Precio anterior (opcional)",
    category: "Categoría",
    productPhotos: "Fotos del producto (hasta 10)",
    photoUrl: "URL de la imagen",
    uploadImage: "Subir imagen",
    primaryPhoto: "Foto principal",
    photoNote: "Descripción de la foto (opcional)",
    save: "Guardar producto",
    cancel: "Cancelar",
    delete: "Eliminar",
    links: "Enlaces de contacto",
    addLink: "Añadir enlace",
    linkName: "Nombre del enlace",
    linkUrl: "URL del enlace",
    admins: "Administradores",
    addAdmin: "Añadir administrador",
    adminEmail: "Correo del administrador",
    saved: "Guardado",
    added: "Añadido a la cesta",
    storageError: "No se pudieron guardar los cambios. Es posible que el almacenamiento esté lleno.",
    deleteConfirm: "¿Seguro que quieres eliminar este producto?",
    noProducts: "Aún no hay productos en esta categoría.",
    sale: "OFERTA",
    egp: "EGP",
    collection: "COLECCIÓN SELECCIONADA",
    productsCount: "Prendas seleccionadas con cuidado",
    shipment: "Envíos por todo Egipto",
    photos: "fotos",
    rights: "Todos los derechos reservados.",
  },
  ru: {
    tagline: "Вещи, которые подходят именно вам",
    newCollection: "НОВАЯ КОЛЛЕКЦИЯ",
    heroTitle: "Ваш стиль —",
    heroAccent: "ваши правила.",
    heroBody: "Тщательно отобранные вещи на каждый день. Откройте для себя новую коллекцию и наслаждайтесь удобными покупками.",
    shopNow: "Смотреть коллекцию",
    discover: "Узнать больше",
    products: "Каталог",
    women: "Женщинам",
    men: "Мужчинам",
    kids: "Детям",
    all: "Все",
    whyUs: "Почему мы",
    contact: "Контакты",
    orderNow: "Заказать",
    searchPlaceholder: "Поиск товаров...",
    featured: "Наш выбор для вас",
    featuredBody: "Особенные вещи, в которых сочетаются комфорт и внимание к деталям.",
    allProducts: "Все товары",
    addToCart: "В корзину",
    details: "Описание товара",
    cart: "Корзина",
    emptyCart: "В корзине пока пусто",
    emptyCartHint: "Выберите то, что вам понравится, а мы подготовим заказ.",
    total: "Итого",
    continueShopping: "Продолжить покупки",
    secureTitle: "Быстрая и безопасная доставка",
    secureText: "Быстрая и безопасная доставка во все мухафазы Египта.",
    qualityTitle: "Проверенное качество",
    qualityText: "Надёжные ткани высокого качества, которые соответствуют вашему вкусу.",
    priceTitle: "Доступные цены",
    priceText: "Цены для каждого. Успейте воспользоваться нашими предложениями.",
    returnTitle: "Важное уведомление",
    returnText: "Возврат и обмен возможны только в присутствии курьера. Пожалуйста, проверьте товары до его ухода.",
    whyLead: "Покупки в вашем стиле",
    contactLead: "Мы всегда готовы помочь",
    contactDesc: "Есть вопросы или нужна помощь с выбором размера? Позвоните нам:",
    callUs: "Позвонить",
    whatsappUs: "Написать в WhatsApp",
    name: "Полное имя",
    address: "Подробный адрес",
    phone: "Номер телефона",
    governorate: "Мухафаза",
    chooseGovernorate: "Выберите мухафазу",
    chooseProduct: "Найдите и выберите товар",
    height: "Рост (см)",
    weight: "Вес (кг)",
    foundUs: "Как вы о нас узнали?",
    otherInfo: "Дополнительная информация",
    placeOrder: "Отправить заказ через WhatsApp",
    orderHint: "Мы проверим заказ и свяжемся с вами для подтверждения.",
    chooseAtLeastOne: "Добавьте хотя бы один товар, чтобы оформить заказ.",
    selectProduct: "Выберите товар",
    orderSent: "Заказ готов к отправке через WhatsApp.",
    admin: "Управление магазином",
    adminTitle: "Управление Collection Store",
    adminNote: "Демо: изменения сохраняются только в этом браузере. Для безопасного управления нужен сервер.",
    addProduct: "Добавить товар",
    editProduct: "Изменить товар",
    productName: "Название товара",
    productDetail: "Описание товара",
    price: "Цена (EGP)",
    oldPrice: "Старая цена (необязательно)",
    category: "Категория",
    productPhotos: "Фотографии товара (до 10)",
    photoUrl: "Ссылка на изображение",
    uploadImage: "Загрузить фото",
    primaryPhoto: "Главное фото",
    photoNote: "Описание фото (необязательно)",
    save: "Сохранить товар",
    cancel: "Отмена",
    delete: "Удалить",
    links: "Ссылки для связи",
    addLink: "Добавить ссылку",
    linkName: "Название ссылки",
    linkUrl: "Адрес ссылки",
    admins: "Администраторы",
    addAdmin: "Добавить администратора",
    adminEmail: "Электронная почта администратора",
    saved: "Сохранено",
    added: "Добавлено в корзину",
    storageError: "Не удалось сохранить изменения. Возможно, хранилище заполнено.",
    deleteConfirm: "Вы действительно хотите удалить этот товар?",
    noProducts: "В этой категории пока нет товаров.",
    sale: "СКИДКА",
    egp: "EGP",
    collection: "ПОДБОРКА ДЛЯ ВАС",
    productsCount: "Тщательно отобранные вещи",
    shipment: "Доставка по всему Египту",
    photos: "фото",
    rights: "Все права защищены.",
  },
  tr: {
    tagline: "Sana yakışan parçalar",
    newCollection: "YENİ KOLEKSİYON",
    heroTitle: "Tarzın,",
    heroAccent: "senin seçimin.",
    heroBody: "Her gününe eşlik etmesi için özenle seçilmiş parçalar. Yeni koleksiyonumuzu keşfet ve daha kolay bir alışveriş deneyiminin tadını çıkar.",
    shopNow: "Koleksiyonu keşfet",
    discover: "Daha fazlası",
    products: "Alışveriş",
    women: "Kadın",
    men: "Erkek",
    kids: "Çocuk",
    all: "Tümü",
    whyUs: "Neden biz",
    contact: "İletişim",
    orderNow: "Şimdi sipariş ver",
    searchPlaceholder: "Ürün ara...",
    featured: "Senin için seçtiklerimiz",
    featuredBody: "Konforu ve güzel detayları bir araya getiren özel parçalar.",
    allProducts: "Tüm ürünleri gör",
    addToCart: "Sepete ekle",
    details: "Ürün detayları",
    cart: "Alışveriş sepetin",
    emptyCart: "Sepetin henüz boş",
    emptyCartHint: "Beğendiğin parçaları seç, senin için hazırlayalım.",
    total: "Toplam",
    continueShopping: "Alışverişe devam et",
    secureTitle: "Hızlı ve güvenli teslimat",
    secureText: "Mısır'ın tüm illerine hızlı ve güvenli teslimat.",
    qualityTitle: "Güvenilir kalite",
    qualityText: "Zevkine uygun, güvenilir ve yüksek kaliteli kumaşlar.",
    priceTitle: "Her bütçeye uygun",
    priceText: "Herkese uygun fiyatlar. Fırsatları kaçırma.",
    returnTitle: "Önemli hatırlatma",
    returnText: "İade ve değişim yalnızca kurye yanınızdayken yapılabilir. Kurye ayrılmadan önce ürünleri kontrol edin.",
    whyLead: "Tam sana göre bir alışveriş deneyimi",
    contactLead: "Yardım etmek için buradayız",
    contactDesc: "Sorun mu var veya beden seçimi için yardıma mı ihtiyacın var? Bizi ara:",
    callUs: "Bizi ara",
    whatsappUs: "WhatsApp'tan yaz",
    name: "Ad soyad",
    address: "Açık adres",
    phone: "Telefon numarası",
    governorate: "İl",
    chooseGovernorate: "İl seç",
    chooseProduct: "Ürün ara ve seç",
    height: "Boy (cm)",
    weight: "Kilo (kg)",
    foundUs: "Bizi nereden duydun?",
    otherInfo: "Diğer bilgiler",
    placeOrder: "Siparişi WhatsApp ile gönder",
    orderHint: "Siparişini kontrol edip onay için seninle iletişime geçeceğiz.",
    chooseAtLeastOne: "Sipariş vermek için en az bir ürün ekle.",
    selectProduct: "Ürün seç",
    orderSent: "Siparişin WhatsApp üzerinden gönderilmeye hazır.",
    admin: "Mağaza yönetimi",
    adminTitle: "Collection Store yönetimi",
    adminNote: "Demo: değişiklikler yalnızca bu tarayıcıya kaydedilir. Güvenli yönetim için sunucu gerekir.",
    addProduct: "Ürün ekle",
    editProduct: "Ürünü düzenle",
    productName: "Ürün adı",
    productDetail: "Ürün detayları",
    price: "Fiyat (EGP)",
    oldPrice: "Eski fiyat (isteğe bağlı)",
    category: "Kategori",
    productPhotos: "Ürün fotoğrafları (en fazla 10)",
    photoUrl: "Görsel bağlantısı",
    uploadImage: "Fotoğraf yükle",
    primaryPhoto: "Ana fotoğraf",
    photoNote: "Fotoğraf açıklaması (isteğe bağlı)",
    save: "Ürünü kaydet",
    cancel: "İptal",
    delete: "Sil",
    links: "İletişim bağlantıları",
    addLink: "Bağlantı ekle",
    linkName: "Bağlantı adı",
    linkUrl: "Bağlantı adresi",
    admins: "Yöneticiler",
    addAdmin: "Yönetici ekle",
    adminEmail: "Yönetici e-postası",
    saved: "Kaydedildi",
    added: "Sepete eklendi",
    storageError: "Değişiklikler kaydedilemedi. Tarayıcı depolama alanı dolu olabilir.",
    deleteConfirm: "Bu ürünü silmek istediğine emin misin?",
    noProducts: "Bu kategoride henüz ürün yok.",
    sale: "İNDİRİM",
    egp: "EGP",
    collection: "ÖZENLE SEÇİLDİ",
    productsCount: "Özenle seçilmiş parçalar",
    shipment: "Mısır genelinde teslimat",
    photos: "fotoğraf",
    rights: "Tüm hakları saklıdır.",
  },
};

const governorates = [
  "القاهرة", "الجيزة", "الإسكندرية", "الدقهلية", "البحر الأحمر", "البحيرة", "الفيوم",
  "الغربية", "الإسماعيلية", "المنوفية", "المنيا", "القليوبية", "الوادي الجديد", "السويس",
  "أسوان", "أسيوط", "بني سويف", "بورسعيد", "دمياط", "الشرقية", "جنوب سيناء", "كفر الشيخ",
  "مطروح", "الأقصر", "قنا", "شمال سيناء", "سوهاج",
];
const referralOptions = ["فيس بوك", "واتساب", "إنستجرام", "تيك توك", "تليجرام", "أصحابك"];
const phoneNumber = "01147405828";
const whatsappNumber = "201147405828";
const defaultAdmins = ["manoreda683@gmail.com"];
const initialProducts: Product[] = [
  {
    id: "look-01",
    name: "طقم كاجوال أنيق",
    category: "women",
    price: 690,
    oldPrice: 850,
    detail: "طقم عملي بخامة مريحة وناعمة، مثالي للخروجات اليومية. قصة أنيقة وتفاصيل بسيطة تناسب ذوقك.",
    photos: [
      { url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85", note: "إطلالة يومية سهلة التنسيق" },
      { url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85", note: "تفاصيل القماش والقصة" },
    ],
    cover: 0,
  },
  {
    id: "look-02",
    name: "قميص لينين كلاسيك",
    category: "men",
    price: 540,
    detail: "قميص بتصميم كلاسيكي وخامة لطيفة على البشرة. قطعة أساسية تجمع بين الراحة والمظهر المرتب.",
    photos: [
      { url: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85", note: "قصة كلاسيكية لكل يوم" },
      { url: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=85", note: "نسيج ناعم ومريح" },
    ],
    cover: 0,
  },
  {
    id: "look-03",
    name: "إطلالة مرحة للصغار",
    category: "kids",
    price: 420,
    detail: "ملابس أطفال مريحة للحركة واللعب، بخامات ناعمة وألوان جميلة تناسب يومهم الطويل.",
    photos: [
      { url: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=85", note: "راحة وحركة طول اليوم" },
      { url: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85", note: "ألوان مرحة للصغار" },
    ],
    cover: 0,
  },
  {
    id: "look-04",
    name: "فستان يومي ناعم",
    category: "women",
    price: 760,
    detail: "فستان مريح بتصميم انسيابي وتفاصيل رقيقة، اختيار لطيف لمشاويرك ومناسباتك البسيطة.",
    photos: [
      { url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85", note: "تصميم انسيابي أنيق" },
    ],
    cover: 0,
  },
];

type LinkItem = { label: string; url: string };
const defaultLinks: LinkItem[] = [
  { label: "Instagram", url: "https://instagram.com/" },
  { label: "TikTok", url: "https://tiktok.com/" },
  { label: "Facebook", url: "https://facebook.com/" },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function persistToStorage(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function App() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [products, setProducts] = useState<Product[]>(() => loadFromStorage("cs-products", initialProducts));
  const [cart, setCart] = useState<CartLine[]>(() => loadFromStorage("cs-cart", []));
  const [admins, setAdmins] = useState<string[]>(() => loadFromStorage("cs-admins", defaultAdmins));
  const [links, setLinks] = useState<LinkItem[]>(() => loadFromStorage("cs-links", defaultLinks));
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminMode, setAdminMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState("");
  const [checkout, setCheckout] = useState({
    name: "", address: "", phone: "", governorate: "", productId: "",
    height: "", weight: "", referral: "", other: "",
  });
  const [productQuery, setProductQuery] = useState("");
  const t = (key: string) => translations[locale][key] ?? translations.en[key] ?? key;
  const rtl = locale === "ar";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = rtl ? "rtl" : "ltr";
  }, [locale, rtl]);
  useEffect(() => {
    if (!persistToStorage("cs-products", products)) setToast(t("storageError"));
  }, [products, locale]);
  useEffect(() => {
    if (!persistToStorage("cs-cart", cart)) setToast(t("storageError"));
  }, [cart, locale]);
  useEffect(() => {
    if (!persistToStorage("cs-admins", admins)) setToast(t("storageError"));
  }, [admins, locale]);
  useEffect(() => {
    if (!persistToStorage("cs-links", links)) setToast(t("storageError"));
  }, [links, locale]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    return matchesCategory && product.name.toLocaleLowerCase().includes(search.toLocaleLowerCase());
  }), [activeCategory, products, search]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
  const categories: Array<Category | "all"> = ["all", "women", "men", "kids"];

  function addToCart(productId: string) {
    setCart((current) => {
      const found = current.find((item) => item.productId === productId);
      return found
        ? current.map((item) => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { productId, quantity: 1 }];
    });
    setToast(t("added"));
  }

  function changeQuantity(productId: string, delta: number) {
    setCart((current) => current
      .map((item) => item.productId === productId ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  }

  function openEditor(product?: Product) {
    setEditingProduct(product ?? {
      id: `product-${Date.now()}`, name: "", category: "women", price: 0, detail: "", photos: [{ url: "", note: "" }], cover: 0,
    });
  }

  function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingProduct) return;
    const photos = editingProduct.photos.filter((photo) => photo.url.trim());
    if (photos.length === 0) {
      setToast(t("productPhotos"));
      return;
    }
    const cleaned: Product = {
      ...editingProduct,
      price: Number(editingProduct.price),
      oldPrice: editingProduct.oldPrice ? Number(editingProduct.oldPrice) : undefined,
      photos,
      cover: Math.min(editingProduct.cover, photos.length - 1),
    };
    setProducts((current) => current.some((product) => product.id === cleaned.id)
      ? current.map((product) => product.id === cleaned.id ? cleaned : product)
      : [cleaned, ...current]);
    setEditingProduct(null);
    setToast(t("saved"));
  }

  function addPhoto() {
    if (!editingProduct || editingProduct.photos.length >= 10) return;
    setEditingProduct({ ...editingProduct, photos: [...editingProduct.photos, { url: "", note: "" }] });
  }

  function uploadPhoto(index: number, file?: File) {
    if (!editingProduct || !file) return;
    if (!file.type.startsWith("image/")) {
      setToast(t("uploadImage"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        setEditingProduct((current) => {
          if (!current) return null;
          const photos = [...current.photos];
          photos[index] = { ...photos[index], url: result };
          return { ...current, photos };
        });
      }
    };
    reader.onerror = () => setToast("تعذر قراءة الصورة. حاول مرة أخرى.");
    reader.readAsDataURL(file);
  }

  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (cart.length === 0) {
      setToast(t("chooseAtLeastOne"));
      return;
    }
    const lineItems = cart.map((line) => {
      const product = products.find((item) => item.id === line.productId);
      return `${product?.name ?? t("selectProduct")} × ${line.quantity}`;
    }).join("\n");
    const message = [
      "طلب جديد من Collection Store",
      `الاسم: ${checkout.name}`,
      `الهاتف: ${checkout.phone}`,
      `المحافظة: ${checkout.governorate}`,
      `العنوان: ${checkout.address}`,
      `الطول: ${checkout.height || "—"} سم | الوزن: ${checkout.weight || "—"} كجم`,
      `عرفنا من: ${checkout.referral || "—"}`,
      `المنتجات:\n${lineItems}`,
      `الإجمالي التقريبي: ${cartTotal} جنيه`,
      `معلومات إضافية: ${checkout.other || "—"}`,
    ].join("\n");
    setToast(t("orderSent"));
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  function addAdmin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    if (email && !admins.includes(email)) setAdmins([...admins, email]);
    event.currentTarget.reset();
  }

  function updateLink(index: number, field: keyof LinkItem, value: string) {
    setLinks((current) => current.map((link, i) => i === index ? { ...link, [field]: value } : link));
  }

  function categoryLabel(category: Category) {
    return t(category);
  }

  function productPhoto(product: Product) {
    return product.photos[product.cover]?.url || product.photos[0]?.url || "";
  }

  return (
    <div className="app-shell">
      <div className="announcement">
        <span><Truck size={14} /> {t("shipment")}</span>
        <span className="announcement-divider">✦</span>
        <span>{t("collection")}</span>
      </div>
      <header className="site-header">
        <button className="mobile-menu icon-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menu"><Menu size={21} /></button>
        <a className="brand" href="#home" aria-label="Collection Store home">
          <span className="brand-mark">C<span>.</span></span>
          <span className="brand-words"><strong>COLLECTION</strong><small>STORE · EGYPT</small></span>
        </a>
        <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#products" onClick={() => setMobileMenu(false)}>{t("products")}</a>
          <a href="#why-us" onClick={() => setMobileMenu(false)}>{t("whyUs")}</a>
          <a href="#contact" onClick={() => setMobileMenu(false)}>{t("contact")}</a>
          <a href="#order" onClick={() => setMobileMenu(false)}>{t("orderNow")}</a>
        </nav>
        <div className="header-actions">
          <label className="language-picker" aria-label="Language">
            <span className="language-globe">◎</span>
            <select value={locale} onChange={(event) => setLocale(event.target.value as Locale)}>
              <option value="ar">العربية</option><option value="en">English</option><option value="fr">Français</option>
              <option value="de">Deutsch</option><option value="es">Español</option><option value="ru">Русский</option><option value="tr">Türkçe</option>
            </select>
            <ChevronDown size={13} />
          </label>
          <button className="bag-button icon-button" onClick={() => setCartOpen(true)} aria-label={t("cart")}>
            <ShoppingBag size={19} /><span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" />{t("newCollection")}</div>
            <h1>{t("heroTitle")}<br /><em>{t("heroAccent")}</em></h1>
            <p>{t("heroBody")}</p>
            <div className="hero-buttons">
              <a className="button button-dark" href="#products">{t("shopNow")} <ArrowLeft size={16} /></a>
              <a className="text-link" href="#why-us">{t("discover")} <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-proof"><span className="proof-stars">★★★★★</span><span>{t("productsCount")}</span></div>
          </div>
          <div className="hero-image-wrap">
            <img className="hero-image" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1300&q=90" alt="Collection Store fashion collection" />
            <div className="hero-image-label"><Sparkles size={16} /><span>{t("tagline")}</span></div>
            <div className="hero-image-index"><span>01</span><i />04</div>
          </div>
          <div className="hero-vertical-note">COLLECTION · EVERYDAY STYLE</div>
        </section>

        <section className="trust-strip" aria-label={t("whyUs")}>
          <div><PackageCheck size={18} /><span>{t("shipment")}</span></div>
          <i />
          <div><ShieldCheck size={18} /><span>{t("secureTitle")}</span></div>
          <i />
          <div><BadgeCheck size={18} /><span>{t("qualityTitle")}</span></div>
        </section>

        <section className="products-section section-wrap" id="products">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" />{t("collection")}</div><h2>{t("featured")}</h2><p>{t("featuredBody")}</p></div>
            <div className="product-tools">
              <label className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("searchPlaceholder")} /></label>
            </div>
          </div>
          <div className="category-tabs">
            {categories.map((category) => <button key={category} className={activeCategory === category ? "category-tab active" : "category-tab"} onClick={() => setActiveCategory(category)}>{t(category)}</button>)}
            <span className="category-spacer" />
            <span className="product-count-label">{visibleProducts.length.toString().padStart(2, "0")} {t("products").toLocaleLowerCase()}</span>
          </div>
          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <button className="product-image-button" onClick={() => setSelectedProduct(product)} aria-label={`${t("details")}: ${product.name}`}>
                    <img src={productPhoto(product)} alt={product.name} />
                    {product.oldPrice && <span className="product-badge">{t("sale")}</span>}
                    <span className="quick-view"><ArrowUpRight size={18} /></span>
                  </button>
                  <div className="product-meta"><span>{categoryLabel(product.category)}</span>{product.photos.length > 1 && <span>{product.photos.length} {t("photos")}</span>}</div>
                  <button className="product-title" onClick={() => setSelectedProduct(product)}>{product.name}</button>
                  <div className="product-bottom"><div className="price-line"><strong>{product.price.toLocaleString()} {t("egp")}</strong>{product.oldPrice && <del>{product.oldPrice.toLocaleString()} {t("egp")}</del>}</div>
                    <button className="add-button" onClick={() => addToCart(product.id)} aria-label={t("addToCart")}><Plus size={18} /></button>
                  </div>
                </article>
              ))}
            </div>
          ) : <div className="empty-products">{t("noProducts")}</div>}
          <div className="products-footer"><span /><a href="#order">{t("allProducts")} <ChevronLeft size={16} /></a><span /></div>
        </section>

        <section className="why-section" id="why-us">
          <div className="why-intro"><div className="eyebrow"><span className="eyebrow-line" />{t("whyUs")}</div><h2>{t("whyLead")}</h2><p>{t("featuredBody")}</p><div className="why-sparkle">✳</div></div>
          <div className="benefit-grid">
            <article className="benefit-card"><span className="benefit-icon"><Truck size={21} /></span><span className="benefit-number">01</span><h3>{t("secureTitle")}</h3><p>{t("secureText")}</p></article>
            <article className="benefit-card"><span className="benefit-icon"><BadgeCheck size={21} /></span><span className="benefit-number">02</span><h3>{t("qualityTitle")}</h3><p>{t("qualityText")}</p></article>
            <article className="benefit-card"><span className="benefit-icon"><Sparkles size={21} /></span><span className="benefit-number">03</span><h3>{t("priceTitle")}</h3><p>{t("priceText")}</p></article>
            <article className="benefit-card benefit-warning"><span className="benefit-icon"><CircleAlert size={21} /></span><span className="benefit-number">04</span><h3>{t("returnTitle")}</h3><p>{t("returnText")}</p></article>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" />{t("contact")}</div><h2>{t("contactLead")}</h2><p>{t("contactDesc")}</p>
            <a className="contact-number" href={`tel:${phoneNumber}`} dir="ltr">{phoneNumber}<ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-actions"><a className="contact-action phone-action" href={`tel:${phoneNumber}`}><span><Phone size={19} /></span><strong>{t("callUs")}</strong><ArrowUpRight size={16} /></a>
            <a className="contact-action whatsapp-action" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><span><MessageCircle size={19} /></span><strong>{t("whatsappUs")}</strong><ArrowUpRight size={16} /></a>
            <div className="social-links">{links.map((link, index) => <a href={link.url || "#"} key={`${link.label}-${index}`} target="_blank" rel="noreferrer" aria-label={link.label}>{link.label.toLowerCase().includes("instagram") ? <Instagram size={17} /> : link.label.toLowerCase().includes("facebook") ? <Facebook size={17} /> : <ArrowUpRight size={17} />}</a>)}</div>
          </div>
        </section>

        <section className="order-section" id="order">
          <div className="order-aside"><div className="eyebrow"><span className="eyebrow-line" />{t("orderNow")}</div><h2>{rtl ? <>اختياراتك<br /><em>على بُعد خطوة.</em></> : <>Your picks,<br /><em>one step away.</em></>}</h2><p>{t("orderHint")}</p><div className="order-aside-note"><span>✦</span>{t("shipment")}</div><div className="order-decor">C<span>.</span></div></div>
          <form className="order-form" onSubmit={placeOrder}>
            <div className="form-heading"><h3>{t("orderNow")}</h3><span>01 — 02</span></div>
            <div className="form-grid">
              <label>{t("name")}<input required value={checkout.name} onChange={(event) => setCheckout({ ...checkout, name: event.target.value })} placeholder={rtl ? "اكتب اسمك بالكامل" : "Your full name"} /></label>
              <label>{t("phone")}<input required type="tel" value={checkout.phone} onChange={(event) => setCheckout({ ...checkout, phone: event.target.value })} placeholder="01XXXXXXXXX" dir="ltr" /></label>
              <label className="field-wide">{t("address")}<input required value={checkout.address} onChange={(event) => setCheckout({ ...checkout, address: event.target.value })} placeholder={rtl ? "الشارع، المنطقة، أقرب علامة مميزة" : "Street, area, nearest landmark"} /></label>
              <label>{t("governorate")}<select required value={checkout.governorate} onChange={(event) => setCheckout({ ...checkout, governorate: event.target.value })}><option value="">{t("chooseGovernorate")}</option>{governorates.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>{t("chooseProduct")}<input list="checkout-products" value={productQuery} onChange={(event) => {
                const query = event.target.value;
                const match = products.find((product) => product.name.toLocaleLowerCase() === query.trim().toLocaleLowerCase());
                setProductQuery(query);
                setCheckout({ ...checkout, productId: match?.id ?? "" });
                if (match) setCart((current) => current.some((line) => line.productId === match.id) ? current : [...current, { productId: match.id, quantity: 1 }]);
              }} placeholder={t("selectProduct")} /><datalist id="checkout-products">{products.map((product) => <option key={product.id} value={product.name}>{product.price} {t("egp")}</option>)}</datalist></label>
              <label>{t("height")}<input inputMode="decimal" value={checkout.height} onChange={(event) => setCheckout({ ...checkout, height: event.target.value })} placeholder="—" /></label>
              <label>{t("weight")}<input inputMode="decimal" value={checkout.weight} onChange={(event) => setCheckout({ ...checkout, weight: event.target.value })} placeholder="—" /></label>
              <label>{t("foundUs")}<select value={checkout.referral} onChange={(event) => setCheckout({ ...checkout, referral: event.target.value })}><option value="">{rtl ? "اختر من القائمة" : "Select an option"}</option>{referralOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="field-wide">{t("otherInfo")}<textarea rows={2} value={checkout.other} onChange={(event) => setCheckout({ ...checkout, other: event.target.value })} placeholder={rtl ? "اكتب أي تفاصيل إضافية تحب نعرفها..." : "Anything else we should know?"} /></label>
            </div>
            <div className="order-submit-row"><span>{t("total")} <strong>{cartTotal.toLocaleString()} {t("egp")}</strong></span><button className="button button-dark" type="submit">{t("placeOrder")} <ArrowLeft size={16} /></button></div>
          </form>
        </section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">C<span>.</span></span><span className="brand-words"><strong>COLLECTION</strong><small>STORE · EGYPT</small></span></a><span>© {new Date().getFullYear()} Collection Store. {t("rights")}</span><button className="footer-admin" onClick={() => setAdminOpen(true)}>{t("admin")}</button></footer>

      {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className={`cart-drawer ${rtl ? "drawer-rtl" : ""}`} role="dialog" aria-modal="true" aria-label={t("cart")}>
          <div className="drawer-heading"><h2>{t("cart")} <span>({cartCount})</span></h2><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close"><X size={20} /></button></div>
          {cart.length === 0 ? <div className="empty-cart"><span><ShoppingBag size={24} /></span><h3>{t("emptyCart")}</h3><p>{t("emptyCartHint")}</p><button className="button button-dark" onClick={() => setCartOpen(false)}>{t("continueShopping")}</button></div> :
            <><div className="cart-lines">{cart.map((line) => {
              const product = products.find((item) => item.id === line.productId);
              if (!product) return null;
              return <article className="cart-line" key={line.productId}><img src={productPhoto(product)} alt={product.name} /><div className="cart-line-info"><strong>{product.name}</strong><span>{product.price.toLocaleString()} {t("egp")}</span><div className="quantity-controls"><button onClick={() => changeQuantity(product.id, -1)} aria-label="Decrease"><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label="Increase"><Plus size={13} /></button></div></div><button className="remove-line" onClick={() => setCart((items) => items.filter((item) => item.productId !== product.id))} aria-label={t("delete")}><X size={16} /></button></article>;
            })}</div><div className="cart-total"><span>{t("total")}</span><strong>{cartTotal.toLocaleString()} {t("egp")}</strong></div><a className="button button-dark cart-checkout" href="#order" onClick={() => setCartOpen(false)}>{t("orderNow")} <ArrowLeft size={16} /></a></>}
          <p className="drawer-shipping"><Truck size={15} />{t("shipment")}</p>
        </aside>
      </div>}

      {selectedProduct && <div className="overlay modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
        <div className={`product-modal ${rtl ? "modal-rtl" : ""}`} role="dialog" aria-modal="true" aria-label={selectedProduct.name}>
          <button className="modal-close icon-button" onClick={() => setSelectedProduct(null)} aria-label="Close"><X size={20} /></button>
          <div className="modal-gallery"><img src={productPhoto(selectedProduct)} alt={selectedProduct.name} /><div className="gallery-thumbs">{selectedProduct.photos.map((photo, index) => <button className={index === selectedProduct.cover ? "selected-thumb" : ""} onClick={() => setSelectedProduct({ ...selectedProduct, cover: index })} key={`${photo.url}-${index}`}><img src={photo.url} alt={`${selectedProduct.name} ${index + 1}`} /></button>)}</div></div>
          <div className="modal-product-info"><div className="eyebrow"><span className="eyebrow-line" />{categoryLabel(selectedProduct.category)}</div><h2>{selectedProduct.name}</h2><div className="modal-price">{selectedProduct.price.toLocaleString()} {t("egp")} {selectedProduct.oldPrice && <del>{selectedProduct.oldPrice.toLocaleString()} {t("egp")}</del>}</div><h3>{t("details")}</h3><p className="product-description">{selectedProduct.detail}</p>
            {selectedProduct.photos.length > 1 && <div className="photo-notes">{selectedProduct.photos.filter((_, index) => index !== selectedProduct.cover).map((photo, index) => <article key={`${photo.url}-${index}`}><img src={photo.url} alt={photo.note || selectedProduct.name} /><p>{photo.note}</p></article>)}</div>}
            <button className="button button-dark modal-add" onClick={() => addToCart(selectedProduct.id)}>{t("addToCart")} <Plus size={17} /></button>
          </div>
        </div>
      </div>}

      {adminOpen && <div className="overlay modal-overlay admin-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) { setAdminOpen(false); setAdminMode(false); } }}>
        <div className={`admin-modal ${rtl ? "modal-rtl" : ""}`} role="dialog" aria-modal="true" aria-label={t("adminTitle")}>
          <div className="drawer-heading"><div><div className="eyebrow"><span className="eyebrow-line" />COLLECTION STORE</div><h2>{t("adminTitle")}</h2></div><button className="icon-button" onClick={() => { setAdminOpen(false); setAdminMode(false); }} aria-label="Close"><X size={20} /></button></div>
          {!adminMode ? <form className="admin-login" onSubmit={(event) => { event.preventDefault(); if (admins.includes(adminEmail.trim().toLowerCase())) setAdminMode(true); else setToast("البريد الإلكتروني غير مسجل ضمن المشرفين."); }}>
            <p>{t("adminNote")}</p><label>{t("adminEmail")}<input required type="email" value={adminEmail} onChange={(event) => setAdminEmail(event.target.value)} placeholder="manoreda683@gmail.com" /></label><button className="button button-dark" type="submit">{t("admin")}</button>
          </form> : <div className="admin-content">
            <p className="admin-warning"><CircleAlert size={17} />{t("adminNote")}</p>
            <section className="admin-block"><div className="admin-block-heading"><h3>{t("products")} ({products.length})</h3><button className="button button-dark small-button" onClick={() => openEditor()}><Plus size={15} />{t("addProduct")}</button></div>
              <div className="admin-product-list">{products.map((product) => <div className="admin-product-row" key={product.id}><img src={productPhoto(product)} alt="" /><span>{product.name}<small>{categoryLabel(product.category)} · {product.price} {t("egp")}</small></span><button onClick={() => openEditor(product)}>{t("editProduct")}</button><button className="delete-button" onClick={() => { if (window.confirm(t("deleteConfirm"))) { setProducts((items) => items.filter((item) => item.id !== product.id)); setCart((items) => items.filter((item) => item.productId !== product.id)); } }}>{t("delete")}</button></div>)}</div>
            </section>
            <section className="admin-block"><div className="admin-block-heading"><h3>{t("links")}</h3><button className="text-link" onClick={() => setLinks([...links, { label: "", url: "" }])}><Plus size={15} />{t("addLink")}</button></div>
              {links.map((link, index) => <div className="admin-inline-fields" key={`link-${index}`}><input value={link.label} onChange={(event) => updateLink(index, "label", event.target.value)} placeholder={t("linkName")} /><input value={link.url} onChange={(event) => updateLink(index, "url", event.target.value)} placeholder={t("linkUrl")} /><button className="delete-button" onClick={() => setLinks(links.filter((_, i) => i !== index))}>{t("delete")}</button></div>)}
            </section>
            <section className="admin-block"><div className="admin-block-heading"><h3>{t("admins")}</h3></div>
              {admins.map((email) => <div className="admin-email-row" key={email}><span>{email}</span>{email !== defaultAdmins[0] && <button className="delete-button" onClick={() => setAdmins(admins.filter((item) => item !== email))}>{t("delete")}</button>}</div>)}
              <form className="admin-inline-fields add-admin-form" onSubmit={addAdmin}><input type="email" name="email" required placeholder={t("adminEmail")} /><button className="button button-outline small-button" type="submit"><Plus size={15} />{t("addAdmin")}</button></form>
            </section>
          </div>}
        </div>
      </div>}

      {editingProduct && <div className="overlay modal-overlay editor-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingProduct(null); }}>
        <form className={`editor-modal ${rtl ? "modal-rtl" : ""}`} onSubmit={saveProduct}>
          <div className="drawer-heading"><h2>{products.some((product) => product.id === editingProduct.id) ? t("editProduct") : t("addProduct")}</h2><button type="button" className="icon-button" onClick={() => setEditingProduct(null)} aria-label="Close"><X size={20} /></button></div>
          <div className="editor-fields">
            <label>{t("productName")}<input required value={editingProduct.name} onChange={(event) => setEditingProduct({ ...editingProduct, name: event.target.value })} /></label>
            <div className="form-grid compact-grid"><label>{t("category")}<select value={editingProduct.category} onChange={(event) => setEditingProduct({ ...editingProduct, category: event.target.value as Category })}><option value="women">{t("women")}</option><option value="men">{t("men")}</option><option value="kids">{t("kids")}</option></select></label>
              <label>{t("price")}<input required min="0" type="number" value={editingProduct.price || ""} onChange={(event) => setEditingProduct({ ...editingProduct, price: Number(event.target.value) })} /></label>
              <label>{t("oldPrice")}<input min="0" type="number" value={editingProduct.oldPrice ?? ""} onChange={(event) => setEditingProduct({ ...editingProduct, oldPrice: event.target.value ? Number(event.target.value) : undefined })} /></label></div>
            <label>{t("productDetail")}<textarea rows={4} value={editingProduct.detail} onChange={(event) => setEditingProduct({ ...editingProduct, detail: event.target.value })} /></label>
            <div className="photo-editor-heading"><strong>{t("productPhotos")}</strong><button type="button" className="text-link" onClick={addPhoto} disabled={editingProduct.photos.length >= 10}><Plus size={15} />{t("addProduct")}</button></div>
            {editingProduct.photos.map((photo, index) => <div className="photo-editor-row" key={`photo-${index}`}>
              <div className="photo-url-fields"><input value={photo.url.startsWith("data:") ? "" : photo.url} onChange={(event) => { const photos = [...editingProduct.photos]; photos[index] = { ...photo, url: event.target.value }; setEditingProduct({ ...editingProduct, photos }); }} placeholder={t("photoUrl")} />
                <label className="upload-button">{t("uploadImage")}<input type="file" accept="image/*" onChange={(event) => uploadPhoto(index, event.target.files?.[0])} /></label>
                <input value={photo.note} onChange={(event) => { const photos = [...editingProduct.photos]; photos[index] = { ...photo, note: event.target.value }; setEditingProduct({ ...editingProduct, photos }); }} placeholder={t("photoNote")} />
              </div>
              <label className="primary-radio"><input type="radio" name="primary" checked={editingProduct.cover === index} onChange={() => setEditingProduct({ ...editingProduct, cover: index })} />{t("primaryPhoto")}</label>
              {editingProduct.photos.length > 1 && <button type="button" className="delete-button" onClick={() => { const photos = editingProduct.photos.filter((_, i) => i !== index); const cover = index < editingProduct.cover ? editingProduct.cover - 1 : index === editingProduct.cover ? 0 : editingProduct.cover; setEditingProduct({ ...editingProduct, photos, cover }); }}>{t("delete")}</button>}
            </div>)}
          </div>
          <div className="editor-footer"><button type="button" className="button button-outline" onClick={() => setEditingProduct(null)}>{t("cancel")}</button><button className="button button-dark" type="submit">{t("save")} <Check size={16} /></button></div>
        </form>
      </div>}
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
    </div>
  );
}

export default App;
