# Explore Bandaraya Melaka

Game 3D open world dalam browser. HTML + CSS + JavaScript + Three.js. Tiada langkah "build".

## Pasang di Vercel (boleh dibuat dari telefon)
1. Ekstrak fail ZIP.
2. Di github.com, cipta repositori baharu, kemudian "Add file > Upload files". Kekalkan struktur folder.
3. Di vercel.com: "Add New > Project", pilih repositori itu.
4. Framework Preset: **Other**. Biarkan Build Command kosong. Tekan Deploy.

## Uji di komputer
`npx serve .` kemudian buka alamat yang dipaparkan. (index.html tidak boleh dibuka terus sebagai fail.)

## Struktur
    index.html, css/        antara muka
    data/melaka.js          data peta (mercu tanda, sungai, jalan)
    js/config.js            tetapan
    js/core/                koordinat 1:1, input, perlanggaran
    js/world/               langit, tanah, bangunan, mercu tanda, pokok
    js/player/              watak, kereta, kamera
    js/ui/                  peta mini

## Ketepatan semasa
- Skala: 1 unit = 1 meter.
- Mercu tanda: koordinat daripada sumber awam; bentuk dan saiz anggaran.
- Sungai, jalan, jambatan, bukit: lakaran anggaran. Rumah kedai dan pokok: contoh janaan.

## Pelan peringkat
1. Dunia asas boleh dimainkan (siap)
2. Jalan, bangunan, sungai sebenar daripada OpenStreetMap (ODbL, wajib beri kredit) (siap: data/osm.json; tinggi dan rupa dinding masih anggaran)
3. Pemuatan berjubin (chunk) untuk meluaskan seluruh bandaraya
4. Grafik: model mercu tanda (glTF), tekstur PBR, kitaran siang malam
5. Kehidupan bandar: trafik, pejalan kaki, bunyi, misi
