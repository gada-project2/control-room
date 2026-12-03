// Illustrative geography for the demo. Replace with the official INEC lists when wiring the real API.
export type GeoState = { id: string; name: string; code: string; lgas: { name: string; wards: string[] }[] };

export const STATES: GeoState[] = [
  { id: "plateau", name: "Plateau", code: "31", lgas: [
    { name: "Jos North", wards: ["Naraguta A", "Gangare", "Rikkos"] },
    { name: "Jos South", wards: ["Bukuru", "Du", "Gyel"] },
    { name: "Bassa", wards: ["Miango", "Kwall", "Bassa Central"] },
    { name: "Bokkos", wards: ["Bokkos Central", "Mushere", "Daffo"] },
    { name: "Pankshin", wards: ["Pankshin Central", "Chip", "Fier"] },
    { name: "Shendam", wards: ["Shendam Central", "Kalong", "Derteng"] },
  ] },
  { id: "gombe", name: "Gombe", code: "15", lgas: [
    { name: "Gombe", wards: ["Bolari East", "Pantami", "Jekadafari"] },
    { name: "Akko", wards: ["Kumo East", "Kumo West", "Pindiga"] },
    { name: "Kaltungo", wards: ["Kaltungo East", "Kaltungo West", "Ayaba"] },
    { name: "Billiri", wards: ["Billiri North", "Billiri South", "Tanglang"] },
    { name: "Dukku", wards: ["Dukku East", "Dukku West", "Hashidu"] },
    { name: "Nafada", wards: ["Nafada East", "Nafada West", "Birin Bolawa"] },
  ] },
  { id: "niger", name: "Niger", code: "26", lgas: [
    { name: "Chanchaga", wards: ["Limawa", "Tunga", "Minna Central"] },
    { name: "Bosso", wards: ["Bosso Central", "Maikunkele", "Shango"] },
    { name: "Suleja", wards: ["Suleja North", "Suleja South", "Suleja East"] },
    { name: "Lapai", wards: ["Lapai Central", "Gulu", "Gupa"] },
    { name: "Mokwa", wards: ["Mokwa Central", "Muregi", "Jebba"] },
    { name: "Kontagora", wards: ["Kontagora I", "Kontagora II", "Kasuwan Daji"] },
  ] },
  { id: "kano", name: "Kano", code: "19", lgas: [
    { name: "Kano Municipal", wards: ["Dan Agundi", "Kurmawa", "Zaitawa"] },
    { name: "Nasarawa", wards: ["Hotoro North", "Hotoro South", "Gama"] },
    { name: "Fagge", wards: ["Fagge A", "Fagge D", "Sabon Gari"] },
    { name: "Dala", wards: ["Dala", "Kofar Mazugal", "Gwammaja"] },
    { name: "Gwale", wards: ["Gwale", "Dorayi", "Goron Dutse"] },
    { name: "Tarauni", wards: ["Daurawa", "Gyadi-Gyadi Arewa", "Kauyen Alu"] },
  ] },
   { id: "borno", name: "Borno", code: "08", lgas: [
    { name: "Maiduguri", wards: ["Bolori I", "Gwange I", "Shehuri North"] },
    { name: "Jere", wards: ["Dusuman", "Mashamari", "Khaddamari"] },
    { name: "Konduga", wards: ["Konduga", "Mailari", "Auno"] },
    { name: "Biu", wards: ["Biu Central", "Mandaragirau", "Buratai"] },
    { name: "Bama", wards: ["Bama Central", "Banki", "Soye"] },
    { name: "Monguno", wards: ["Monguno Central", "Kuya", "Ngurno"] },
  ] },
    { id: "kaduna", name: "Kaduna", code: "18", lgas: [
    { name: "Kaduna North", wards: ["Kawo", "Tudun Wada", "Unguwan Dosa"] },
    { name: "Kaduna South", wards: ["Makera", "Television", "Barnawa"] },
    { name: "Chikun", wards: ["Narayi", "Sabon Tasha", "Gwagwada"] },
    { name: "Igabi", wards: ["Rigachikun", "Turunku", "Kakau"] },
    { name: "Zaria", wards: ["Dutsen Abba", "Kwarbai A", "Tudun Jukun"] },
    { name: "Jema’a", wards: ["Kafanchan A", "Kafanchan B", "Takau"] },
  ] },
    { id: "katsina", name: "Katsina", code: "20", lgas: [
    { name: "Katsina", wards: ["Kofar Marusa", "Kofar Guga", "Dutsin Kura"] },
    { name: "Daura", wards: ["Daura Gari", "Sabon Gari", "Zango"] },
    { name: "Funtua", wards: ["Funtua Central", "Maigamji", "Dukke"] },
    { name: "Malumfashi", wards: ["Malumfashi Central", "Kwarin Gwamna", "Yaya"] },
    { name: "Mani", wards: ["Mani Central", "Dantanoma", "Kankara Road"] },
    { name: "Kankara", wards: ["Kankara Central", "Gafiyawa", "Mabai"] },
  ] },
  { id: "nasarawa", name: "Nasarawa", code: "25", lgas: [
    { name: "Lafia", wards: ["Akurba", "Shabu", "Wakwa"] },
    { name: "Karu", wards: ["Mararaba", "Karu Central", "Uke"] },
    { name: "Keffi", wards: ["Keffi Central", "Angwan Jaba", "Sabon Gari"] },
    { name: "Akwanga", wards: ["Akwanga North", "Akwanga South", "Andaha"] },
    { name: "Doma", wards: ["Doma Central", "Alagye", "Rukubi"] },
    { name: "Nasarawa", wards: ["Nasarawa Central", "Ara", "Gwanje"] },
  ] },
];
