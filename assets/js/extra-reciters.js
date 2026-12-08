/*! QURAN — extra reciters
   Reciters that are not in the mp3quran catalogue. Each one carries its own
   moshaf list, so the page only offers the surahs it really has, and one
   sheikh is one entry in the reciter dropdown: his other collections show up
   as extra riwayah options underneath (مرتل / تلاوات الصلاة / تراويح).

   Two sources are used, both direct files that play in the browser:
     * media.way2quran.com  — files named 001.mp3 ... 114.mp3 (surah number)
     * archive.org/download  — per-surah files, listed one by one in `tracks`

   Every URL below was checked file by file: HTTP 200/206 + audio/mpeg.
   Surah numbers are the real ones: a surah missing here is missing at the
   source, and the page says so instead of playing something else. */
window.QURAN_EXTRA_RECITERS = [
    {
        id: 'extra-muhammad-abadh',
        name: 'محمد عبادة',
        moshaf: [
            {
                id: 'extra-muhammad-abadh-hafs-murattal',
                name: 'حفص عن عاصم - مرتل',
                server: 'https://media.way2quran.com/muhammad-abadh/hafs-an-asim/',
                surah_list: '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114'
            },
            {
                id: 'extra-muhammad-abadh-prayer',
                name: 'تلاوات الصلاة (تراويح وقيام)',
                tracks: {
                    '5': 'https://archive.org/download/mohamed-abada-complete-surahs/39%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%88%D8%A7%D8%A6%D8%B9%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85.m4a',
                    '7': 'https://archive.org/download/007-mp-3_202402/%D8%AA%D9%84%D8%A7%D9%88%D8%A9%20%D9%85%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%A7%D8%AF%D8%A9%20%D8%B3%D9%88%D8%B1%D8%A9%20007%20%20%D8%A7%D9%84%D8%A3%D8%B9%D8%B1%D8%A7%D9%81%20%20mp3.mp3',
                    '10': 'https://archive.org/download/mohamed-abada-complete-surahs/24%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D9%86%D8%B3%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '11': 'https://archive.org/download/mohamed-abada-complete-surahs/112%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%87%D9%88%D8%AF%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201440%D9%87%D9%80%20-%202019%D9%85.m4a',
                    '12': 'https://archive.org/download/mohamed-abada-complete-surahs/06%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%8A%D9%88%D8%B3%D9%81%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201447%D9%87%20-%202026%D9%85.mp3',
                    '13': 'https://archive.org/download/mohamed-abada-complete-surahs/27%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%B9%D8%AF%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '14': 'https://archive.org/download/mohamed-abada-complete-surahs/130%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201438%D9%87%D9%80.m4a',
                    '17': 'https://archive.org/download/mohamed-abada-complete-surahs/25%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '18': 'https://archive.org/download/mohamed-abada-complete-surahs/108%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%83%D9%87%D9%81%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201440%D9%87%D9%80%20-%202019%D9%85.m4a',
                    '19': 'https://archive.org/download/mohamed-abada-complete-surahs/22%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%85%D8%B1%D9%8A%D9%85%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%B1%D8%A7%D8%B4%D8%AF%20%D8%A8%D9%86%20%D8%AD%D9%85%D9%8A%D8%AF%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20%D8%B9%D8%AC%D9%85%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '20': 'https://archive.org/download/mohamed-abada-complete-surahs/15%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B7%D9%87%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '21': 'https://archive.org/download/mohamed-abada-complete-surahs/17%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A3%D9%86%D8%A8%D9%8A%D8%A7%D8%A1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '22': 'https://archive.org/download/mohamed-abada-complete-surahs/16%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%AC%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '23': 'https://archive.org/download/mohamed-abada-complete-surahs/10%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%2021%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201447-2026%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%A7%D9%84%D8%B4%D9%8A%D8%AE%20%D8%B2%D8%A7%D9%8A%D8%AF%20%D8%B9%D8%AC%D9%85%D8%A7%D9%86.mp3',
                    '26': 'https://archive.org/download/mohamed-abada-complete-surahs/23%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '27': 'https://archive.org/download/mohamed-abada-archive-03/013%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D9%85%D9%84.mp3',
                    '28': 'https://archive.org/download/mohamed-abada-complete-surahs/18%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D8%B5%D8%B5%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '29': 'https://archive.org/download/mohamed-abada-complete-surahs/29%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D9%87%D8%AC%D8%AF%20%D9%84%D9%8A%D9%84%D8%A9%2021%20%28%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D9%86%D9%83%D8%A8%D9%88%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%29%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '30': 'https://archive.org/download/mohamed-abada-complete-surahs/21%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D9%88%D9%85%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '31': 'https://archive.org/download/mohamed-abada-complete-surahs/26%20-%20%D9%88%D8%A7%D8%B5%D8%A8%D8%B1%20%D8%B9%D9%84%D9%89%20%D9%85%D8%A7%20%D8%A3%D8%B5%D8%A7%D8%A8%D9%83%20%28%D8%B3%D9%88%D8%B1%D8%A9%20%D9%84%D9%82%D9%85%D8%A7%D9%86%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%29%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '32': 'https://archive.org/download/mohamed-abada-archive-03/016%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B3%D8%AC%D8%AF%D8%A9.mp3',
                    '34': 'https://archive.org/download/mohamed-abada-complete-surahs/20%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B3%D8%A8%D8%A3%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '35': 'https://archive.org/download/mohamed-abada-complete-surahs/09%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%81%D8%A7%D8%B7%D8%B1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B1%D8%A7%D9%88%D9%8A%D8%AD%2023%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201447-2026%20-%20%D9%85%D8%B3%D8%AC%D8%AF%20%D8%B4%D9%87%D8%AF%D8%A7%D8%A1%20%D8%A7%D9%84%D9%88%D8%B7%D9%86%20%D8%B9%D8%AC%D9%85%D8%A7%D9%86.mp3',
                    '37': 'https://archive.org/download/mohamed-abada-complete-surahs/28%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D9%87%D8%AC%D8%AF%20%D9%84%D9%8A%D9%84%D8%A9%2024%20%28%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B5%D8%A7%D9%81%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%29%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '39': 'https://archive.org/download/mohamed-abada-complete-surahs/131%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B2%D9%85%D8%B1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201438%D9%87.m4a',
                    '40': 'https://archive.org/download/mohamed-abada-archive-03/020%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%BA%D8%A7%D9%81%D8%B1.mp3',
                    '42': 'https://archive.org/download/mohamed-abada-archive-03/021%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D9%89.mp3',
                    '44': 'https://archive.org/download/mohamed-abada-archive-03/022%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AF%D8%AE%D8%A7%D9%86.mp3',
                    '50': 'https://archive.org/download/mohamed-abada-archive-03/023%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D9%82%20%D9%85%D9%86%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D9%87%D8%AC%D8%AF.mp3',
                    '51': 'https://archive.org/download/mohamed-abada-complete-surahs/32%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B0%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201445%D9%87%20-%202024%D9%85.mp3',
                    '52': 'https://archive.org/download/mohamed-abada-complete-surahs/38%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B7%D9%88%D8%B1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201445%D9%87%D9%80%20-%202024%D9%85.m4a',
                    '53': 'https://archive.org/download/mohamed-abada-archive-03/027%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%AC%D9%85.mp3',
                    '55': 'https://archive.org/download/mohamed-abada-complete-surahs/03%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D8%B1%D8%A7%D9%88%D9%8A%D8%AD%20%D9%84%D9%8A%D9%84%D8%A9%2024%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20%D8%B9%D8%AC%D9%85%D8%A7%D9%86%201447%D9%87%20-%202026%D9%85.mp3',
                    '56': 'https://archive.org/download/mohamed-abada-complete-surahs/85%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%88%D8%A7%D9%82%D8%B9%D8%A9%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%20%D8%A7%D9%84%D8%B4%D8%A7%D8%B1%D9%82%D8%A9%201443.m4a',
                    '59': 'https://archive.org/download/mohamed-abada-complete-surahs/14%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%B4%D8%B1%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201446%D9%87%20-%202025%D9%85.mp3',
                    '65': 'https://archive.org/download/mohamed-abada-archive-03/031%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B7%D9%84%D8%A7%D9%82.mp3',
                    '66': 'https://archive.org/download/mohamed-abada-archive-03/032%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AA%D8%AD%D8%B1%D9%8A%D9%85.mp3',
                    '67': 'https://archive.org/download/mohamed-abada-complete-surahs/33%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D9%84%D9%83%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201445%D9%87%20-%202024%D9%85.mp3',
                    '69': 'https://archive.org/download/mohamed-abada-archive-03/033%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%AD%D8%A7%D9%82%D8%A9%20%D9%85%D9%86%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D9%87%D8%AC%D8%AF.mp3',
                    '73': 'https://archive.org/download/mohamed-abada-archive-03/035%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%85%D9%84.mp3',
                    '74': 'https://archive.org/download/mohamed-abada-archive-03/036%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%AF%D8%AB%D8%B1.mp3',
                    '75': 'https://archive.org/download/mohamed-abada-archive-03/037%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%D8%A9.mp3',
                    '76': 'https://archive.org/download/mohamed-abada-archive-03/038%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A5%D9%86%D8%B3%D8%A7%D9%86.mp3',
                    '77': 'https://archive.org/download/mohamed-abada-complete-surahs/34%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%B1%D8%B3%D9%84%D8%A7%D8%AA%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201445%D9%87%20-%202024%D9%85.mp3',
                    '78': 'https://archive.org/download/mohamed-abada-archive-03/040%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D8%A3.mp3',
                    '79': 'https://archive.org/download/mohamed-abada-archive-03/041%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%86%D8%A7%D8%B2%D8%B9%D8%A7%D8%AA.mp3',
                    '80': 'https://archive.org/download/mohamed-abada-complete-surahs/97%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%B9%D8%A8%D8%B3%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D8%AA%D9%87%D8%AC%D8%AF%20-%20%D9%84%D9%8A%D9%84%D8%A9%2027%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86%201442.m4a',
                    '83': 'https://archive.org/download/mohamed-abada-archive-03/042%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%85%D8%B7%D9%81%D9%81%D9%8A%D9%86.mp3',
                    '96': 'https://archive.org/download/mohamed-abada-complete-surahs/89%20-%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%B9%D9%84%D9%82%20%D9%83%D8%A7%D9%85%D9%84%D8%A9%20-%20%D8%B1%D9%88%D8%A7%D8%A6%D8%B9%20%D8%B5%D9%84%D8%A7%D8%A9%20%D8%A7%D9%84%D9%81%D8%AC%D8%B1.m4a'
                }
            }
        ]
    },
    {
        id: 'extra-ahmed-kasab',
        name: 'أحمد كاسب',
        moshaf: [
            {
                id: 'extra-ahmed-kasab-hafs-murattal',
                name: 'حفص عن عاصم - مرتل',
                server: 'https://media.way2quran.com/ahmed-kaseb/hafs-an-asim/',
                surah_list: '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114'
            },
            {
                id: 'extra-ahmed-kasab-tarawih',
                name: 'تراويح',
                tracks: {
                    '1': 'https://archive.org/download/a250927aaaaaa/001%20-%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%D8%A9.mp3',
                    '2': 'https://archive.org/download/a250927aaaaaa/002%20-%20%D8%A7%D9%84%D8%A8%D9%82%D8%B1%D8%A9.mp3',
                    '3': 'https://archive.org/download/a250927aaaaaa/003%20-%20%D8%A2%D9%84%20%D8%B9%D9%85%D8%B1%D8%A7%D9%86.mp3',
                    '4': 'https://archive.org/download/a250927aaaaaa/004%20-%20%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A1.mp3',
                    '5': 'https://archive.org/download/a250927aaaaaa/005%20-%20%D8%A7%D9%84%D9%85%D8%A7%D8%A6%D8%AF%D8%A9.mp3',
                    '6': 'https://archive.org/download/a250927aaaaaa/006%20-%20%D8%A7%D9%84%D8%A3%D9%86%D8%B9%D8%A7%D9%85.mp3',
                    '7': 'https://archive.org/download/a250927aaaaaa/007%20-%20%D8%A7%D9%84%D8%A3%D8%B9%D8%B1%D8%A7%D9%81.mp3',
                    '8': 'https://archive.org/download/a250927aaaaaa/008%20-%20%D8%A7%D9%84%D8%A3%D9%86%D9%81%D8%A7%D9%84.mp3',
                    '9': 'https://archive.org/download/a250927aaaaaa/009%20-%20%D8%A7%D9%84%D8%AA%D9%88%D8%A8%D8%A9.mp3',
                    '10': 'https://archive.org/download/a250927aaaaaa/010%20-%20%D9%8A%D9%88%D9%86%D8%B3.mp3',
                    '11': 'https://archive.org/download/a250927aaaaaa/011%20-%20%D9%87%D9%88%D8%AF.mp3',
                    '12': 'https://archive.org/download/a250927aaaaaa/012%20-%20%D9%8A%D9%88%D8%B3%D9%81.mp3',
                    '13': 'https://archive.org/download/a250927aaaaaa/013%20-%20%D8%A7%D9%84%D8%B1%D8%B9%D8%AF.mp3',
                    '14': 'https://archive.org/download/a250927aaaaaa/014%20-%20%D8%A5%D8%A8%D8%B1%D8%A7%D9%87%D9%8A%D9%85.mp3',
                    '15': 'https://archive.org/download/a250927aaaaaa/015%20-%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1.mp3',
                    '16': 'https://archive.org/download/a250927aaaaaa/016%20-%20%D8%A7%D9%84%D9%86%D8%AD%D9%84.mp3',
                    '17': 'https://archive.org/download/a250927aaaaaa/017%20-%20%D8%A7%D9%84%D8%A5%D8%B3%D8%B1%D8%A7%D8%A1.mp3',
                    '18': 'https://archive.org/download/a250927aaaaaa/018%20-%20%D8%A7%D9%84%D9%83%D9%87%D9%81.mp3',
                    '19': 'https://archive.org/download/a250927aaaaaa/019%20-%20%D9%85%D8%B1%D9%8A%D9%85.mp3',
                    '20': 'https://archive.org/download/a250927aaaaaa/020%20-%20%D8%B7%D9%87.mp3',
                    '21': 'https://archive.org/download/a250927aaaaaa/021%20-%20%D8%A7%D9%84%D8%A3%D9%86%D8%A8%D9%8A%D8%A7%D8%A1.mp3',
                    '22': 'https://archive.org/download/a250927aaaaaa/022%20-%20%D8%A7%D9%84%D8%AD%D8%AC.mp3',
                    '23': 'https://archive.org/download/a250927aaaaaa/023%20-%20%D8%A7%D9%84%D9%85%D8%A4%D9%85%D9%86%D9%88%D9%86.mp3',
                    '24': 'https://archive.org/download/a250927aaaaaa/024%20-%20%D8%A7%D9%84%D9%86%D9%88%D8%B1.mp3',
                    '25': 'https://archive.org/download/a250927aaaaaa/025%20-%20%D8%A7%D9%84%D9%81%D8%B1%D9%82%D8%A7%D9%86.mp3',
                    '26': 'https://archive.org/download/a250927aaaaaa/026%20-%20%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D8%A1.mp3',
                    '27': 'https://archive.org/download/a250927aaaaaa/027%20-%20%D8%A7%D9%84%D9%86%D9%85%D9%84.mp3',
                    '28': 'https://archive.org/download/a250927aaaaaa/028%20-%20%D8%A7%D9%84%D9%82%D8%B5%D8%B5.mp3',
                    '29': 'https://archive.org/download/a250927aaaaaa/029%20-%20%D8%A7%D9%84%D8%B9%D9%86%D9%83%D8%A8%D9%88%D8%AA.mp3',
                    '30': 'https://archive.org/download/a250927aaaaaa/030%20-%20%D8%A7%D9%84%D8%B1%D9%88%D9%85.mp3',
                    '31': 'https://archive.org/download/a250927aaaaaa/031%20-%20%D9%84%D9%82%D9%85%D8%A7%D9%86.mp3',
                    '32': 'https://archive.org/download/a250927aaaaaa/032%20-%20%D8%A7%D9%84%D8%B3%D8%AC%D8%AF%D8%A9.mp3',
                    '33': 'https://archive.org/download/a250927aaaaaa/033%20-%20%D8%A7%D9%84%D8%A3%D8%AD%D8%B2%D8%A7%D8%A8.mp3',
                    '34': 'https://archive.org/download/a250927aaaaaa/034%20-%20%D8%B3%D8%A8%D8%A3.mp3',
                    '35': 'https://archive.org/download/a250927aaaaaa/035%20-%20%D9%81%D8%A7%D8%B7%D8%B1.mp3',
                    '36': 'https://archive.org/download/a250927aaaaaa/036%20-%20%D9%8A%D8%B3.mp3',
                    '37': 'https://archive.org/download/a250927aaaaaa/037%20-%20%D8%A7%D9%84%D8%B5%D8%A7%D9%81%D8%A7%D8%AA.mp3',
                    '38': 'https://archive.org/download/a250927aaaaaa/038%20-%20%D8%B5.mp3',
                    '39': 'https://archive.org/download/a250927aaaaaa/039%20-%20%D8%A7%D9%84%D8%B2%D9%85%D8%B1.mp3',
                    '40': 'https://archive.org/download/a250927aaaaaa/040%20-%20%D8%BA%D8%A7%D9%81%D8%B1.mp3',
                    '41': 'https://archive.org/download/a250927aaaaaa/041%20-%20%D9%81%D8%B5%D9%84%D8%AA.mp3',
                    '42': 'https://archive.org/download/a250927aaaaaa/042%20-%20%D8%A7%D9%84%D8%B4%D9%88%D8%B1%D9%89.mp3',
                    '43': 'https://archive.org/download/a250927aaaaaa/043%20-%20%D8%A7%D9%84%D8%B2%D8%AE%D8%B1%D9%81.mp3',
                    '44': 'https://archive.org/download/a250927aaaaaa/044%20-%20%D8%A7%D9%84%D8%AF%D8%AE%D8%A7%D9%86.mp3',
                    '45': 'https://archive.org/download/a250927aaaaaa/045%20-%20%D8%A7%D9%84%D8%AC%D8%A7%D8%AB%D9%8A%D8%A9.mp3',
                    '46': 'https://archive.org/download/a250927aaaaaa/046%20-%20%D8%A7%D9%84%D8%A3%D8%AD%D9%82%D8%A7%D9%81.mp3',
                    '47': 'https://archive.org/download/a250927aaaaaa/047%20-%20%D9%85%D8%AD%D9%85%D8%AF.mp3',
                    '48': 'https://archive.org/download/a250927aaaaaa/048%20-%20%D8%A7%D9%84%D9%81%D8%AA%D8%AD.mp3',
                    '49': 'https://archive.org/download/a250927aaaaaa/049%20-%20%D8%A7%D9%84%D8%AD%D8%AC%D8%B1%D8%A7%D8%AA.mp3',
                    '50': 'https://archive.org/download/a250927aaaaaa/050%20-%20%D9%82.mp3',
                    '51': 'https://archive.org/download/a250927aaaaaa/051%20-%20%D8%A7%D9%84%D8%B0%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA.mp3',
                    '52': 'https://archive.org/download/a250927aaaaaa/052%20-%20%D8%A7%D9%84%D8%B7%D9%88%D8%B1.mp3',
                    '53': 'https://archive.org/download/a250927aaaaaa/053%20-%20%D8%A7%D9%84%D9%86%D8%AC%D9%85.mp3',
                    '54': 'https://archive.org/download/a250927aaaaaa/054%20-%20%D8%A7%D9%84%D9%82%D9%85%D8%B1.mp3',
                    '55': 'https://archive.org/download/a250927aaaaaa/055%20-%20%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86.mp3',
                    '56': 'https://archive.org/download/a250927aaaaaa/056%20-%20%D8%A7%D9%84%D9%88%D8%A7%D9%82%D8%B9%D8%A9.mp3',
                    '57': 'https://archive.org/download/a250927aaaaaa/057%20-%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AF.mp3',
                    '58': 'https://archive.org/download/a250927aaaaaa/058%20-%20%D8%A7%D9%84%D9%85%D8%AC%D8%A7%D8%AF%D9%84%D8%A9.mp3',
                    '59': 'https://archive.org/download/a250927aaaaaa/059%20-%20%D8%A7%D9%84%D8%AD%D8%B4%D8%B1.mp3',
                    '60': 'https://archive.org/download/a250927aaaaaa/060%20-%20%D8%A7%D9%84%D9%85%D9%85%D8%AA%D8%AD%D9%86%D8%A9.mp3',
                    '61': 'https://archive.org/download/a250927aaaaaa/061%20-%20%D8%A7%D9%84%D8%B5%D9%81.mp3',
                    '62': 'https://archive.org/download/a250927aaaaaa/062%20-%20%D8%A7%D9%84%D8%AC%D9%85%D8%B9%D8%A9.mp3',
                    '63': 'https://archive.org/download/a250927aaaaaa/063%20-%20%D8%A7%D9%84%D9%85%D9%86%D8%A7%D9%81%D9%82%D9%88%D9%86.mp3',
                    '64': 'https://archive.org/download/a250927aaaaaa/064%20-%20%D8%A7%D9%84%D8%AA%D8%BA%D8%A7%D8%A8%D9%86.mp3',
                    '65': 'https://archive.org/download/a250927aaaaaa/065%20-%20%D8%A7%D9%84%D8%B7%D9%84%D8%A7%D9%82.mp3',
                    '66': 'https://archive.org/download/a250927aaaaaa/066%20-%20%D8%A7%D9%84%D8%AA%D8%AD%D8%B1%D9%8A%D9%85.mp3',
                    '67': 'https://archive.org/download/a250927aaaaaa/067%20-%20%D8%A7%D9%84%D9%85%D9%84%D9%83.mp3',
                    '68': 'https://archive.org/download/a250927aaaaaa/068%20-%20%D8%A7%D9%84%D9%82%D9%84%D9%85.mp3',
                    '69': 'https://archive.org/download/a250927aaaaaa/069%20-%20%D8%A7%D9%84%D8%AD%D8%A7%D9%82%D8%A9.mp3',
                    '70': 'https://archive.org/download/a250927aaaaaa/070%20-%20%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%B1%D8%AC.mp3',
                    '71': 'https://archive.org/download/a250927aaaaaa/071%20-%20%D9%86%D9%88%D8%AD.mp3',
                    '72': 'https://archive.org/download/a250927aaaaaa/072%20-%20%D8%A7%D9%84%D8%AC%D9%86.mp3',
                    '73': 'https://archive.org/download/a250927aaaaaa/073%20-%20%D8%A7%D9%84%D9%85%D8%B2%D9%85%D9%84.mp3',
                    '74': 'https://archive.org/download/a250927aaaaaa/074%20-%20%D8%A7%D9%84%D9%85%D8%AF%D8%AB%D8%B1.mp3',
                    '75': 'https://archive.org/download/a250927aaaaaa/075%20-%20%D8%A7%D9%84%D9%82%D9%8A%D8%A7%D9%85%D8%A9.mp3',
                    '76': 'https://archive.org/download/a250927aaaaaa/076%20-%20%D8%A7%D9%84%D8%A5%D9%86%D8%B3%D8%A7%D9%86.mp3',
                    '77': 'https://archive.org/download/a250927aaaaaa/077%20-%20%D8%A7%D9%84%D9%85%D8%B1%D8%B3%D9%84%D8%A7%D8%AA.mp3',
                    '78': 'https://archive.org/download/a250927aaaaaa/078%20-%20%D8%A7%D9%84%D9%86%D8%A8%D8%A3.mp3',
                    '79': 'https://archive.org/download/a250927aaaaaa/079%20-%20%D8%A7%D9%84%D9%86%D8%A7%D8%B2%D8%B9%D8%A7%D8%AA.mp3',
                    '80': 'https://archive.org/download/a250927aaaaaa/080%20-%20%D8%B9%D8%A8%D8%B3.mp3',
                    '81': 'https://archive.org/download/a250927aaaaaa/081%20-%20%D8%A7%D9%84%D8%AA%D9%83%D9%88%D9%8A%D8%B1.mp3',
                    '82': 'https://archive.org/download/a250927aaaaaa/082%20-%20%D8%A7%D9%84%D8%A7%D9%86%D9%81%D8%B7%D8%A7%D8%B1.mp3',
                    '83': 'https://archive.org/download/a250927aaaaaa/083%20-%20%D8%A7%D9%84%D9%85%D8%B7%D9%81%D9%81%D9%8A%D9%86.mp3',
                    '84': 'https://archive.org/download/a250927aaaaaa/084%20-%20%D8%A7%D9%84%D8%A7%D9%86%D8%B4%D9%82%D8%A7%D9%82.mp3',
                    '85': 'https://archive.org/download/a250927aaaaaa/085%20-%20%D8%A7%D9%84%D8%A8%D8%B1%D9%88%D8%AC.mp3',
                    '86': 'https://archive.org/download/a250927aaaaaa/086%20-%20%D8%A7%D9%84%D8%B7%D8%A7%D8%B1%D9%82.mp3',
                    '87': 'https://archive.org/download/a250927aaaaaa/087%20-%20%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D9%89.mp3',
                    '88': 'https://archive.org/download/a250927aaaaaa/088%20-%20%D8%A7%D9%84%D8%BA%D8%A7%D8%B4%D9%8A%D8%A9.mp3',
                    '89': 'https://archive.org/download/a250927aaaaaa/089%20-%20%D8%A7%D9%84%D9%81%D8%AC%D8%B1.mp3',
                    '90': 'https://archive.org/download/a250927aaaaaa/090%20-%20%D8%A7%D9%84%D8%A8%D9%84%D8%AF.mp3',
                    '91': 'https://archive.org/download/a250927aaaaaa/091%20-%20%D8%A7%D9%84%D8%B4%D9%85%D8%B3.mp3',
                    '92': 'https://archive.org/download/a250927aaaaaa/092%20-%20%D8%A7%D9%84%D9%84%D9%8A%D9%84.mp3',
                    '93': 'https://archive.org/download/a250927aaaaaa/093%20-%20%D8%A7%D9%84%D8%B6%D8%AD%D9%89.mp3',
                    '94': 'https://archive.org/download/a250927aaaaaa/094%20-%20%D8%A7%D9%84%D8%B4%D8%B1%D8%AD.mp3',
                    '95': 'https://archive.org/download/a250927aaaaaa/095%20-%20%D8%A7%D9%84%D8%AA%D9%8A%D9%86.mp3',
                    '96': 'https://archive.org/download/a250927aaaaaa/096%20-%20%D8%A7%D9%84%D8%B9%D9%84%D9%82.mp3',
                    '97': 'https://archive.org/download/a250927aaaaaa/097%20-%20%D8%A7%D9%84%D9%82%D8%AF%D8%B1.mp3',
                    '98': 'https://archive.org/download/a250927aaaaaa/098%20-%20%D8%A7%D9%84%D8%A8%D9%8A%D9%86%D8%A9.mp3',
                    '99': 'https://archive.org/download/a250927aaaaaa/099%20-%20%D8%A7%D9%84%D8%B2%D9%84%D8%B2%D9%84%D8%A9.mp3',
                    '100': 'https://archive.org/download/a250927aaaaaa/100%20-%20%D8%A7%D9%84%D8%B9%D8%A7%D8%AF%D9%8A%D8%A7%D8%AA.mp3',
                    '101': 'https://archive.org/download/a250927aaaaaa/101%20-%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%B9%D8%A9.mp3',
                    '102': 'https://archive.org/download/a250927aaaaaa/102%20-%20%D8%A7%D9%84%D8%AA%D9%83%D8%A7%D8%AB%D8%B1.mp3',
                    '103': 'https://archive.org/download/a250927aaaaaa/103%20-%20%D8%A7%D9%84%D8%B9%D8%B5%D8%B1.mp3',
                    '104': 'https://archive.org/download/a250927aaaaaa/104%20-%20%D8%A7%D9%84%D9%87%D9%85%D8%B2%D8%A9.mp3',
                    '105': 'https://archive.org/download/a250927aaaaaa/105%20-%20%D8%A7%D9%84%D9%81%D9%8A%D9%84.mp3',
                    '106': 'https://archive.org/download/a250927aaaaaa/106%20-%20%D9%82%D8%B1%D9%8A%D8%B4.mp3',
                    '107': 'https://archive.org/download/a250927aaaaaa/107%20-%20%D8%A7%D9%84%D9%85%D8%A7%D8%B9%D9%88%D9%86.mp3',
                    '108': 'https://archive.org/download/a250927aaaaaa/108%20-%20%D8%A7%D9%84%D9%83%D9%88%D8%AB%D8%B1.mp3',
                    '109': 'https://archive.org/download/a250927aaaaaa/109%20-%20%D8%A7%D9%84%D9%83%D8%A7%D9%81%D8%B1%D9%88%D9%86.mp3',
                    '110': 'https://archive.org/download/a250927aaaaaa/110%20-%20%D8%A7%D9%84%D9%86%D8%B5%D8%B1.mp3',
                    '111': 'https://archive.org/download/a250927aaaaaa/111%20-%20%D8%A7%D9%84%D9%85%D8%B3%D8%AF.mp3',
                    '112': 'https://archive.org/download/a250927aaaaaa/112%20-%20%D8%A7%D9%84%D8%A5%D8%AE%D9%84%D8%A7%D8%B5.mp3',
                    '113': 'https://archive.org/download/a250927aaaaaa/113%20-%20%D8%A7%D9%84%D9%81%D9%84%D9%82.mp3',
                    '114': 'https://archive.org/download/a250927aaaaaa/114%20-%20%D8%A7%D9%84%D9%86%D8%A7%D8%B3.mp3'
                }
            }
        ]
    },
    {
        id: 'extra-ahmed-abdelrazeq-nasr',
        name: 'أحمد عبد الرازق نصر',
        moshaf: [
            {
                id: 'extra-ahmed-abdelrazeq-nasr-hafs-murattal',
                name: 'حفص عن عاصم - مرتل',
                server: 'https://media.way2quran.com/ahmed-nasr/hafs-an-asim/',
                surah_list: '2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114',
                tracks: {
                    '1': 'https://archive.org/download/20240312_20240312_1800/001%20%20%201%20%20%D8%A7%D9%84%D9%82%D8%A7%D8%B1%D8%A6%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%A7%D8%B2%D9%82%20%D9%86%D8%B5%D8%B1%20%D8%B3%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D9%81%D8%A7%D8%AA%D8%AD%D8%A9.mp3'
                }
            }
        ]
    },
    {
        id: 'extra-basel-mounes',
        name: 'باسل مؤنس',
        moshaf: [
            {
                id: 'extra-basel-mounes-hafs-murattal',
                name: 'حفص عن عاصم - مرتل (السور المتاحة)',
                server: 'https://media.way2quran.com/basl-mwns/hafs-an-asim/',
                surah_list: '1,8,9,11,14,15,18,20,22,23,25,28,29,30,31,34,35,36,37,42,43,44,45,46,47,50,52,53,54,55,56,57,59,60,61,62,63,64,67,68,69,73,74,75,77,78,82,83,84,85,86,87,88,89,90,91,92,93,99,103,106,107,109,112,113,114'
            }
        ]
    }
];
