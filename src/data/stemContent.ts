import { PartMeta, QuizQuestion, PartId } from '../types/algebra';

export const PARTS_META: PartMeta[] = [
  {
    id: 'variabel',
    order: 1,
    title: '1) Variabel',
    shortTitle: 'Variabel',
    stemContext: 'Kotak Sensor IoT & Bibit Hidroponik',
    summary:
      'Simbol huruf yang mewakili kuantitas yang belum diketahui atau nilainya dapat berubah-ubah dalam sistem.',
    keyExample: 'x, y, a, n',
  },
  {
    id: 'koefisien',
    order: 2,
    title: '2) Koefisien',
    shortTitle: 'Koefisien',
    stemContext: 'Daya Panel Surya & Pompa Nutrisi',
    summary:
      'Bilangan pengali di depan variabel yang menunjukkan berapa banyak unit variabel tersebut digunakan.',
    keyExample: '3x → koefisien 3',
  },
  {
    id: 'konstanta',
    order: 3,
    title: '3) Konstanta',
    shortTitle: 'Konstanta',
    stemContext: 'Kalibrasi Tangki Cadangan Air',
    summary:
      'Bilangan tetap yang tidak memuat variabel dan nilainya tidak ikut berubah meskipun variabel berubah.',
    keyExample: '3x + 5 → konstanta 5',
  },
  {
    id: 'suku',
    order: 4,
    title: '4) Suku',
    shortTitle: 'Suku',
    stemContext: 'Perakitan Komponen & Anggaran Proyek',
    summary:
      'Bagian bentuk aljabar yang dipisahkan oleh tanda operasi tambah (+) atau kurang (-), termasuk suku sejenis.',
    keyExample: '4x, +3y, -2x, +5',
  },
];

export const PART_QUIZZES: Record<PartId, QuizQuestion[]> = {
  variabel: [
    {
      id: 'var-1',
      prompt:
        'Dalam proyek hidroponik sekolah, setiap baki tanam memuat jumlah bibit selada yang belum dihitung dan dilambangkan dengan huruf p. Jika terdapat 4 baki ditambah 6 bibit cadangan, bentuk aljabarnya adalah 4p + 6. Manakah yang merupakan variabel?',
      expression: '4p + 6',
      options: ['4', 'p', '6', '4p'],
      correctIndex: 1,
      explanation:
        'Huruf p adalah variabel karena mewakili jumlah bibit dalam satu baki yang nilainya bisa bervariasi.',
    },
    {
      id: 'var-2',
      prompt:
        'Sebuah panel surya mini menghasilkan daya sebesar w watt per jam, sedangkan lampu LED kebun menyerap daya k watt per jam. Pada ekspresi 3w - 2k + 15, apa saja variabelnya?',
      expression: '3w - 2k + 15',
      options: ['3 dan -2', 'w dan k', '15 saja', '3w dan 2k'],
      correctIndex: 1,
      explanation:
        'Variabel pada bentuk aljabar 3w - 2k + 15 adalah huruf w dan k.',
    },
    {
      id: 'var-3',
      prompt:
        'Setiap paket kabel jumper berisi sejumlah kabel yang sama (misalkan n). Tim robotika membeli 5 paket kabel dan masih memiliki 3 kabel lepas. Bentuk aljabar yang tepat untuk total kabel adalah...',
      options: ['5 + n + 3', '3n + 5', '5n + 3', '8n'],
      correctIndex: 2,
      explanation:
        '5 paket yang masing-masing berisi n kabel ditulis 5n, ditambah 3 kabel lepas menjadi 5n + 3.',
    },
  ],
  koefisien: [
    {
      id: 'koef-1',
      prompt:
        'Pada model aliran nutrisi pipa hidroponik 7t + 12, t menyatakan waktu (menit). Berapakah koefisien dari variabel t?',
      expression: '7t + 12',
      options: ['12', 't', '7', '19'],
      correctIndex: 2,
      explanation:
        'Koefisien adalah bilangan yang mengalikan variabel. Di depan t terdapat bilangan 7, sehingga koefisien t adalah 7.',
    },
    {
      id: 'koef-2',
      prompt:
        'Perhatikan perhitungan daya bersih sistem kebun: 5x - y + 9. Berapakah koefisien dari variabel y?',
      expression: '5x - y + 9',
      options: ['1', '-1', '5', '9'],
      correctIndex: 1,
      explanation:
        'Suku -y sebenarnya berarti -1 · y. Tanda negatif ikut pada koefisien, sehingga koefisien dari y adalah -1.',
    },
    {
      id: 'koef-3',
      prompt:
        'Sensor suhu mencatat perubahan energi pada rangkaian sebagai -4a + b - 6. Pasangan koefisien a dan koefisien b berturut-turut adalah...',
      expression: '-4a + b - 6',
      options: ['4 dan 1', '-4 dan 0', '-4 dan 1', '-4 dan -6'],
      correctIndex: 2,
      explanation:
        'Pada -4a, koefisien a adalah -4. Pada +b (berarti +1b), koefisien b adalah 1.',
    },
  ],
  konstanta: [
    {
      id: 'konst-1',
      prompt:
        'Tangki air kebun sudah terisi cadangan awal 8 liter sebelum pompa dinyalakan dengan laju 3 liter/menit selama m menit (Volume = 3m + 8). Manakah konstanta pada bentuk aljabar tersebut?',
      expression: '3m + 8',
      options: ['3', 'm', '8', '3m'],
      correctIndex: 2,
      explanation:
        '8 adalah konstanta karena nilainya tetap (8 liter cadangan awal) dan tidak memuat variabel m.',
    },
    {
      id: 'konst-2',
      prompt:
        'Pada pengukuran selisih suhu alat pengering surya: 6x + 2y - 11. Nilai konstanta pada bentuk aljabar tersebut adalah...',
      expression: '6x + 2y - 11',
      options: ['11', '-11', '2', '6'],
      correctIndex: 1,
      explanation:
        'Tanda operasi kurang (-) melekat pada bilangan di belakangnya, sehingga konstantanya adalah -11.',
    },
    {
      id: 'konst-3',
      prompt:
        'Jika sebuah rangkaian hanya memiliki persamaan biaya komponen 4p + 9q tanpa biaya tetap tambahan, berapakah nilai konstantanya?',
      expression: '4p + 9q',
      options: ['4', '9', '13', '0'],
      correctIndex: 3,
      explanation:
        'Karena tidak ada bilangan yang berdiri sendiri tanpa variabel (4p + 9q + 0), maka konstantanya bernilai 0.',
    },
  ],
  suku: [
    {
      id: 'suku-1',
      prompt:
        'Hitunglah banyaknya suku pada bentuk aljabar anggaran sensor berikut: 5x - 2y + 3z - 10.',
      expression: '5x - 2y + 3z - 10',
      options: ['2 suku', '3 suku', '4 suku', '5 suku'],
      correctIndex: 2,
      explanation:
        'Suku-sukunya dipisahkan oleh tanda + atau -, yaitu: 5x, -2y, +3z, dan -10. Total ada 4 suku (polinomial).',
    },
    {
      id: 'suku-2',
      prompt:
        'Manakah pasangan suku yang merupakan SUKU SEJENIS dari ekspresi 6a + 4b - 3a + 7?',
      expression: '6a + 4b - 3a + 7',
      options: ['6a dan 4b', '6a dan -3a', '4b dan 7', '-3a dan 7'],
      correctIndex: 1,
      explanation:
        '6a dan -3a memiliki variabel yang sama (a) dengan pangkat yang sama (pangkat 1), sehingga keduanya adalah suku sejenis.',
    },
    {
      id: 'suku-3',
      prompt:
        'Setelah menggabungkan suku-suku sejenis pada ekspresi 4x + 5y - x + 2, bentuk paling sederhananya memiliki berapa suku?',
      expression: '4x + 5y - x + 2',
      options: [
        '2 suku (Binomial)',
        '3 suku (Trinomial)',
        '4 suku (Polinomial)',
        '1 suku (Monomial)',
      ],
      correctIndex: 1,
      explanation:
        '4x - x = 3x, sehingga ekspresi menjadi 3x + 5y + 2 yang terdiri dari 3 suku (Trinomial).',
    },
  ],
};
