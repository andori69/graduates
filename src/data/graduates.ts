// Graduate data organized by year, including employment status
export type Graduate = {
  name: string;
  employed: boolean;
};

export type GraduatesByYear = {
  year: number;
  graduates: Graduate[];
};

export const graduatesData: GraduatesByYear[] = [
  {
    year: 2018,
    graduates: [
      { name: 'Breccia Parcutilo', employed: true },
      { name: 'Norjaena Mudag', employed: true },
      { name: 'Nelfa Perocho', employed: false },
      { name: 'Xandria Louella Joy M. Sabroso', employed: true },
    ],
  },
  {
    year: 2019,
    graduates: [
      { name: 'Shahida M. Lintang', employed: true },
      { name: 'Ainon Mardiya', employed: true },
      { name: 'Mariane Faith L. Lariosa', employed: true },
      { name: 'Jeazerel B. Herbito', employed: true },
      { name: 'Christy Jane P. Inanod', employed: true },
      { name: 'Geraldine Tharra L. Eltanal', employed: false },
      { name: 'Erniel Ghrizcer G. Ecle', employed: true },
      { name: 'Regine Rose C. Omictin', employed: false },
      { name: 'Kayco B. Bullecer', employed: true },
      { name: 'Mansor P. Salik', employed: true },
      { name: 'Mojahid M. Yusoph', employed: true },
      { name: 'Shaira Lyne L. Guba', employed: true },
      { name: 'Alia-nor M. Salem', employed: true },
      { name: 'Geraldine Trillo', employed: true },
      { name: 'Gisselee Mae Galarita', employed: true },
      { name: 'Nico Frits G. Brioso', employed: true },
      { name: 'Ainon Mardiya', employed: true },
      { name: 'Salman Paudac', employed: false },
    ],
  },
  {
    year: 2020,
    graduates: [
      { name: 'Al-Rayan L. Maradial', employed: true },
      { name: 'Ilyn W. Lanaja', employed: true },
      { name: 'Monaliza Q. Laid', employed: true },
    ],
  },
  {
    year: 2021,
    graduates: [{ name: 'Gevie June Pasanting', employed: false }],
  },
  {
    year: 2022,
    graduates: [
      { name: 'Darell B. Palarao', employed: true },
      { name: 'Febeto Jr. L. Potutan', employed: true },
      { name: 'Reymart Calunod', employed: true },
      { name: 'Princess Zyra Caoile', employed: false },
      { name: 'Tejay B. Cano', employed: true },
      { name: 'Chrystelle Joy R. Pinonggan', employed: true },
      { name: 'Jasmin Canaleo', employed: true },
      { name: 'Jerwyn John S. Oracion', employed: false },
      { name: 'Jovane Rey Seblero', employed: true },
      { name: 'Marcelle Joice P. Lastam', employed: false },
      { name: 'Chara Mae Gapo', employed: false },
      { name: 'Arman S. Araya', employed: true },
      { name: 'Therese Atop', employed: true },
      { name: 'Irene Czarina G. Solver', employed: true },
      { name: 'Liezl Arbuis', employed: false },
      { name: 'Joel R. Catera Jr.', employed: true },
      { name: 'Jeno Rey D. Baring', employed: true },
      { name: 'Jona Mae B. Mendoza', employed: true },
      { name: 'Vanessa L. Getaruelas', employed: true },
      { name: 'Kereen Kate Roda', employed: true },
      { name: 'Mylene Toraja', employed: true },
    ],
  },
  {
    year: 2023,
    graduates: [
      { name: 'Analie Bracero', employed: true },
      { name: 'Nimce Mae Gervacio', employed: false },
      { name: 'Lou Emmanuel S. Rabago', employed: false },
      { name: 'Nor Hamida Mayo', employed: true },
      { name: 'Justin Bagood', employed: true },
      { name: 'Joshua Vil Pabillar', employed: false },
      { name: 'Harold Dag-uman', employed: true },
      { name: 'Crystal Grace B. Gavino', employed: true },
      { name: 'Hanah Marie Eviota', employed: false },
      { name: 'Jessica Actub', employed: true },
      { name: 'Kaila Dean D. Manansala', employed: false },
      { name: 'Asaraida Malik', employed: true },
      { name: 'Rachelle Mae Macas', employed: true },
      { name: 'Zeebeedee L. Kuizon', employed: false },
    ],
  },
  {
    year: 2024,
    graduates: [
      { name: 'Lady Lieca A. Awa', employed: true },
      { name: 'Ma. Ricel Trecia M. Cinco', employed: true },
      { name: 'Laiza Ebo', employed: true },
      { name: 'Analiza B. Tanan', employed: true },
      { name: 'Warda Maruhom', employed: true },
      { name: 'Stephanie G. Garcia', employed: true },
      { name: 'Jill Carmel Moleno', employed: true },
      { name: 'Jacy Abegaille Gutang', employed: true },
      { name: 'Florence Mabelle Marabiles', employed: true },
      { name: 'Zaira Yamaro', employed: false },
      { name: 'Sebastian Cortes', employed: true },
      { name: 'Caira Ali', employed: true },
      { name: 'Gleziel Cagod Quipit', employed: false },
      { name: 'Sarah Mae F. Maute', employed: true },
      { name: 'Betsy Joy C. Genon', employed: true },
      { name: 'Jerlie Loise L. Medija', employed: false },
      { name: 'Aliemar Tampipi', employed: false },
      { name: 'Chennie Rose Diamante', employed: true },
      { name: 'Sittie Raifah Muti Dimaro', employed: true },
    ],
  },
];

export const totalGraduates = graduatesData.reduce(
  (sum, year) => sum + year.graduates.length,
  0
);

export const yearsCovered = graduatesData.length;

export const employedCount = graduatesData.reduce(
  (sum, year) => sum + year.graduates.filter((g) => g.employed).length,
  0
);

export const employedPercentage = Math.round(
  (employedCount / totalGraduates) * 100
);
