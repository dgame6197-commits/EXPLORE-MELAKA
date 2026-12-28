// DATA PETA
// landmarks : kedudukan dan sudut diambil daripada OpenStreetMap. Rupa model adalah ringkas.
// river, roads, bridges : lakaran sandaran, hanya digunakan jika data/osm.json gagal dimuat.

export const landmarks = [
  { id: 'stadthuys', name: 'Stadthuys',            lat: 2.193974, lon: 102.249156 },
  { id: 'church',    name: 'Christ Church Melaka', lat: 2.194338, lon: 102.249455, angle: 5 },
  { id: 'stpaul',    name: "Gereja St. Paul",      lat: 2.192646, lon: 102.249614, angle: 1 },
  { id: 'porta',     name: 'A Famosa (Porta de Santiago)', lat: 2.191880, lon: 102.250238, angle: 58 },
  { id: 'tower',     name: 'Menara Taming Sari',   lat: 2.190984, lon: 102.247258 },
];

// [lat, lon]
export const river = {
  width: 30,
  path: [
    [2.2010,102.2503],[2.1985,102.2497],[2.1963,102.2488],[2.1945,102.2484],
    [2.1930,102.2476],[2.1915,102.2463],[2.1895,102.2452],[2.1870,102.2441],
  ],
};

export const bridges = [ [2.1945,102.2484], [2.1915,102.2463], [2.1985,102.2497] ];

export const roads = [
  { name: 'Jalan Kota (anggaran)', width: 9, path: [
    [2.1945,102.2484],[2.19375,102.24885],[2.1927,102.2484],[2.1913,102.2478],[2.1903,102.2486],[2.1904,102.2503],[2.1915,102.2510],[2.1945,102.2510],[2.1955,102.2500]] },
  { name: 'Jalan Laksamana (anggaran)', width: 8, path: [
    [2.19375,102.24885],[2.1946,102.2497],[2.1955,102.2500],[2.1975,102.2504],[2.2000,102.2510]] },
  { name: 'Jalan Hang Jebat / Jonker (anggaran)', width: 7, path: [
    [2.1945,102.2484],[2.1954,102.2474],[2.1966,102.2462],[2.1978,102.2450]] },
  { name: 'Jalan Tun Tan Cheng Lock (anggaran)', width: 7, path: [
    [2.1937,102.2476],[2.1948,102.2465],[2.1960,102.2453],[2.1972,102.2441]] },
  { name: 'Jalan Merdeka (anggaran)', width: 12, path: [
    [2.1903,102.2486],[2.1895,102.2475],[2.1880,102.2462],[2.1860,102.2455]] },
];
