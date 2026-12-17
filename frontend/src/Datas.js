const ListProducts = [
  { id: 1, name: "شارژر", price: 22500, srcImg: "charger.jpeg", count: 215 },
  { id: 2, name: "آیفون", price: 9999, srcImg: "iphone.jpeg", count: 18 },
  { id: 3, name: "ایرپاد", price: 13800, srcImg: "head.jpeg", count: 34 },
  {
    id: 4,
    name: "هدفون",
    price: 9500,
    srcImg: "headphone.jpeg",
    count: 40,
  },
  { id: 5, name: "مانیتور", price: 33100, srcImg: "monitor.jpeg", count: 6 },
  { id: 6, name: "تیشرت", price: 18900, srcImg: "tshirt.jpeg", count: 32 },
  { id: 7, name: "روغن", price: 7800, srcImg: "oil.jpeg", count: 82 },
  { id: 8, name: "صابون", price: 10500, srcImg: "soap.jpeg", count: 111 },
];

const ListComments = [
  {
    id: 1,
    username: "حمید",
    commentsProducts: "آیفون",
    comment: "گوشی خوب اما گران است",
    date: "2022-12-12",
    time: "18:34",
  },
  {
    id: 2,
    username: "علی",
    commentsProducts: "شارژر",
    comment: "good product",
    date: "2024-12-12",
    time: "10:10",
  }, {
    id: 3,
    username: "mahdi",
    commentsProducts: "ایرپاد",
    comment: "عالی",
    date: "2019-12-12",
    time: "08:19",
  }, {
    id: 4,
    username: "رضا",
    commentsProducts: "soap",
    comment: "محصول بی کیفیت",
    date: "2025-12-10",
    time: "12:34",
  },
];
// export default ListProducts;
export { ListComments,ListProducts };

