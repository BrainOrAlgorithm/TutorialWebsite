/* 2026年6月济南市市中区七年级（下）期末数学 · 逐题精讲 */
(function () {
// 图解：坐标由脚本按题目条件算出
const F = {
  q7: "<svg viewBox=\"0 0 420 220\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"30\" y1=\"175\" x2=\"184\" y2=\"175\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"175\" x2=\"91.2\" y2=\"150.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"184\" y1=\"175\" x2=\"122.8\" y2=\"150.3\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"107.0\" y=\"195.0\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">7</text><text x=\"56.6\" y=\"154.6\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">3</text><text x=\"157.4\" y=\"154.6\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">3</text><text x=\"107.0\" y=\"215.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">腰为 3：两条腰碰不到一起</text><polygon points=\"283.0,175 349.0,175 316,24.6\" fill=\"#16a34a\" fill-opacity=\"0.12\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><text x=\"316.0\" y=\"195.0\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><text x=\"289.5\" y=\"103.8\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">7</text><text x=\"342.5\" y=\"103.8\" font-family=\"Times New Roman, serif\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">7</text><text x=\"316.0\" y=\"215.0\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">腰为 7：能围成</text></svg>",
  q9: "<svg viewBox=\"0 0 410 310\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"140,205 322.5,175.8 35.0,133.0\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"140,205 212.0,100.0 107.0,28.0 35.0,133.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"212.0\" y1=\"100.0\" x2=\"365\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"140\" y1=\"205\" x2=\"365\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"140\" y1=\"205\" x2=\"250.5\" y2=\"280.8\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"322.5\" y1=\"175.8\" x2=\"250.5\" y2=\"280.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"140\" y1=\"205\" x2=\"212.0\" y2=\"100.0\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><path d=\"M243.1 275.7 L248.2 268.3 L255.6 273.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.3\"/><path d=\"M206.9 107.4 L214.3 112.5 L219.4 105.1\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M145.1 197.6 L137.7 192.5 L132.6 199.9\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"134\" y=\"223\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"377\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"220.0\" y=\"92.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"103.0\" y=\"20.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"23.0\" y=\"137.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"328.5\" y=\"166.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"250.5\" y=\"298.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">K</text></svg>",
  q10a: "<svg viewBox=\"0 0 430 235\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"45\" y1=\"195.0\" x2=\"405.8\" y2=\"195.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M409.79999999999995 195 l-8 -4 v8 z\" fill=\"#1f2937\"/><line x1=\"45\" y1=\"195.0\" x2=\"45\" y2=\"19.9\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M45 15.900000000000006 l-4 8 h8 z\" fill=\"#1f2937\"/><line x1=\"45\" y1=\"42.0\" x2=\"111\" y2=\"195.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"111\" y1=\"195.0\" x2=\"155\" y2=\"93.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"155\" y1=\"93.0\" x2=\"375\" y2=\"195.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"155\" y1=\"195.0\" x2=\"155\" y2=\"93.0\" stroke=\"#1f2937\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"45\" y1=\"93.0\" x2=\"155\" y2=\"93.0\" stroke=\"#1f2937\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><line x1=\"45\" y1=\"169.5\" x2=\"366.2\" y2=\"169.5\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"100.0\" cy=\"169.5\" r=\"3.5\" fill=\"#e11d48\"/><text x=\"94.0\" y=\"185.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"end\">2.5</text><circle cx=\"122.0\" cy=\"169.5\" r=\"3.5\" fill=\"#e11d48\"/><text x=\"129.0\" y=\"185.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"start\">3.5</text><circle cx=\"320.0\" cy=\"169.5\" r=\"3.5\" fill=\"#e11d48\"/><text x=\"314.0\" y=\"185.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\" text-anchor=\"end\">12.5</text><text x=\"38\" y=\"47.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"end\">90</text><text x=\"38\" y=\"98.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"end\">60</text><text x=\"38\" y=\"174.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"end\">15</text><text x=\"111\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><text x=\"155\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">5</text><text x=\"375\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">15</text><text x=\"35\" y=\"211.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">O</text><text x=\"55\" y=\"25.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"start\">y/cm</text><text x=\"409.8\" y=\"186.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"end\">x/min</text></svg>",
  q10b: "<svg viewBox=\"0 0 430 250\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"95.0\" y1=\"50.0\" x2=\"95.0\" y2=\"245.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"95.0\" y=\"40.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><line x1=\"239.0\" y1=\"50.0\" x2=\"239.0\" y2=\"245.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"239.0\" y=\"40.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><line x1=\"383.0\" y1=\"50.0\" x2=\"383.0\" y2=\"245.0\" stroke=\"#9ca3af\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/><text x=\"383.0\" y=\"40.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><line x1=\"95.0\" y1=\"70.0\" x2=\"383.0\" y2=\"70.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"67.0\" y=\"75.0\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"end\">x=0</text><circle cx=\"239.0\" cy=\"70.0\" r=\"4\" fill=\"#e11d48\"/><circle cx=\"383.0\" cy=\"70.0\" r=\"4\" fill=\"#2563eb\"/><text x=\"250.0\" y=\"63.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"394.0\" y=\"87.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">Q</text><line x1=\"95.0\" y1=\"122.0\" x2=\"383.0\" y2=\"122.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"67.0\" y=\"127.0\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"end\">x=3</text><circle cx=\"325.4\" cy=\"122.0\" r=\"4\" fill=\"#e11d48\"/><circle cx=\"325.4\" cy=\"122.0\" r=\"2.2\" fill=\"#2563eb\"/><text x=\"336.4\" y=\"115.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"336.4\" y=\"139.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">Q</text><line x1=\"95.0\" y1=\"174.0\" x2=\"383.0\" y2=\"174.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"67.0\" y=\"179.0\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"end\">x=5</text><circle cx=\"383.0\" cy=\"174.0\" r=\"4\" fill=\"#e11d48\"/><circle cx=\"287.0\" cy=\"174.0\" r=\"4\" fill=\"#2563eb\"/><text x=\"394.0\" y=\"167.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"298.0\" y=\"191.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">Q</text><line x1=\"95.0\" y1=\"226.0\" x2=\"383.0\" y2=\"226.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"67.0\" y=\"231.0\" font-family=\"Times New Roman, serif\" font-size=\"15\" fill=\"#1f2937\" text-anchor=\"end\">x=15</text><circle cx=\"95.0\" cy=\"226.0\" r=\"4\" fill=\"#e11d48\"/><circle cx=\"95.0\" cy=\"226.0\" r=\"2.2\" fill=\"#2563eb\"/><text x=\"106.0\" y=\"219.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">P</text><text x=\"106.0\" y=\"243.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\" text-anchor=\"middle\">Q</text></svg>",
  q13: "<svg viewBox=\"0 0 380 205\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"295.7,87.0 35,165 347,165\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"252.9,21.8 35,165 347,165\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"165\" x2=\"295.7\" y2=\"87.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"295.7\" y1=\"87.0\" x2=\"295.7\" y2=\"165\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M295.7 156.0 L286.7 156.0 L286.7 165.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.3\"/><path d=\"M245.4 26.7 L250.3 34.3 L257.8 29.3\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><path d=\"M73.4 139.7 A46 46 0 0 1 79.1 151.8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M73.3 153.5 A40 40 0 0 1 75.0 165.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"270.1\" y1=\"57.1\" x2=\"278.5\" y2=\"51.7\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"290.7\" y1=\"126.0\" x2=\"300.7\" y2=\"126.0\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"252.9\" y=\"13.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"24\" y=\"171\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"358\" y=\"171\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"307.7\" y=\"85.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"295.7\" y=\"183\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text></svg>",
  q15: "<svg viewBox=\"0 0 430 300\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"215,35.7 31.1,190 129.5,190\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"173.3,272.1 398.9,190 306.4,156.3\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"215,35.7 31.1,190 398.9,190\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"398.9\" y1=\"190\" x2=\"142.4\" y2=\"96.7\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"215\" y1=\"35.7\" x2=\"129.5\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"215\" y1=\"35.7\" x2=\"306.4\" y2=\"156.3\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"398.9\" y1=\"190\" x2=\"173.3\" y2=\"272.1\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"306.4\" y1=\"156.3\" x2=\"173.3\" y2=\"272.1\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"215\" y1=\"35.7\" x2=\"173.3\" y2=\"272.1\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M55.1 190.0 A24 24 0 0 0 49.5 174.6\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M376.3 181.8 A24 24 0 0 0 376.3 198.2\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"80.3\" y1=\"195.0\" x2=\"80.3\" y2=\"185.0\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><line x1=\"354.4\" y1=\"168.5\" x2=\"350.9\" y2=\"177.8\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><text x=\"215\" y=\"27.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"20.1\" y=\"196\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"409.9\" y=\"196\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"131.4\" y=\"93.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"131.5\" y=\"208\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"312.4\" y=\"147.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text><text x=\"169.3\" y=\"290.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text></svg>",
  q19: "<svg viewBox=\"0 0 380 370\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"38\" y1=\"332\" x2=\"38\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"332\" x2=\"342\" y2=\"332\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"76\" y1=\"332\" x2=\"76\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"294\" x2=\"342\" y2=\"294\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"114\" y1=\"332\" x2=\"114\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"256\" x2=\"342\" y2=\"256\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"152\" y1=\"332\" x2=\"152\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"218\" x2=\"342\" y2=\"218\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"190\" y1=\"332\" x2=\"190\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"180\" x2=\"342\" y2=\"180\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"228\" y1=\"332\" x2=\"228\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"142\" x2=\"342\" y2=\"142\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"266\" y1=\"332\" x2=\"266\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"104\" x2=\"342\" y2=\"104\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"304\" y1=\"332\" x2=\"304\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"66\" x2=\"342\" y2=\"66\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"342\" y1=\"332\" x2=\"342\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"38\" y1=\"28\" x2=\"342\" y2=\"28\" stroke=\"#9ca3af\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"22.8\" y1=\"347.2\" x2=\"361.0\" y2=\"9.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><text x=\"371.0\" y=\"21.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">l</text><polygon points=\"342,256 228,218 152,294\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><polygon points=\"114,28 152,142 76,218\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"342\" y1=\"256\" x2=\"152\" y2=\"142\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"114\" y1=\"28\" x2=\"199.5\" y2=\"170.5\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"199.5\" cy=\"170.5\" r=\"4\" fill=\"#16a34a\"/><text x=\"114\" y=\"22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"165\" y=\"144\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"66\" y=\"232\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"355\" y=\"262\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">A<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"219\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">B<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"146\" y=\"312\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">C<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"201.5\" y=\"160.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">P</text></svg>",
  q24a: "<svg viewBox=\"0 0 400 290\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50\" y1=\"248\" x2=\"159.4\" y2=\"102.1\" stroke=\"#6b7280\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\"/><path d=\"M154.0 109.3 L161.2 114.7 L166.6 107.5\" fill=\"none\" stroke=\"#6b7280\" stroke-width=\"1.3\"/><line x1=\"50\" y1=\"20\" x2=\"278\" y2=\"248\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"50\" y1=\"248\" x2=\"268.9\" y2=\"184.2\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"50\" y1=\"248\" x2=\"232.4\" y2=\"156.8\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><polygon points=\"50,20 50,248 354,248\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M50.0 239.0 L59.0 239.0 L59.0 248.0\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><circle cx=\"278\" cy=\"248\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"268.9\" cy=\"184.2\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"232.4\" cy=\"156.8\" r=\"3.6\" fill=\"#16a34a\"/><text x=\"39\" y=\"22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"40\" y=\"262\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"366\" y=\"256\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"167.4\" y=\"94.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">H</text><text x=\"278\" y=\"268\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\" text-anchor=\"middle\">P<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">1</tspan></text><text x=\"282.9\" y=\"178.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\" text-anchor=\"middle\">P<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">2</tspan></text><text x=\"244.4\" y=\"148.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\" text-anchor=\"middle\">P<tspan font-size=\"11\" dy=\"4\" font-style=\"normal\">3</tspan></text></svg>",
  q24b: "<svg viewBox=\"0 0 460 195\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"32\" y1=\"66\" x2=\"32\" y2=\"150\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><line x1=\"32\" y1=\"150\" x2=\"200\" y2=\"150\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><line x1=\"32\" y1=\"66\" x2=\"32\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"32\" y1=\"24\" x2=\"200\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"200\" y1=\"150\" x2=\"32\" y2=\"66\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"200\" cy=\"150\" r=\"3.6\" fill=\"#1f2937\"/><circle cx=\"32\" cy=\"66\" r=\"3.6\" fill=\"#1f2937\"/><text x=\"22\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"214\" y=\"166\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C(P)</text><text x=\"22\" y=\"71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">Q</text><text x=\"116\" y=\"186\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">t=4</text><text x=\"22\" y=\"164\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><line x1=\"268\" y1=\"150\" x2=\"268\" y2=\"24\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><line x1=\"268\" y1=\"24\" x2=\"368.8\" y2=\"99.6\" stroke=\"#e11d48\" stroke-width=\"2.6\"/><line x1=\"368.8\" y1=\"99.6\" x2=\"436\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"436\" y1=\"150\" x2=\"268\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"268\" y1=\"150\" x2=\"368.8\" y2=\"99.6\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><circle cx=\"268\" cy=\"150\" r=\"3.6\" fill=\"#1f2937\"/><circle cx=\"368.8\" cy=\"99.6\" r=\"3.6\" fill=\"#1f2937\"/><text x=\"258\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"262\" y=\"168\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B(P)</text><text x=\"377.8\" y=\"92.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">Q</text><text x=\"352\" y=\"186\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">t=12</text><text x=\"446\" y=\"164\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text></svg>",
  q25a: "<svg viewBox=\"0 0 400 235\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"196.2,146.0 165,200 35.4,200\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"357,200 325.8,146.0 196.2,146.0\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"261,33.7 357,200 165,200\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"35.4\" y1=\"200\" x2=\"165\" y2=\"200\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"35.4\" y1=\"200\" x2=\"196.2\" y2=\"146.0\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"196.2\" y1=\"146.0\" x2=\"357\" y2=\"200\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"196.2\" y1=\"146.0\" x2=\"325.8\" y2=\"146.0\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><line x1=\"261.0\" y1=\"151.0\" x2=\"261.0\" y2=\"141.0\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"100.2\" y1=\"195.0\" x2=\"100.2\" y2=\"205.0\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"224.3\" y1=\"87.4\" x2=\"232.9\" y2=\"92.3\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><line x1=\"177.3\" y1=\"168.8\" x2=\"185.9\" y2=\"173.8\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"175.3\" y1=\"172.2\" x2=\"183.9\" y2=\"177.2\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"336.1\" y1=\"173.8\" x2=\"344.7\" y2=\"168.8\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"338.1\" y1=\"177.2\" x2=\"346.7\" y2=\"172.2\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M171.5 188.7 A13 13 0 0 0 152.0 200.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M332.3 157.3 A13 13 0 0 1 312.8 146.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><text x=\"261\" y=\"25.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"368\" y=\"208\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"167\" y=\"218\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"186.2\" y=\"142.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"25.4\" y=\"208\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">E</text><text x=\"337.8\" y=\"144.0\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">F</text></svg>",
  q25b: "<svg viewBox=\"0 0 400 250\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"144,29.9 110.2,88.4 180.4,210\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"180.4,210 248,210 318.2,88.4\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"144,29.9 40,210 248,210\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"248\" y1=\"210\" x2=\"352\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"144\" y1=\"29.9\" x2=\"180.4\" y2=\"210\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180.4\" y1=\"210\" x2=\"318.2\" y2=\"88.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"248\" y1=\"210\" x2=\"318.2\" y2=\"88.4\" stroke=\"#1f2937\" stroke-width=\"1.6\"/><line x1=\"180.4\" y1=\"210\" x2=\"110.2\" y2=\"88.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><path d=\"M116.7 77.1 A13 13 0 0 1 116.7 99.7\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><path d=\"M254.5 198.7 A13 13 0 0 0 235.0 210.0\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"123.8\" y1=\"54.9\" x2=\"132.4\" y2=\"59.9\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"121.8\" y1=\"58.4\" x2=\"130.4\" y2=\"63.4\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"212.2\" y1=\"215.0\" x2=\"212.2\" y2=\"205.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"216.2\" y1=\"215.0\" x2=\"216.2\" y2=\"205.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><path d=\"M131.0 52.4 A26 26 0 0 0 149.2 55.4\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M195.4 196.8 A20 20 0 0 1 200.4 210.0\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"144\" y=\"21.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">A</text><text x=\"30\" y=\"220\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">B</text><text x=\"180.4\" y=\"228\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">M</text><text x=\"248\" y=\"228\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">C</text><text x=\"362\" y=\"218\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">D</text><text x=\"328.2\" y=\"86.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">N</text><text x=\"99.2\" y=\"86.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\" text-anchor=\"middle\">G</text></svg>"
};
(window.QC_ANA = window.QC_ANA || {})["jn-7-math-b-shizhong-fin-2026"] = { q: {
"1": {
  answer: "C",
  knowledge: [{ name: "轴对称图形", content: "一个图形沿一条直线折叠后，直线两旁的部分能够完全重合，这个图形就叫轴对称图形，这条直线叫对称轴。判断一幅图是不是轴对称图形时用。" }],
  keys: [{ q: "轴对称图形", m: "要找一条直线，把图沿这条直线对折，两边能完全重合。", at: [[1, "沿这条直线对折"]] }],
  idea: "对每幅图都想象对折一次，看两边能不能完全重合。",
  steps: [{ title: "想象把每幅图对折", work: ["在每幅图上找一条直线，沿这条直线对折，看两边是否完全重合。", "C 图：沿两匹马正中间的竖直线对折，左边的马和右边的马完全重合。"], why: "题目问的是轴对称图形，轴对称图形就是用“对折后完全重合”来规定的。" }],
  options: [
    { key: "A", correct: false, reason: "只有一匹马，马头在左、马尾在右，沿竖直线对折后，马头落在马尾上，不能重合；沿其他直线对折也不能重合。" },
    { key: "B", correct: false, reason: "外框左右对称，但框里左边是马、右边是“福”字，对折后马和“福”字不能重合。" },
    { key: "C", correct: true, reason: "两匹马面对面，形状、大小相同，正中间的竖直线就是对称轴。" },
    { key: "D", correct: false, reason: "一匹马朝左站着，梅花只在右上方，找不到能让两边重合的直线。" }],
  pitfalls: ["只看外框或大致形状就下结论，容易误选 B。框里面的图案也要能重合。"],
  summary: "判断轴对称图形：先找可能的对称轴，再检查每一处细节对折后能不能重合。"
},
"2": {
  answer: "B",
  knowledge: [{ name: "用科学记数法表示绝对值小于 1 的数", content: "写成 $a\\times10^{-n}$，其中 $1\\le a<10$，$n$ 是正整数。$n$ 等于原数中第一个不是 $0$ 的数字前面所有 $0$ 的个数（包括小数点前面的那个 $0$）。" }],
  keys: [{ q: "0.0000000075 用科学记数法表示", m: "先定 $a$：把小数点移到第一个不是 $0$ 的数字 $7$ 的后面，得 $a=7.5$；再数 $7$ 前面一共有几个 $0$，定出指数。", at: [[1, "$a=7.5$"], [2, "$n=9$"]] }],
  idea: "先确定 $a$，再确定 $10$ 的指数。",
  steps: [
    { title: "确定 a", work: ["把 $0.0000000075$ 的小数点移到 $7$ 的后面，得到 $a=7.5$，满足 $1\\le a<10$。"], why: "科学记数法要求 $a$ 的整数部分只有一位，而且不能是 $0$。" },
    { title: "确定 10 的指数", work: ["数一数 $7$ 前面的 $0$：小数点前面有 $1$ 个，小数点后面有 $8$ 个，一共 $1+8=9$ 个，所以 $n=9$。", "$0.0000000075=7.5\\times10^{-9}$"], why: "原数比 $1$ 小，指数是负数，所以写成 $10^{-9}$。" }],
  crux: 2, end: [2, "$0.0000000075=7.5\\times10^{-9}$"],
  options: [
    { key: "A", correct: false, reason: "$a=0.75$ 比 $1$ 小，不合科学记数法的要求。" },
    { key: "B", correct: true, reason: "$7.5$ 在 $1$ 和 $10$ 之间，指数 $-9$ 也数对了。" },
    { key: "C", correct: false, reason: "$7.5\\times10^{-8}=0.000000075$，比原数少了一个 $0$。这是漏数了小数点前面的那个 $0$。" },
    { key: "D", correct: false, reason: "$a=75$ 比 $10$ 大，不合科学记数法的要求。" }],
  pitfalls: ["只数小数点后面的 $8$ 个 $0$，忘了小数点前面的 $0$，会误选 C。"],
  summary: "小于 $1$ 的正数：第一个不是 $0$ 的数字前面有几个 $0$，指数就是负几。"
},
"3": {
  answer: "B",
  knowledge: [
    { name: "勾股定理的逆定理", content: "如果三角形的三边 $a$，$b$，$c$ 满足 $a^2+b^2=c^2$，那么这个三角形是直角三角形，边 $c$ 所对的角是直角。知道三边、要判断直角时用。" },
    { name: "三角形内角和定理", content: "三角形三个内角的和等于 $180^\\circ$。知道角的关系、要求角的度数时用。" },
    { name: "三角形三边关系", content: "三角形任意两边之和大于第三边。先用它检查三条线段能不能围成三角形。" }],
  keys: [
    { q: "不能判断", m: "三个选项能推出直角，要找的是推不出直角的那一个。", at: [["B", "推不出直角"]] },
    { q: "a : b : c = 2 : 3 : 5", src: "选项 B", m: "可以设三边为 $2k$，$3k$，$5k$，再检查三边。", at: [[2, "$a=2k$，$b=3k$，$c=5k$"]] },
    { q: "∠A = ∠B - ∠C", src: "选项 C", m: "移项后能看出 $\\angle B$ 等于另外两个角的和。", at: [[1, "$\\angle A+\\angle C=\\angle B$"]] },
    { q: "∠A : ∠B : ∠C = 1 : 2 : 3", src: "选项 D", m: "把 $180^\\circ$ 按 $1:2:3$ 分，算最大的角 $\\angle C$。", at: [[1, "$\\angle C=180^\\circ\\times\\dfrac{3}{1+2+3}=90^\\circ$"]] }],
  idea: "给角的选项，算最大的角是不是 $90^\\circ$；给边的选项，看较小两边的平方和是不是等于最大边的平方。",
  steps: [
    { title: "看给角的 C、D 两项", work: [
      "C 项：由 $\\angle A=\\angle B-\\angle C$，得 $\\angle A+\\angle C=\\angle B$（移项）",
      "把 $\\angle A+\\angle C=\\angle B$ 代入 $\\angle A+\\angle B+\\angle C=180^\\circ$（三角形内角和定理），得 $2\\angle B=180^\\circ$",
      "$\\therefore\\angle B=90^\\circ$（两边同除以 $2$）",
      "D 项：最大的角 $\\angle C=180^\\circ\\times\\dfrac{3}{1+2+3}=90^\\circ$（三角形内角和定理）"], why: "只要有一个角是 $90^\\circ$，就是直角三角形，所以求最大的角就够了。" },
    { title: "看给边的 A、B 两项", work: [
      "A 项：$a^2+b^2=c^2$，所以 $\\angle C=90^\\circ$（勾股定理的逆定理）",
      "B 项：设 $a=2k$，$b=3k$，$c=5k$（$k>0$）",
      "$a+b=2k+3k=5k=c$，两边之和等于第三边，这样的三条线段围不成三角形。"], why: "看到三边的比，先检查能不能围成三角形，再谈是不是直角三角形。" }],
  crux: 2,
  options: [
    { key: "A", correct: true, reason: "三边满足 $a^2+b^2=c^2$，能判断 $\\angle C$ 是直角。" },
    { key: "B", correct: false, reason: "按三边的比取 $2$，$3$，$5$ 来算：$2^2+3^2=13$，$5^2=25$，两个数不相等，推不出直角。" },
    { key: "C", correct: true, reason: "能推出 $\\angle B=90^\\circ$。要注意直角是 $\\angle B$，不是 $\\angle C$。" },
    { key: "D", correct: true, reason: "三个角是 $30^\\circ$，$60^\\circ$，$90^\\circ$，能判断是直角三角形。" }],
  pitfalls: ["看到 $2+3=5$ 就以为 B 项是直角三角形。勾股定理的逆定理比较的是边的平方，不是边本身。"],
  summary: "判断直角三角形：给角就算最大角，给边就比较平方。"
},
"4": {
  answer: "A",
  knowledge: [
    { name: "积的乘方与幂的乘方", content: "$(ab)^n=a^nb^n$，$(a^m)^n=a^{mn}$。括号里每个因数都要乘方，包括数字和负号。" },
    { name: "同底数幂的乘法", content: "$a^m\\cdot a^n=a^{m+n}$，底数不变，指数相加。" },
    { name: "完全平方公式", content: "$(a-b)^2=a^2-2ab+b^2$，展开后有三项。" }],
  keys: [{ q: "运算正确", m: "四个式子用的运算法则不同，要逐个算出右边应该等于什么。", at: [[1, "$\\therefore(-2mn^3)^2=4m^2n^6$"]] }],
  idea: "先看清每个式子是哪一种运算，再用对应的法则算。",
  steps: [{ title: "按积的乘方计算 A 项", work: ["$(-2mn^3)^2=(-2)^2\\cdot m^2\\cdot(n^3)^2$（积的乘方）", "$(-2)^2=4$，$(n^3)^2=n^{3\\times2}=n^6$（幂的乘方，指数相乘）", "$\\therefore(-2mn^3)^2=4m^2n^6$"], why: "括号里有 $-2$、$m$、$n^3$ 三个因数，要分别平方。" }],
  options: [
    { key: "A", correct: true, reason: "三个因数都平方了，负数的平方是正数，符号也对。" },
    { key: "B", correct: false, reason: "应该是 $m^2\\cdot m^4=m^{2+4}=m^6$。写成 $m^8$ 是把指数相乘了。" },
    { key: "C", correct: false, reason: "应该是 $(m-n)^2=m^2-2mn+n^2$。这一项的右边漏了中间项 $-2mn$，最后一项的符号也错了。" },
    { key: "D", correct: false, reason: "应该是 $m+m=2m$。合并同类项只把系数相加，$m$ 的指数不变。" }],
  pitfalls: ["同底数幂相乘是指数相加，幂的乘方才是指数相乘，两条法则混用就会误选 B。"],
  summary: "先认出运算的种类，再选法则，最后检查系数、符号、指数三处。"
},
"5": {
  answer: "D",
  knowledge: [{ name: "事件的分类", content: "一定会发生的事件叫必然事件；一定不会发生的事件叫不可能事件；可能发生也可能不发生的事件叫随机事件。" }],
  keys: [{ q: "不可能事件", m: "要找一定不会发生的事。只是发生的机会很小，不算不可能。", at: [[1, "一定不会发生"]] }],
  idea: "对每个事件问一句：会不会发生？",
  steps: [{ title: "看 D 项的盒子里有什么球", work: ["盒子里只有黄球和白球，没有红球，所以“摸到红球”一定不会发生，是不可能事件。"], why: "摸球能摸出什么颜色，由盒子里装了哪些球决定。" }],
  options: [
    { key: "A", correct: true, reason: "买彩票可能中奖，也可能不中奖，这件事能发生，是随机事件。" },
    { key: "B", correct: true, reason: "抛硬币可能正面朝下，也可能正面朝上，这件事能发生，是随机事件。" },
    { key: "C", correct: true, reason: "三角形任意两边之和都大于第三边，这件事一定发生，是必然事件。" },
    { key: "D", correct: false, reason: "“只装有黄球和白球”说明没有红球，摸到红球做不到。" }],
  pitfalls: ["觉得中奖太难，就把 A 当成不可能事件。中奖的机会小，但仍然可能发生。"],
  summary: "一定发生是必然事件，一定不发生是不可能事件，说不准的是随机事件。"
},
"6": {
  answer: "A",
  knowledge: [
    { name: "多项式乘多项式", content: "用一个多项式的每一项乘另一个多项式的每一项，再把所得的积相加。" },
    { name: "不含某一项", content: "先展开并合并同类项。不含某一项，就是合并后这一项的系数等于 $0$。" }],
  keys: [
    { q: "(x + a)(x + 2)", m: "先把括号乘开，才能看到一次项。", at: [[1, "$(x+a)(x+2)=x^2+2x+ax+2a$"]] },
    { q: "不含 x 的一次项", m: "一次项是含 $x$ 的那一项，它的系数要等于 $0$。", at: [[2, "$2+a=0$"]] },
    { goal: true, q: "a 的值", m: "用“一次项系数等于 $0$”列方程求 $a$。" }],
  idea: "先展开合并，找出一次项的系数，再让这个系数等于 $0$。",
  steps: [
    { title: "展开并合并同类项", work: ["$(x+a)(x+2)=x^2+2x+ax+2a$", "$=x^2+(2+a)x+2a$（合并 $2x$ 和 $ax$）"], why: "一次项有 $2x$ 和 $ax$ 两个，合并后才能看出总的系数。" },
    { title: "让一次项系数等于 0", work: ["$\\because$ 结果中不含 $x$ 的一次项", "$\\therefore$ $2+a=0$（一次项的系数等于 $0$）", "$a=-2$（移项）"], why: "系数是 $0$，不管 $x$ 取什么数，这一项都是 $0$，也就是没有这一项。" }],
  crux: 2, end: [2, "$a=-2$"],
  options: [
    { key: "A", correct: true, reason: "一次项 $2x$ 和 $-2x$ 正好抵消。" },
    { key: "B", correct: false, reason: "$a=0$ 时，一次项是 $2x$，还在。" },
    { key: "C", correct: false, reason: "$a=1$ 时，一次项是 $2x+x=3x$，还在。" },
    { key: "D", correct: false, reason: "$a=2$ 时，一次项是 $2x+2x=4x$。这是解方程 $2+a=0$ 时忘了变号。" }],
  check: "把 $a=-2$ 代回去：$(x-2)(x+2)=x^2-4$，确实没有一次项。",
  pitfalls: ["让常数项 $2a=0$，得到 $a=0$，误选 B。一次项是含 $x$ 的项，$2a$ 是常数项。"],
  summary: "“不含哪一项”就展开合并，让那一项的系数等于 $0$。"
},
"7": {
  answer: "D",
  knowledge: [
    { name: "等腰三角形", content: "有两条边相等的三角形叫等腰三角形，相等的两条边叫腰，另一条边叫底边。" },
    { name: "三角形三边关系", content: "三角形任意两边之和大于第三边。检验时，看较短的两边之和是否大于最长边。" }],
  keys: [
    { q: "等腰三角形的两边长分别是 3 和 7", m: "没有说哪条是腰，$3$ 和 $7$ 都可能是腰，要分两种情况。", at: [[1, "腰为 $3$"], [2, "腰为 $7$"]] },
    { goal: true, q: "周长", m: "先确定能围成三角形的三边，再相加。" }],
  idea: "分“腰为 $3$”和“腰为 $7$”两种情况，每种都用三边关系检验。",
  steps: [
    { title: "腰为 3 时", work: ["腰为 $3$ 时，三边是 $3$，$3$，$7$。", "$3+3=6$，$6<7$，不满足“任意两边之和大于第三边”，围不成三角形，舍去。"], why: "$3$ 和 $7$ 相差很大，两条短边可能碰不到一起，所以必须检验。" },
    { title: "腰为 7 时", work: ["腰为 $7$ 时，三边是 $7$，$7$，$3$。", "$3+7=10$，$10>7$，能围成三角形。", "周长是 $7+7+3=17$。"], why: "只剩这一种情况成立，所以周长只有一个答案。" }],
  crux: 1, end: [2, "$7+7+3=17$"],
  options: [
    { key: "A", correct: false, reason: "分了两种情况，但没有检验 $3$，$3$，$7$ 能不能围成三角形，多写了 $13$。" },
    { key: "B", correct: false, reason: "$13$ 对应的三边围不成三角形；$21=7+7+7$，三边中没有 $3$，与题目不符。" },
    { key: "C", correct: false, reason: "$13=3+3+7$，这三条线段围不成三角形。" },
    { key: "D", correct: true, reason: "只有 $7$，$7$，$3$ 能围成三角形。" }],
  figures: [{ svg: F.q7, caption: "左：腰为 3，两条腰太短，碰不到一起。右：腰为 7，能围成三角形。", legend: [{ color: "#e11d48", style: "dash", label: "长为 3 的两条腰，合起来只有 6，比底边 7 短" }, { color: "#16a34a", style: "fill", label: "三边是 7，7，3 的等腰三角形" }] }],
  pitfalls: ["分完两种情况就直接写两个周长，忘了用三边关系检验，会误选 A。"],
  summary: "等腰三角形没说清腰和底时，分两种情况，每种都要检验三边关系。"
},
"8": {
  answer: "C",
  knowledge: [
    { name: "同角的余角相等", content: "如果两个角都与同一个角互余，那么这两个角相等。图中直角很多时，常用它找相等的角。" },
    { name: "全等三角形的判定（AAS）", content: "两角分别相等，且其中一组等角的对边相等的两个三角形全等。全等三角形的对应边相等。" }],
  keys: [
    { q: "等腰直角三角板", m: "两条直角边 $BC$ 和 $CA$ 相等，$\\angle ACB=90^\\circ$。", at: [[2, "$\\because\\angle ACB=90^\\circ$"], [3, "$BC=CA$"]] },
    { q: "直角顶点 C 在书架底部 DE 上", m: "点 $D$，$C$，$E$ 在同一条直线上，$\\angle DCE$ 是平角。", at: [[2, "点 $D$，$C$，$E$ 在同一条直线上"]] },
    { q: "每本书长 20cm，厚度为 2cm", m: "竖放的书，高是书长 $20$ cm；平放的书，每本高 $2$ cm。", at: [[1, "$BD=2\\times2=4$"], [1, "$AE=20$"]] },
    { q: "左侧平放 2 本书", src: "题图", m: "左侧书的总高度是 $2$ 个厚度。", at: [[1, "左侧平放 $2$ 本书"]] },
    { goal: true, q: "两摞书之间的距离 DE", m: "$DE$ 由 $DC$ 和 $CE$ 两段组成，把两段分别求出来。" }],
  idea: "先用书的尺寸求出 $BD$ 和 $AE$，再证明 $\\triangle BDC$ 和 $\\triangle CEA$ 全等，把 $DC$ 和 $CE$ 换成已知的长度。",
  steps: [
    { title: "把书的尺寸换成线段的长", work: ["$BD=2\\times2=4$（左侧平放 $2$ 本书，每本厚 $2$ cm）", "$AE=20$（右侧的书竖着放，$AE$ 就是书的长度）"], why: "$DC$ 和 $CE$ 不能直接知道，先把能知道的线段写出来。" },
    { title: "找出相等的角", work: ["$\\because\\angle BDC=90^\\circ$（书的侧边与书架底部垂直）", "$\\therefore\\angle DBC+\\angle BCD=90^\\circ$（直角三角形的两个锐角互余）", "$\\because\\angle ACB=90^\\circ$，点 $D$，$C$，$E$ 在同一条直线上", "$\\therefore\\angle ECA+\\angle BCD=180^\\circ-90^\\circ=90^\\circ$（平角等于 $180^\\circ$）", "$\\therefore\\angle DBC=\\angle ECA$（同角的余角相等）"], why: "$D$，$C$，$E$ 三处都有直角，就想到用“同角的余角相等”找一组相等的锐角。" },
    { title: "证明两个三角形全等", work: ["在 $\\triangle BDC$ 和 $\\triangle CEA$ 中：", "$\\angle BDC=\\angle CEA=90^\\circ$（书的侧边与书架底部垂直）", "$\\angle DBC=\\angle ECA$（第 2 步已证）", "$BC=CA$（等腰直角三角板的两条直角边相等）", "$\\therefore\\triangle BDC\\cong\\triangle CEA$（AAS）"], why: "已知 $BD$ 和 $AE$，想求 $DC$ 和 $CE$，这四条线段正好是 $\\triangle BDC$ 和 $\\triangle CEA$ 的直角边。" },
    { title: "求 DE", work: ["$\\therefore DC=AE=20$，$CE=BD=4$（全等三角形的对应边相等）", "$DE=DC+CE=20+4=24$，单位是 cm。"], why: "点 $C$ 在 $DE$ 上，所以 $DE$ 是两段的和。" }],
  crux: 3, end: [4, "$DE=DC+CE=20+4=24$"],
  options: [
    { key: "A", correct: false, reason: "$20$ 只是 $DC$ 这一段的长，漏加了 $CE$。" },
    { key: "B", correct: false, reason: "$22=20+2$，把左侧两本书的高度当成了一本书的厚度。" },
    { key: "C", correct: true, reason: "$DC$ 和 $CE$ 两段都求对了，而且相加了。" },
    { key: "D", correct: false, reason: "$26=20+6$，把左侧的书数成了 $3$ 本。" }],
  pitfalls: ["对应边找错，写成 $DC=BD$。相等的角所对的边才是对应边：$\\angle DBC$ 对着 $DC$，$\\angle ECA$ 对着 $AE$，所以是 $DC=AE$。"],
  summary: "一条直线上有三个直角，又有一组相等的斜边，就找左右两个直角三角形全等。"
},
"9": {
  answer: "B",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。以三边为边长的三个正方形，两个小正方形的面积和等于大正方形的面积。" },
    { name: "平行线间的距离处处相等", content: "两条直线平行，一条直线上任意一点到另一条直线的距离都相等。点在平行线上移动时，用它说明三角形的高不变。" }],
  keys: [
    { q: "∠ACB = 90°", m: "可以用勾股定理；还能推出点 $H$，$C$，$B$ 在同一条直线上。", at: [[1, "$AC^2=AB^2-BC^2$"], [2, "$\\because\\angle ACB=90^\\circ$"]] },
    { q: "正方形 ACHM", m: "$AM=AC$，$AC\\perp AM$，$AM\\parallel CH$。", at: [[2, "$\\because AM\\parallel CH$"], [3, "$AM=AC$"]] },
    { q: "正方形 ABDE 的面积为 25，正方形 BCFG 的面积为 17", m: "正方形的面积是边长的平方，所以 $AB^2=25$，$BC^2=17$。", at: [[1, "$AB^2=25$，$BC^2=17$"]] },
    { q: "点 N 在直线 BC 上", m: "不管 $N$ 在直线 $BC$ 的哪个位置，$N$ 到 $AM$ 的距离都一样。", at: [[2, "点 $N$ 在直线 $BC$ 上"]] },
    { goal: true, q: "△ANM 的面积", m: "以 $AM$ 为底，找点 $N$ 到直线 $AM$ 的距离作高。" }],
  idea: "以 $AM$ 为底，高正好等于 $AC$，所以 $\\triangle ANM$ 的面积是正方形 $ACHM$ 面积的一半。先用勾股定理求 $AC^2$。",
  steps: [
    { title: "求正方形 ACHM 的面积", work: ["$AB^2=25$，$BC^2=17$（正方形的面积等于边长的平方）", "$AC^2=AB^2-BC^2$（勾股定理，$AB$ 是斜边）", "$AC^2=25-17=8$"], why: "三个正方形分别建在直角三角形的三条边上，面积就是三边的平方。" },
    { title: "找 △ANM 的高", work: ["$\\because\\angle ACB=90^\\circ$，$\\angle ACH=90^\\circ$（正方形的角是直角）", "$\\therefore\\angle ACB+\\angle ACH=180^\\circ$，点 $H$，$C$，$B$ 在同一条直线上", "$\\because AM\\parallel CH$（正方形的对边平行）", "$\\therefore AM\\parallel BC$（$CH$ 和 $BC$ 在同一条直线上）", "过点 $N$ 作 $NK\\perp AM$，交 $MA$ 的延长线于点 $K$（图中蓝色虚线）。", "$\\because$ 点 $N$ 在直线 $BC$ 上，$AC\\perp AM$（正方形的角是直角）", "$\\therefore NK=AC$（$AM\\parallel BC$，平行线间的距离处处相等）"], why: "点 $N$ 的位置没有确定，面积却能求出来，说明点 $N$ 移动时高不变，这就提醒我们找平行线。" },
    { title: "求面积", work: ["$S_{\\triangle ANM}=\\dfrac{1}{2}\\cdot AM\\cdot NK$（三角形的面积公式）", "$=\\dfrac{1}{2}\\cdot AC\\cdot AC$（$AM=AC$，$NK=AC$）", "$=\\dfrac{1}{2}\\times8=4$"], why: "底和高都等于 $AC$，乘积就是 $AC^2$，不用求出 $AC$ 的长。" }],
  crux: 2, end: [3, "$=\\dfrac{1}{2}\\times8=4$"],
  options: [
    { key: "A", correct: false, reason: "$\\triangle ANM$ 的面积是正方形 $ACHM$ 面积的一半。面积若是 $3$，正方形 $ACHM$ 的面积就要是 $6$，但第 1 步求出的是 $8$。" },
    { key: "B", correct: true, reason: "正好是正方形 $ACHM$ 面积 $8$ 的一半。" },
    { key: "C", correct: false, reason: "$5$ 是 $AB$ 的长（$5^2=25$），不是 $\\triangle ANM$ 的面积。" },
    { key: "D", correct: false, reason: "$\\triangle ANM$ 的面积若是 $7$，正方形 $ACHM$ 的面积就要是 $14$，但第 1 步求出的是 $8$。" }],
  check: "把点 $N$ 移到点 $C$（点 $C$ 也在直线 $BC$ 上），$\\triangle ACM$ 是正方形 $ACHM$ 沿对角线分出的一半，面积是 $8\\div2=4$。",
  figures: [{ svg: F.q9, caption: "只画出与求面积有关的部分：$NK$ 是 $\\triangle ANM$ 的高，$NK=AC$。", legend: [{ color: "#e11d48", style: "fill", label: "要求面积的 △ANM" }, { color: "#e11d48", style: "dash", label: "MA 的延长线 AK" }, { color: "#2563eb", style: "dash", label: "高 NK，和蓝色实线 AC 一样长" }] }],
  pitfalls: ["把三个面积直接相加，得 $AC^2=25+17=42$。$AB$ 是斜边，求直角边的平方要用减法。"],
  summary: "三角形的一个顶点在一条直线上移动时，找与这条直线平行的边作底，高就不变，面积也不变。"
},
"10": {
  answer: "D",
  knowledge: [
    { name: "看懂距离与时间的图象", content: "$y$ 表示两点之间的距离。$y=0$ 表示两点相遇；不在 $x$ 轴上的折点，表示有一个点改变了运动方向或速度。" },
    { name: "相遇与追及", content: "相向或相背运动，距离每分钟变化“速度和”；同向运动，距离每分钟变化“速度差”。" }],
  keys: [
    { q: "点 P，Q 同时分别从点 C，B 出发相向匀速运动", m: "$x=0$ 时，$P$ 在 $C$ 处，$Q$ 在 $B$ 处，两点的距离就是 $BC$ 的长。", at: [[1, "$BC=90$"]] },
    { q: "点 P 到达点 B 后立即掉头", m: "$P$ 掉头前两点反方向走，掉头后两点同方向走，图象在这时出现折点。", at: [[1, "$P$ 到达点 $B$"], [2, "掉头"]] },
    { q: "P，Q 两点同时到达 A 点", m: "到达 $A$ 点时，两点的距离又变成 $0$。", at: [[2, "同时到达 $A$ 点"]] },
    { q: "(3，0) 和 x = 5 处的折点", src: "题图", m: "$x=3$ 时两点相遇，$x=5$ 时 $P$ 到达 $B$ 点。", at: [[1, "$x=3$ 时 $y=0$"], [1, "$90\\div5=18$"]] },
    { q: "相距 15cm", m: "图象上 $y=15$ 的点可能不止一个，三段图象都要找。", at: [[3, "$90-30x=15$"], [3, "$30x-90=15$"], [3, "$60-6(x-5)=15$"]] }],
  idea: "先从图象读出 $BC$，求出两个点的速度；再算 $P$ 掉头后多久追上 $Q$；最后在三段图象上分别找 $y=15$。",
  steps: [
    { title: "求 BC 和两个点的速度", work: [
      "$x=0$ 时 $y=90$，此时 $P$ 在 $C$ 处，$Q$ 在 $B$ 处，所以 $BC=90$ cm，①正确。",
      "$x=5$ 时图象出现折点，表示 $P$ 到达点 $B$，$P$ 用 $5$ min 走完了 $BC$。",
      "$P$ 的速度：$90\\div5=18$（cm/min），②正确。",
      "$x=3$ 时 $y=0$，表示两点相遇，两点 $3$ min 一共走了 $90$ cm。",
      "两点的速度和：$90\\div3=30$（cm/min）",
      "$Q$ 的速度：$30-18=12$（cm/min）"], why: "图象上的起点、与 $x$ 轴的交点、折点各对应一件事，先把这三件事说清楚。" },
    { title: "求两点同时到达 A 点的时间", work: [
      "$x=5$ 时，$P$ 在 $B$ 处，$Q$ 离 $B$ 有 $12\\times5=60$（cm），所以两点相距 $60$ cm。",
      "$P$ 掉头后，两点都向 $A$ 运动，距离每分钟缩短 $18-12=6$（cm）。",
      "$P$ 追上 $Q$ 还要 $60\\div6=10$（min）",
      "$5+10=15$，所以 $x=15$ 时两点同时到达 $A$ 点，③正确。"], why: "$P$ 比 $Q$ 快，掉头后是 $P$ 追 $Q$。题目说两点同时到达 $A$ 点，所以追上的地方就是 $A$ 点。" },
    { title: "找出相距 15 cm 的所有时间", work: [
      "相遇前（$0\\le x\\le3$）：两点从相距 $90$ cm 开始，每分钟靠近 $30$ cm。", "$90-30x=15$，$30x=75$，$x=2.5$",
      "相遇后、$P$ 掉头前（$3<x\\le5$）：两点一共走了 $30x$ cm，减去相遇前走的 $90$ cm，就是两点的距离。", "$30x-90=15$，$30x=105$，$x=3.5$",
      "$P$ 掉头后（$5<x\\le15$）：两点从相距 $60$ cm 开始，每分钟靠近 $6$ cm，已经追了 $(x-5)$ min。", "$60-6(x-5)=15$，$6(x-5)=45$，$x-5=7.5$，$x=12.5$",
      "三个时间都在各自的范围内，④正确。",
      "①②③④都正确，一共 $4$ 个。"], why: "图中红色虚线 $y=15$ 与图象有三个交点，所以要分三段列方程。" }],
  crux: 1, end: [3, "一共 $4$ 个"],
  options: [
    { key: "A", correct: false, reason: "只认出了 ①，没有用图象上 $x=3$ 和 $x=5$ 两处的信息。" },
    { key: "B", correct: false, reason: "求出了速度，但没有继续算 $P$ 掉头后追上 $Q$ 的时间，漏了 ③ 和 ④。" },
    { key: "C", correct: false, reason: "多半是漏了 $P$ 掉头后相距 $15$ cm 的情况，把 ④ 判断错了。" },
    { key: "D", correct: true, reason: "①②③④ 四个结论都成立。" }],
  check: "用路程验证 ③：$15$ min 内 $Q$ 走了 $12\\times15=180$（cm），即 $AB=180$ cm；$P$ 走了 $18\\times15=270$（cm），等于 $BC+AB=90+180=270$（cm），两点确实同时到达 $A$ 点。",
  figures: [
    { svg: F.q10a, caption: "横线 y = 15 与图象有三个交点，横坐标是 2.5，3.5，12.5。", legend: [{ color: "#e11d48", style: "dash", label: "表示两点相距 15 cm 的横线" }] },
    { svg: F.q10b, caption: "四个时刻两点的位置：出发、相遇、P 到达 B、同时到达 A。", legend: [{ color: "#e11d48", style: "mark", label: "点 P" }, { color: "#2563eb", style: "mark", label: "点 Q" }] }],
  pitfalls: ["以为 $x=5$ 的折点是 $Q$ 到达 $C$ 点。$Q$ 到达 $C$ 后方向和速度都不变，图象不会出现折点。", "$P$ 掉头后仍用速度和 $30$ 计算。两点同向运动，要用速度差 $6$。"],
  summary: "先说清图象上每个特殊点对应什么事，再分段用速度和或速度差列式。"
},
"11": {
  answer: "$8a^3$",
  knowledge: [
    { name: "正方体的体积", content: "正方体的体积等于棱长的立方。" },
    { name: "积的乘方", content: "$(ab)^n=a^nb^n$，括号里每个因数都要乘方。" }],
  keys: [{ q: "棱长为 2a", m: "$2a$ 是一个整体，立方时要加括号。", at: [[1, "$(2a)^3$"]] }],
  idea: "体积是棱长的立方，再用积的乘方化简。",
  steps: [{ title: "求体积", work: ["体积是 $(2a)^3$", "$(2a)^3=2^3\\cdot a^3=8a^3$（积的乘方）"], why: "$2a$ 中有 $2$ 和 $a$ 两个因数，都要立方。" }],
  end: [1, "$(2a)^3=2^3\\cdot a^3=8a^3$"],
  pitfalls: ["写成 $2a^3$，漏了把 $2$ 立方；或者把 $2^3$ 算成 $6$。"],
  summary: "整体乘方先加括号，再把每个因数分别乘方。"
},
"12": {
  answer: "黄色",
  knowledge: [
    { name: "用频率估计概率", content: "试验次数很多时，频率会稳定在一个常数附近，可以用这个常数估计事件发生的概率。" },
    { name: "概率的计算", content: "每个球被取到的可能性相同时，取到某种颜色的概率等于这种颜色的球数除以总球数。" }],
  keys: [
    { q: "1 个黑球，2 个黄球，3 个白球和 4 个红球", m: "先求总球数，再求取到每种颜色的概率。", at: [[2, "$1+2+3+4=10$"]] },
    { q: "频率如图所示", m: "看试验次数多的时候，折线稳定在哪个数附近。", at: [[1, "稳定在 $0.20$ 附近"]] },
    { goal: true, q: "该种球的颜色最有可能是", m: "找概率与稳定后的频率最接近的颜色。" }],
  idea: "从图上读出频率稳定在多少，再看取到哪种颜色的概率等于这个数。",
  steps: [
    { title: "读图", work: ["横轴的单位是“百次”，$5$ 表示 $500$ 次。试验次数增加到 $500$ 次以后，折线稳定在 $0.20$ 附近，所以取到这种颜色的概率约是 $0.2$。"], why: "试验次数少时频率忽高忽低，次数多时才可靠，所以看折线的右边。" },
    { title: "算出每种颜色的概率", work: ["总球数：$1+2+3+4=10$", "黑色：$1\\div10=0.1$", "黄色：$2\\div10=0.2$", "白色：$3\\div10=0.3$", "红色：$4\\div10=0.4$", "黄色的概率是 $0.2$，与图上的频率相符，所以最有可能是黄色。"], why: "把四种颜色的概率都算出来，才能与 $0.2$ 比较。" }],
  crux: 1, end: [2, "最有可能是黄色"],
  pitfalls: ["看折线的第一个点或最高点来判断。要看次数很多时折线稳定在哪里。"],
  summary: "先读稳定后的频率，再与每种情况的概率比较。"
},
"13": {
  answer: "$2$",
  knowledge: [{ name: "角平分线的性质", content: "角平分线上的点到这个角的两边的距离相等。题目给出角平分线，又有一条垂线段时，就向另一边作垂线。" }],
  keys: [
    { q: "∠A = 90°", m: "$DA\\perp BA$，所以 $AD$ 就是点 $D$ 到 $BA$ 的距离。", at: [[1, "$\\because\\angle A=90^\\circ$"]] },
    { q: "BD 平分 ∠ABC", m: "点 $D$ 到 $BA$ 和 $BC$ 的距离相等。", at: [[1, "$BD$ 平分 $\\angle ABC$"]] },
    { q: "BC = 4，AD = 1", m: "$BC$ 作底，$AD$ 的长可以换成高 $DE$ 的长。", at: [[1, "$\\therefore DE=AD=1$"], [2, "$=\\dfrac{1}{2}\\times4\\times1=2$"]] },
    { goal: true, q: "S△BCD", m: "以 $BC$ 为底，需要点 $D$ 到 $BC$ 的距离。" }],
  idea: "以 $BC$ 为底求面积，先作出高 $DE$，再用角平分线的性质求 $DE$。",
  steps: [
    { title: "作高并求高", work: ["过点 $D$ 作 $DE\\perp BC$，垂足为 $E$（图中红色虚线）。", "$\\because\\angle A=90^\\circ$，$\\therefore DA\\perp BA$（垂直的定义）", "$\\because$ $BD$ 平分 $\\angle ABC$，$DA\\perp BA$，$DE\\perp BC$", "$\\therefore DE=AD=1$（角平分线上的点到角的两边的距离相等）"], why: "看到角平分线，又已经有 $DA\\perp BA$，就想到向另一边 $BC$ 作垂线。" },
    { title: "求面积", work: ["$S_{\\triangle BCD}=\\dfrac{1}{2}\\cdot BC\\cdot DE$（三角形的面积公式）", "$=\\dfrac{1}{2}\\times4\\times1=2$"], why: "底 $BC$ 和高 $DE$ 都已经知道。" }],
  crux: 1, end: [2, "$=\\dfrac{1}{2}\\times4\\times1=2$"],
  figures: [{ svg: F.q13, caption: "$DE$ 是 $\\triangle BCD$ 中 $BC$ 边上的高，$DE=AD$。", legend: [{ color: "#e11d48", style: "dash", label: "新作的高 DE，与 AD 一样长" }, { color: "#e11d48", style: "fill", label: "要求面积的 △BCD" }, { color: "#2563eb", style: "mark", label: "BD 平分 ∠ABC 得到的两个等角" }] }],
  pitfalls: ["直接把 $AD$ 当成 $\\triangle BCD$ 中 $BC$ 边上的高。$AD$ 与 $BC$ 不垂直，要先说明 $DE=AD$。"],
  summary: "有角平分线和一条垂线段，就向角的另一边作垂线，两条垂线段相等。"
},
"14": {
  answer: "$8$",
  knowledge: [{ name: "从表格找变化规律", content: "时间每增加相同的量，另一个量也减少相同的量，就可以写成：剩余量 $=$ 原有量 $-$ 每小时减少的量 $\\times$ 时间。" }],
  keys: [
    { q: "50，44，38，32，26", src: "题中表格", m: "开始有 $50$ L 油，每过 $1$ 小时，相邻两个数的差就是耗油量。", at: [[1, "$50-44=6$"], [2, "$Q=50-6t$"]] },
    { q: "剩余油量为 2L 时", m: "把 $Q=2$ 代入关系式，求 $t$。", at: [[2, "$50-6t=2$"]] },
    { goal: true, q: "汽车将会自动提示加油", m: "求剩余油量变成 $2$ L 时的行驶时间 $t$。" }],
  idea: "先从表格求出每小时耗油多少，写出剩余油量 $Q$ 与行驶时间 $t$ 的关系式，再代入 $Q=2$。",
  steps: [
    { title: "求每小时的耗油量", work: ["$50-44=6$，$44-38=6$，$38-32=6$，$32-26=6$", "所以汽车每小时耗油 $6$ L。"], why: "表中时间每次都增加 $1$ 小时，看油量每次减少多少，就能找到规律。" },
    { title: "列式求时间", work: ["$Q=50-6t$（$50$ 是开始时的油量，$6t$ 是 $t$ 小时用掉的油量）", "剩余油量为 $2$ L 时：$50-6t=2$", "$6t=50-2$（移项）", "$6t=48$（合并）", "$t=8$（两边同除以 $6$）"], why: "表格只列到 $4$ 小时，后面的时间要用关系式求。" }],
  crux: 2, end: [2, "$t=8$"],
  check: "$8$ 小时耗油 $6\\times8=48$（L），剩下 $50-48=2$（L），与题意相符。",
  pitfalls: ["用 $50\\div6$ 求时间。汽车是在剩 $2$ L 时提示，不是用完才提示，要先减去 $2$ L。"],
  summary: "表格题先算相邻两数的差，再写关系式，最后代入求值。"
},
"15": {
  answer: "$5$",
  knowledge: [
    { name: "全等三角形的判定（SAS）", content: "两边和它们的夹角分别相等的两个三角形全等。用全等可以把一条线段换到别的位置。" },
    { name: "两点之间线段最短", content: "连接两点的所有线中，线段最短。求两条线段的和的最小值时，把两条线段接成首尾相连的折线，再用它。" },
    { name: "等边三角形的判定", content: "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。" }],
  keys: [
    { q: "AB = AC = 5，∠ABC = 40°", m: "两个底角都是 $40^\\circ$，$AB$ 的长 $5$ 可以搬到别处。", at: [[1, "$\\because AB=AC=5$，$\\angle ABC=40^\\circ$"], [2, "$CG=5$"]] },
    { q: "CD 平分 ∠ACB", m: "$\\angle ACD$ 和 $\\angle DCB$ 都是 $20^\\circ$。", at: [[1, "$\\therefore\\angle ACD=\\angle DCB=20^\\circ$"]] },
    { q: "BE = CF", m: "给出一组相等的边，再配一条等于 $AB$ 的边和一个 $40^\\circ$ 的夹角，就能造全等三角形。", at: [[2, "$BE=CF$"]] },
    { goal: true, q: "AE + AF 的最小值", m: "$AE$ 和 $AF$ 都从 $A$ 出发，要把 $AE$ 换成从 $F$ 出发的线段，接成折线。" }],
  idea: "$AE$ 和 $AF$ 不能首尾相连，所以在 $CF$ 旁边造一个与 $\\triangle ABE$ 全等的三角形，把 $AE$ 换成 $GF$，再用“两点之间线段最短”。",
  steps: [
    { title: "求出角的度数", work: ["$\\because AB=AC=5$，$\\angle ABC=40^\\circ$", "$\\therefore\\angle ACB=\\angle ABC=40^\\circ$（等边对等角）", "$\\because$ $CD$ 平分 $\\angle ACB$", "$\\therefore\\angle ACD=\\angle DCB=20^\\circ$（角平分线的定义）"], why: "后面造全等三角形要用到这些角。" },
    { title: "造全等三角形，把 AE 换成 GF", work: [
      "以点 $C$ 为顶点、$CD$ 为一边作 $40^\\circ$ 的角，角的另一边在 $BC$ 的下方。", "在角的另一边上取点 $G$，使 $CG=5$（图中红色虚线）；连接 $FG$（图中蓝色虚线）和 $AG$（图中绿色虚线）。",
      "在 $\\triangle ABE$ 和 $\\triangle GCF$ 中：",
      "$AB=GC=5$",
      "$\\angle ABE=\\angle GCF=40^\\circ$",
      "$BE=CF$（已知）",
      "$\\therefore\\triangle ABE\\cong\\triangle GCF$（SAS）",
      "$\\therefore AE=GF$（全等三角形的对应边相等）"], why: "已知 $BE=CF$，$\\angle ABE=40^\\circ$，$AB=5$。在 $CF$ 旁边补上 $40^\\circ$ 的角和长为 $5$ 的边，就与 $\\triangle ABE$ 全等。" },
    { title: "找出和的最小值是哪条线段", work: ["$AE+AF=GF+AF$", "$GF+AF\\ge AG$（两点之间线段最短）", "点 $A$ 和点 $G$ 在 $CD$ 的两侧，线段 $AG$ 与 $CD$ 相交。点 $F$ 在交点处时，$GF+AF=AG$，此时 $AE+AF$ 最小，最小值是 $AG$ 的长。"], why: "$A$，$G$ 是两个固定的点，$F$ 在中间移动，折线 $AFG$ 拉直时最短。" },
    { title: "求 AG 的长", work: ["$\\angle DCG=\\angle FCG=40^\\circ$（点 $F$ 在 $CD$ 上）", "$\\angle ACG=\\angle ACD+\\angle DCG=20^\\circ+40^\\circ=60^\\circ$", "$\\because CA=CG=5$，$\\angle ACG=60^\\circ$", "$\\therefore\\triangle ACG$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）", "$\\therefore AG=AC=5$（等边三角形的三边相等）", "$\\therefore AE+AF$ 的最小值是 $5$。"], why: "$CA$ 和 $CG$ 都是 $5$，只要知道 $\\angle ACG$ 的度数，就能知道 $\\triangle ACG$ 的形状。" }],
  crux: 2, end: [4, "$\\therefore AG=AC=5$"],
  figures: [{ svg: F.q15, caption: "两个淡蓝色三角形全等，$AE$ 换成 $GF$；$A$，$F$，$G$ 三点共线时和最小。", legend: [{ color: "#e11d48", style: "dash", label: "新作的线段 CG，长为 5" }, { color: "#2563eb", style: "dash", label: "连接的 FG，与 AE 一样长" }, { color: "#16a34a", style: "dash", label: "连接的 AG，长度就是最小值" }, { color: "#e11d48", style: "mark", label: "两个 40° 的角" }] }],
  pitfalls: ["把点 $G$ 取在 $CD$ 的上方，也就是和点 $A$ 同一侧。这时 $AG$ 与 $CD$ 不相交，点 $F$ 到不了线段 $AG$ 上，求出的不是最小值。"],
  summary: "两条线段从同一点出发、另一端各有一个动点且给出一组等边时，用全等把一条线段搬走，接成折线后拉直。"
},
"16": {
  answer: "(1) $2$；(2) $-2x^8$",
  knowledge: [
    { name: "零指数幂与负整数指数幂", content: "$a^0=1$（$a\\ne0$）；$a^{-p}=\\dfrac{1}{a^p}$（$a\\ne0$，$p$ 是正整数），也就是先取倒数，再乘方。" },
    { name: "幂的运算法则", content: "同底数幂相乘，指数相加；同底数幂相除，指数相减；积的乘方，每个因数分别乘方。" }],
  keys: [
    { q: "(3.14 - π)⁰", m: "$3.14-\\pi$ 不等于 $0$，它的 $0$ 次幂是 $1$。", at: [[1, "$(3.14-\\pi)^0=1$"]] },
    { q: "- (-1)²⁰²⁶", m: "$2026$ 是偶数，$-1$ 的偶数次幂是 $1$；幂前面还有一个减号，不能丢。", at: [[1, "$(-1)^{2026}=1$"], [2, "$=1-1+2$"]] },
    { q: "(1/2)⁻¹", m: "指数是 $-1$，就是取倒数。", at: [[1, "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$"]] },
    { q: "(2x⁴)²", m: "系数 $2$ 也要平方，得 $4x^8$。", at: [[3, "$(2x^4)^2=2^2\\cdot(x^4)^2=4x^8$"]] }],
  idea: "两小题都先把每一项单独算出来，再合在一起。",
  steps: [
    { title: "第 (1) 问：先算三个幂", work: ["$(3.14-\\pi)^0=1$（不等于 $0$ 的数的 $0$ 次幂是 $1$）", "$(-1)^{2026}=1$（$-1$ 的偶数次幂是 $1$）", "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$（$\\dfrac{1}{2}$ 的倒数是 $2$）"], why: "式子里有三种不同的幂，分开算不容易错。" },
    { title: "第 (1) 问：代入计算", work: ["原式 $=1-1+2$", "$=2$"], why: "把三个结果按原来的加减号写回去。" },
    { title: "第 (2) 问：先算每一项", work: ["$x^5\\cdot x^3=x^{5+3}=x^8$（同底数幂相乘，指数相加）", "$(2x^4)^2=2^2\\cdot(x^4)^2=4x^8$（积的乘方）", "$x^{10}\\div x^2=x^{10-2}=x^8$（同底数幂相除，指数相减）"], why: "先算乘方、乘除，最后算加减。" },
    { title: "第 (2) 问：合并同类项", work: ["原式 $=x^8-4x^8+x^8$", "$=(1-4+1)x^8$", "$=-2x^8$"], why: "三项都是 $x^8$，是同类项，把系数相加减。" }],
  crux: 1, end: [4, "$=-2x^8$"],
  check: "第 (2) 问取 $x=1$：原式 $=1-2^2+1=-2$，$-2x^8$ 的值也是 $-2$，相等。",
  pitfalls: ["把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 算成 $-\\dfrac{1}{2}$。负指数表示取倒数，不是变成负数。", "把 $(2x^4)^2$ 算成 $2x^8$，漏了系数 $2$ 的平方。"],
  summary: "幂的混合运算：先逐项定法则、定符号，再合并。"
},
"17": {
  answer: "化简得 $x^2+2xy$，当 $x=3$，$y=-1$ 时，值为 $3$",
  knowledge: [
    { name: "完全平方公式", content: "$(a+b)^2=a^2+2ab+b^2$。" },
    { name: "多项式除以单项式", content: "用多项式的每一项分别除以这个单项式，再把所得的商相加。" }],
  keys: [
    { q: "先化简，再求值", m: "先化到最简，再代数，计算量小，也不容易错。", at: [[3, "$x^2+2xy$"]] },
    { q: "(x + 2y)²", m: "用完全平方公式展开，中间项是 $2\\cdot x\\cdot2y=4xy$。", at: [[1, "$(x+2y)^2=x^2+4xy+4y^2$"]] },
    { q: "- (4x²y + 8xy²) ÷ 2x", m: "括号里两项都要除以 $2x$，除完后前面的减号管住整个商。", at: [[1, "$(4x^2y+8xy^2)\\div2x=2xy+4y^2$"], [2, "$=x^2+4xy+4y^2-(2xy+4y^2)$"]] },
    { q: "x = 3，y = -1", m: "化简后再代入，$y$ 是负数，代入时加括号。", at: [[3, "$=3^2+2\\times3\\times(-1)$"]] }],
  idea: "先展开平方、算出除法，再去括号合并，最后代入。",
  steps: [
    { title: "分别算平方和除法", work: ["$(x+2y)^2=x^2+4xy+4y^2$（完全平方公式）", "$(4x^2y+8xy^2)\\div2x=2xy+4y^2$（$4x^2y\\div2x=2xy$，$8xy^2\\div2x=4y^2$）"], why: "减号两边是两个独立的部分，先各自算好。" },
    { title: "相减并化简", work: ["原式", "$=x^2+4xy+4y^2-(2xy+4y^2)$", "$=x^2+4xy+4y^2-2xy-4y^2$（去括号，括号里每一项都变号）", "$=x^2+2xy$（合并同类项）"], why: "减去的是整个商，先加括号，再去括号，符号就不会错。" },
    { title: "代入求值", work: ["当 $x=3$，$y=-1$ 时，$x^2+2xy$", "$=3^2+2\\times3\\times(-1)$", "$=9-6$", "$=3$"], why: "式子已经最简，可以代数了。" }],
  crux: 2, end: [3, "$=3$"],
  check: "把 $x=3$，$y=-1$ 直接代入原式：$(3-2)^2-(-36+24)\\div6=1+2=3$，结果相同。",
  pitfalls: ["去括号时只给 $2xy$ 变号，$4y^2$ 忘了变号，结果会多出 $8y^2$。"],
  summary: "化简求值：先展开、再去括号、再合并，最后代入，负数代入要加括号。"
},
"18": {
  answer: "$AB=AD$（由 $\\triangle ABC\\cong\\triangle ADE$ 得到）",
  knowledge: [{ name: "全等三角形的判定（ASA）", content: "两角和它们的夹边分别相等的两个三角形全等。全等三角形的对应边相等，证明两条线段相等时常用。" }],
  keys: [
    { q: "AE = AC", m: "$AC$ 是 $\\triangle ABC$ 的边，$AE$ 是 $\\triangle ADE$ 的边，这是一组相等的边。", at: [[2, "$AC=AE$"]] },
    { q: "∠C = ∠E", m: "$\\angle C$ 和 $\\angle E$ 分别在 $\\triangle ABC$ 和 $\\triangle ADE$ 中，这是一组相等的角。", at: [[2, "$\\angle C=\\angle E$"]] },
    { q: "∠BAE = ∠DAC", m: "这两个角不是 $\\triangle ABC$ 和 $\\triangle ADE$ 的内角，都加上 $\\angle EAC$，才变成内角 $\\angle BAC$ 和 $\\angle DAE$。", at: [[1, "$\\because\\angle BAE=\\angle DAC$"]] },
    { goal: true, q: "求证：AB = AD", m: "$AB$ 在 $\\triangle ABC$ 中，$AD$ 在 $\\triangle ADE$ 中，证明这两个三角形全等。" }],
  idea: "$AB$ 和 $AD$ 分别是 $\\triangle ABC$ 和 $\\triangle ADE$ 的边，所以证这两个三角形全等。已有一边一角，再找一组角。",
  steps: [
    { title: "找第二组相等的角", work: ["$\\because\\angle BAE=\\angle DAC$（已知）", "$\\therefore\\angle BAE+\\angle EAC=\\angle DAC+\\angle EAC$（等式两边加同一个角）", "即 $\\angle BAC=\\angle DAE$"], why: "$\\angle BAC$ 和 $\\angle DAE$ 有一块公共的角 $\\angle EAC$，两边加上这块公共角就行。" },
    { title: "证明全等，得到结论", work: ["在 $\\triangle ABC$ 和 $\\triangle ADE$ 中：", "$\\angle BAC=\\angle DAE$（第 1 步已证）", "$AC=AE$（已知）", "$\\angle C=\\angle E$（已知）", "$\\therefore\\triangle ABC\\cong\\triangle ADE$（ASA）", "$\\therefore AB=AD$（全等三角形的对应边相等）"], why: "$AC$ 夹在 $\\angle BAC$ 和 $\\angle C$ 之间，$AE$ 夹在 $\\angle DAE$ 和 $\\angle E$ 之间，正好是两角夹一边。" }],
  crux: 1, end: [2, "$\\therefore AB=AD$"],
  pitfalls: ["直接把 $\\angle BAE=\\angle DAC$ 当作全等的条件。这两个角不是 $\\triangle ABC$ 和 $\\triangle ADE$ 的内角，要先加上公共角 $\\angle EAC$。"],
  summary: "两个角有公共部分时，等角加上（或减去）公共角，仍然相等。"
},
"19": {
  answer: "(1) $4$；(2) 见图解，红色的 $\\triangle A_1B_1C_1$ 就是所求；(3) 连接 $A_1B$，与直线 $l$ 的交点就是点 $P$",
  knowledge: [
    { name: "轴对称的性质", content: "对称轴垂直平分连接两个对应点的线段；对称轴上的点到两个对应点的距离相等。" },
    { name: "两点之间线段最短", content: "同侧两点到直线上一点的距离之和要最小时，先把其中一点对称到直线另一侧，再连线段。" }],
  keys: [
    { q: "每一个小正方形的边长为 1", m: "数格子就能知道线段的长度。", at: [[1, "$2\\times5=10$"]] },
    { q: "关于直线 l 对称", m: "只要画出 $A$，$B$，$C$ 三个顶点的对称点，再连起来。", at: [[2, "对称点 $A_1$"]] },
    { q: "直线 l 沿小正方形的对角线", src: "题图", m: "水平方向数几格到 $l$，对折后就变成竖直方向的几格。", at: [[2, "向右数 $6$ 格"]] },
    { q: "PA + PB 的值最小", m: "$A$，$B$ 在 $l$ 的同侧，先把 $PA$ 换成 $PA_1$。", at: [[3, "$\\therefore PA+PB=PA_1+PB$"]] }],
  idea: "第 (1) 问用长方形减去三个直角三角形；第 (2) 问逐个找对称点；第 (3) 问用第 (2) 问画好的 $A_1$ 连线。",
  steps: [
    { title: "第 (1) 问：用长方形减去三个直角三角形", work: [
      "过点 $A$，$C$ 沿格线围一个宽 $2$、高 $5$ 的长方形，点 $B$ 在长方形的右边上。",
      "长方形的面积：$2\\times5=10$",
      "长方形左上角、以 $AC$ 为斜边的直角三角形：$\\dfrac{1}{2}\\times1\\times5=2.5$",
      "长方形右上角、以 $AB$ 为斜边的直角三角形：$\\dfrac{1}{2}\\times1\\times3=1.5$",
      "长方形右下角、以 $BC$ 为斜边的直角三角形：$\\dfrac{1}{2}\\times2\\times2=2$",
      "$\\triangle ABC$ 的面积：$10-2.5-1.5-2=4$"], why: "$\\triangle ABC$ 的三边都是斜着的，底和高不好数，长方形和直角三角形的边都在格线上，好数。" },
    { title: "第 (2) 问：画对称三角形", work: [
      "从点 $A$ 向右数 $6$ 格到直线 $l$，再向下数 $6$ 格，得到对称点 $A_1$。",
      "从点 $B$ 向右数 $2$ 格到直线 $l$，再向下数 $2$ 格，得到对称点 $B_1$。",
      "从点 $C$ 向右数 $2$ 格到直线 $l$，再向下数 $2$ 格，得到对称点 $C_1$。",
      "顺次连接 $A_1$，$B_1$，$C_1$，红色的 $\\triangle A_1B_1C_1$ 就是所求。"], why: "$l$ 是小正方形的对角线，沿 $l$ 对折时，水平的格线正好落在竖直的格线上。" },
    { title: "第 (3) 问：找点 P", work: [
      "连接 $A_1B$（图中蓝色虚线），与直线 $l$ 交于点 $P$，点 $P$ 就是所求。",
      "理由：$\\because$ 点 $A$ 与 $A_1$ 关于直线 $l$ 对称，点 $P$ 在 $l$ 上",
      "$\\therefore PA=PA_1$（对称轴上的点到两个对应点的距离相等）",
      "$\\therefore PA+PB=PA_1+PB$",
      "点 $P$ 在线段 $A_1B$ 上时，$PA_1+PB=A_1B$，和最小（两点之间线段最短）。"], why: "$A$，$B$ 在 $l$ 的同一侧，线段 $AB$ 与 $l$ 没有交点，所以先把点 $A$ 换成 $l$ 另一侧的点 $A_1$，再连线。" }],
  crux: 3,
  check: "第 (3) 问也可以连接 $AB_1$，与直线 $l$ 的交点是同一个点 $P$，画完可以这样检查。",
  figures: [{ svg: F.q19, caption: "第 (2) 问的 $\\triangle A_1B_1C_1$ 和第 (3) 问的点 $P$。", legend: [{ color: "#e11d48", style: "fill", label: "所求的 △A₁B₁C₁" }, { color: "#2563eb", style: "dash", label: "连接的线段 A₁B" }, { color: "#16a34a", style: "dash", label: "PA，与 PA₁ 一样长；绿色圆点是所求的点 P" }] }],
  pitfalls: ["$l$ 是斜的，却按左右对称或上下对称来画。要沿 $l$ 对折，水平的格数变成竖直的格数。", "画完对称三角形没有标字母 $A_1$，$B_1$，$C_1$，会丢分。"],
  summary: "同侧两点求距离和最小：一点对称到另一侧，连线，与直线的交点就是所求。"
},
"20": {
  answer: "(1) $\\triangle BCD$ 是直角三角形，$\\angle BDC=90^\\circ$；(2) $AB=18$ 米",
  knowledge: [
    { name: "勾股定理的逆定理", content: "如果三角形较短两边的平方和等于最长边的平方，那么这个三角形是直角三角形，最长边所对的角是直角。" },
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。知道斜边和一条直角边，可以求另一条直角边。" }],
  keys: [
    { q: "BD = 12 米", m: "和 $CD$，$CB$ 一起组成 $\\triangle BCD$ 的三边。", at: [[1, "$BD^2+CD^2=12^2+16^2=144+256=400$"], [3, "$AB=AD-BD=30-12=18$"]] },
    { q: "CD = 16 米，CB = 20 米", m: "三边都知道了，用平方关系判断是不是直角三角形；$CB$ 最长，直角在 $CB$ 的对面。", at: [[1, "$CB^2=20^2=400$"]] },
    { q: "在 AB 的延长线上取一点 D", m: "$A$，$B$，$D$ 在同一条直线上，所以 $\\angle ADC$ 就是 $\\angle BDC$。", at: [[2, "点 $A$，$B$，$D$ 在同一条直线上"]] },
    { q: "AC = 34 米", m: "$AC$ 是 $\\triangle ACD$ 的斜边。", at: [[2, "$AD^2=AC^2-CD^2=34^2-16^2=1156-256=900$"]] },
    { goal: true, q: "点 A，B 之间的距离", m: "先求整条 $AD$，再减去 $BD$。" }],
  idea: "先用 $\\triangle BCD$ 的三边判断出直角，再在大直角三角形 $ACD$ 中求 $AD$，最后减去 $BD$。",
  steps: [
    { title: "第 (1) 问：判断 △BCD 的形状", work: ["$\\triangle BCD$ 是直角三角形。证明如下：", "$BD^2+CD^2=12^2+16^2=144+256=400$", "$CB^2=20^2=400$", "$\\therefore BD^2+CD^2=CB^2$", "$\\therefore\\triangle BCD$ 是直角三角形，$\\angle BDC=90^\\circ$（勾股定理的逆定理）"], why: "三条边都是已知数，就想到比较平方。" },
    { title: "第 (2) 问：求 AD", work: ["$\\because$ 点 $A$，$B$，$D$ 在同一条直线上", "$\\therefore\\angle ADC=\\angle BDC=90^\\circ$（第 (1) 问的结论）", "在直角三角形 $ACD$ 中，$AC$ 是斜边：", "$AD^2=AC^2-CD^2=34^2-16^2=1156-256=900$（勾股定理）", "$\\because30^2=900$，$\\therefore AD=30$"], why: "$AB$ 不在直角三角形的边上，$AD$ 在，所以先求 $AD$。" },
    { title: "第 (2) 问：求 AB", work: ["$AB=AD-BD=30-12=18$", "答：点 $A$，$B$ 之间的距离是 $18$ 米。"], why: "点 $B$ 在线段 $AD$ 上，用整条线段减去 $BD$。" }],
  crux: 2, end: [3, "$AB=AD-BD=30-12=18$"],
  pitfalls: ["求出 $AD=30$ 就当作答案。$AD$ 包含了 $BD$，要减去 $12$。", "第 (1) 问先写 $\\angle BDC=90^\\circ$ 再用勾股定理。直角是要证明的，不能当已知。"],
  summary: "先用逆定理证出直角，再用勾股定理求边，最后做线段的加减。"
},
"21": {
  answer: "(1) 随机；(2) $\\dfrac{2}{3}$；(3) 对，两个概率都是 $\\dfrac{2}{3}$",
  knowledge: [
    { name: "等可能事件的概率", content: "一次试验有 $n$ 种可能性相同的结果，事件 $A$ 包含其中 $m$ 种，那么 $P(A)=\\dfrac{m}{n}$。" },
    { name: "转盘的概率", content: "指针落在某个扇形的概率，等于这个扇形的圆心角除以 $360^\\circ$。" }],
  keys: [
    { q: "平均分成 9 等份", m: "指针指向每个数字的可能性相同，一共 $9$ 种结果。", at: [[2, "一共有 $9$ 种可能性相同的结果"]] },
    { q: "数字小于 7", m: "“小于 $7$”不包括 $7$，只有 $1$ 到 $6$。", at: [[2, "$1$，$2$，$3$，$4$，$5$，$6$，共 $6$ 种"]] },
    { q: "绿色部分的扇形圆心角是 120°", m: "整个圆是 $360^\\circ$，减去绿色部分，就是红色部分的圆心角。", at: [[3, "$360^\\circ-120^\\circ=240^\\circ$"]] },
    { goal: true, q: "她的看法对吗？为什么？", m: "算出红色的概率，再与第 (2) 问的结果比较。" }],
  idea: "图 1 用数个数的办法求概率，图 2 用圆心角求概率，再比较两个结果。",
  steps: [
    { title: "第 (1) 问：判断事件", work: ["转盘上有数字 $5$，也有别的数字，可能转到 $5$，也可能转不到 $5$，所以是随机事件。"], why: "判断事件的种类，就看结果能不能提前确定。" },
    { title: "第 (2) 问：求小于 7 的概率", work: ["转出的数字一共有 $9$ 种可能性相同的结果。", "小于 $7$ 的有 $1$，$2$，$3$，$4$，$5$，$6$，共 $6$ 种。", "$P(\\text{小于 }7)=\\dfrac{6}{9}=\\dfrac{2}{3}$"], why: "转盘被平均分，所以数一数符合要求的份数就行。" },
    { title: "第 (3) 问：求红色的概率并比较", work: ["红色部分的圆心角：$360^\\circ-120^\\circ=240^\\circ$", "$P(\\text{红色})=\\dfrac{240}{360}=\\dfrac{2}{3}$（红色扇形的圆心角除以 $360^\\circ$）", "两个概率都是 $\\dfrac{2}{3}$，所以小颖的看法对。"], why: "图 2 的两个扇形不一样大，不能数份数，要比较圆心角。" }],
  crux: 3, end: [3, "$P(\\text{红色})=\\dfrac{240}{360}=\\dfrac{2}{3}$"],
  pitfalls: ["图 2 只有红、绿两种颜色，就以为红色的概率是 $\\dfrac{1}{2}$。两个扇形大小不同，可能性不相同。"],
  summary: "平均分的转盘数份数，不平均分的转盘看圆心角。"
},
"22": {
  answer: "(1) $12.5$；(2) $h=1.5n+6.5$；(3) 一次最多运送 $52$ 个汤碗",
  knowledge: [{ name: "用关系式表示变化规律", content: "第一个量固定，以后每增加一个就增加相同的量时，总量 $=$ 第一个的量 $+$ 每次增加的量 $\\times$（个数 $-1$）。" }],
  keys: [
    { q: "单个汤碗平放高度为 8cm", src: "题图信息 1", m: "最下面的一个碗高 $8$ cm。", at: [[1, "$8+1.5\\times3=12.5$"]] },
    { q: "每增加一个汤碗，总高度增加 1.5cm", src: "题图信息 1", m: "从第 $2$ 个碗开始，每个碗只多出 $1.5$ cm。", at: [[2, "$h=8+1.5(n-1)$"]] },
    { q: "每叠汤碗总高度为 26cm", m: "$h=26$，代入关系式，求每叠有几个碗。", at: [[3, "$1.5n+6.5=26$"]] },
    { q: "一次最多运 4 叠", src: "题图信息 2", m: "每叠的个数还要乘 $4$。", at: [[3, "$13\\times4=52$"]] }],
  idea: "总高度等于第一个碗的高度加上后面每个碗多出的高度。先写关系式，再由高度求每叠个数，最后乘 $4$ 叠。",
  steps: [
    { title: "第 (1) 问：4 个碗的高度", work: ["$4$ 个碗中，第 $1$ 个高 $8$ cm，后面增加了 $4-1=3$ 个。", "总高度：$8+1.5\\times3=12.5$（cm）"], why: "第 $1$ 个碗的高度是完整的，后面的碗套在里面，只多出 $1.5$ cm。" },
    { title: "第 (2) 问：写关系式", work: ["$n$ 个碗中，第 $1$ 个高 $8$ cm，后面增加了 $(n-1)$ 个。", "$h=8+1.5(n-1)$", "$h=8+1.5n-1.5$（去括号）", "$h=1.5n+6.5$（合并）"], why: "把第 (1) 问中的 $4$ 换成 $n$，算法不变。" },
    { title: "第 (3) 问：求最多运送的个数", work: ["把 $h=26$ 代入关系式：$1.5n+6.5=26$", "$1.5n=26-6.5$（移项）", "$1.5n=19.5$（合并）", "$n=13$（两边同除以 $1.5$）", "每叠 $13$ 个，一次最多运 $4$ 叠：$13\\times4=52$（个）", "答：一次最多运送 $52$ 个汤碗。"], why: "知道总高度，反过来求个数，就是解方程。" }],
  crux: 2, end: [3, "$13\\times4=52$"],
  check: "$13$ 个碗叠放的高度是 $8+1.5\\times12=26$（cm），与题目相符。",
  pitfalls: ["写成 $h=8+1.5n$，多加了一个 $1.5$。第 $1$ 个碗的高度已经算在 $8$ 里，增加的是 $(n-1)$ 个。", "求出 $n=13$ 就停下。题目问一辆推车运多少个，还要乘 $4$ 叠。"],
  summary: "叠放问题：第一个算完整的高度，其余每个只算增加的高度。"
},
"23": {
  answer: "(1) $(a+b)^2-(a-b)^2=4ab$；(2) $8$；(3) $14$",
  knowledge: [
    { name: "两个完全平方公式的关系", content: "$(a+b)^2-(a-b)^2=4ab$，也可以写成 $(a-b)^2=(a+b)^2-4ab$。和、差、积三个量，知道两个就能求第三个。" },
    { name: "等腰直角三角形", content: "两条直角边相等，夹角是 $90^\\circ$。" }],
  keys: [
    { q: "观察图 1，图 2", m: "两个图都用同样的四个长 $a$、宽 $b$ 的长方形，用两种办法表示它们的面积。", at: [[1, "$4ab$"]] },
    { q: "x + y = 4，xy = 2", m: "和与积都知道，用第 (1) 问的关系求差的平方。", at: [[2, "$=4^2-4\\times2$"]] },
    { q: "等腰 Rt△ACD 和等腰 Rt△BCE", m: "$CD=AC$，$CE=BC$，还有 $\\angle ACD=90^\\circ$。", at: [[3, "$CD=AC=a$，$CE=BC=b$"]] },
    { q: "AB = 11，DE = 3", m: "$AB$ 是 $AC$ 与 $BC$ 的和，$DE$ 是 $CD$ 与 $CE$ 的差。", at: [[3, "$\\therefore a+b=11$"], [3, "$\\therefore a-b=3$"]] },
    { goal: true, q: "求 △ACE 的面积", m: "面积是 $\\dfrac{1}{2}\\cdot AC\\cdot CE=\\dfrac{1}{2}ab$，只要求出 $ab$。" }],
  idea: "第 (1) 问用面积得到和、差、积的关系；后两问都用这个关系：第 (2) 问求差的平方，第 (3) 问求积。",
  steps: [
    { title: "第 (1) 问：用面积找关系", work: ["图 1 是四个长 $a$、宽 $b$ 的长方形，总面积是 $4ab$。", "图 2 的大正方形边长是 $a+b$，面积是 $(a+b)^2$。", "图 2 中间阴影正方形的边长是大正方形的边长减去两个宽 $b$：$a+b-2b=a-b$，面积是 $(a-b)^2$。", "大正方形减去阴影正方形，剩下的就是四个长方形：", "$(a+b)^2-(a-b)^2=4ab$"], why: "图 1 的四个长方形正好围成图 2 的四周，所以面积相等。" },
    { title: "第 (2) 问：代入求值", work: ["$(x-y)^2=(x+y)^2-4xy$（把第 (1) 问的式子移项）", "$=4^2-4\\times2$", "$=16-8=8$"], why: "已知和与积，要求差的平方，正好是第 (1) 问里的三个量。" },
    { title: "第 (3) 问：把线段写成 a 和 b", work: ["设 $AC=a$，$BC=b$。", "图 3 中，两个等腰直角三角形的直角顶点都是点 $C$，所以 $CD=AC=a$，$CE=BC=b$（等腰直角三角形的两条直角边相等）", "$\\because AB=AC+BC=11$，$\\therefore a+b=11$", "$\\because DE=CD-CE=3$，$\\therefore a-b=3$"], why: "$AB$ 和 $DE$ 正好是同样两个数的和与差，这样就能用第 (1) 问的结论。" },
    { title: "第 (3) 问：求面积", work: ["$4ab=(a+b)^2-(a-b)^2=11^2-3^2=121-9=112$", "$\\therefore ab=28$（两边同除以 $4$）", "$\\because\\angle ACE=90^\\circ$（点 $E$ 在 $CD$ 上，$\\angle ACD=90^\\circ$）", "$\\therefore S_{\\triangle ACE}=\\dfrac{1}{2}\\cdot AC\\cdot CE=\\dfrac{1}{2}ab=\\dfrac{1}{2}\\times28=14$"], why: "面积里只有 $ab$，不用分别求 $a$ 和 $b$。" }],
  crux: 3, end: [4, "$\\therefore S_{\\triangle ACE}=\\dfrac{1}{2}\\cdot AC\\cdot CE=\\dfrac{1}{2}ab=\\dfrac{1}{2}\\times28=14$"],
  check: "第 (3) 问也可以直接求边：由 $a+b=11$，$a-b=3$，得 $a=7$，$b=4$，面积是 $\\dfrac{1}{2}\\times7\\times4=14$，结果相同。",
  pitfalls: ["第 (2) 问写成 $(x-y)^2=x^2-y^2$。差的平方展开有三项，不等于平方差。", "第 (3) 问把 $ab=28$ 当成面积，忘了乘 $\\dfrac{1}{2}$。"],
  summary: "看到两个数的和、差、积，就用 $(a+b)^2-(a-b)^2=4ab$。"
},
"24": {
  answer: "(1) $10$，$2t$；(2) $t=3$ 或 $5.4$ 或 $6$；(3) $t=4$ 或 $12$",
  knowledge: [
    { name: "勾股定理", content: "直角三角形两条直角边的平方和等于斜边的平方。" },
    { name: "等腰三角形三线合一", content: "等腰三角形底边上的高也是底边上的中线，把底边分成相等的两段。" }],
  keys: [
    { q: "∠ABC = 90°，AB = 6cm，BC = 8cm", m: "用勾股定理求 $AC$，还能用面积求 $AC$ 边上的高。", at: [[1, "$AC^2=AB^2+BC^2=6^2+8^2=100$"], [3, "$\\dfrac{1}{2}\\times6\\times8=\\dfrac{1}{2}\\times10\\times BH$"]] },
    { q: "从点 B 出发，沿着 △ABC 的三条边逆时针走一圈", m: "点 $P$ 走的顺序是 $B\\to C\\to A\\to B$。", at: [[2, "点 $P$ 先在 $BC$ 上，再到 $CA$ 上"], [4, "$P$ 沿 $B\\to C\\to A\\to B$ 走"]] },
    { q: "以 AB 为腰的等腰三角形", m: "$AB$ 是腰，另一条腰可能是 $BP$，也可能是 $AP$。", at: [[2, "$BP=AB=6$"], [3, "$BP=AB=6$"], [3, "$AP=AB=6$"]] },
    { q: "沿着 B - A - C - B 的路线运动，且速度为 1cm/s", m: "$Q$ 和 $P$ 从同一点出发，走的方向相反。", at: [[4, "$Q$ 沿 $B\\to A\\to C\\to B$ 走"]] },
    { q: "当其中一个点到达终点时，另一个点也停止运动", m: "$P$ 先走完一圈，由 $P$ 的时间确定 $t$ 的范围。", at: [[4, "$t\\le12$"]] },
    { goal: true, q: "把 △ABC 的周长分成相等的两部分", m: "周长是 $24$ cm，每部分是 $12$ cm。" }],
  idea: "第 (2) 问按点 $P$ 在哪条边上、哪条线段是另一条腰来分类，先求 $P$ 走过的路程，再除以速度。第 (3) 问看 $P$，$Q$ 两点路程的和。",
  steps: [
    { title: "第 (1) 问：求 AC 和路程", work: ["$AC^2=AB^2+BC^2=6^2+8^2=100$（勾股定理）", "$\\because10^2=100$，$\\therefore AC=10$ cm", "点 $P$ 的速度是 $2$ cm/s，走了 $t$ 秒，路程是 $2t$ cm。"], why: "$\\angle ABC$ 是直角，已知两条直角边，可以直接求斜边。" },
    { title: "第 (2) 问：点 P 在 BC 上", work: ["点 $P$ 先在 $BC$ 上，再到 $CA$ 上；回到 $AB$ 上时，$A$，$B$，$P$ 在一条直线上，没有三角形。", "点 $P$ 在 $BC$ 上时，$\\angle ABP=90^\\circ$，$AP$ 是斜边，比 $AB$ 长，所以只能是 $BP=AB=6$（图中 $P_1$）。", "点 $P$ 走过的路程就是 $BP$，所以 $2t=6$，$t=3$"], why: "先按 $P$ 在哪条边上分类，再看哪条线段能等于 $AB$，就不会漏。" },
    { title: "第 (2) 问：点 P 在 AC 上", work: [
      "情况一：$BP=AB=6$（图中 $P_2$）。作 $BH\\perp AC$，垂足为 $H$（图中灰色虚线）。",
      "由 $\\triangle ABC$ 的面积得 $\\dfrac{1}{2}\\times6\\times8=\\dfrac{1}{2}\\times10\\times BH$，即 $24=5BH$，所以 $BH=4.8$",
      "$AH^2=AB^2-BH^2=6^2-4.8^2=36-23.04=12.96$（勾股定理）",
      "$\\because3.6^2=12.96$，$\\therefore AH=3.6$",
      "$\\because BA=BP$，$BH\\perp AP$，$\\therefore AP=2AH=7.2$（等腰三角形三线合一）",
      "$CP=AC-AP=10-7.2=2.8$",
      "点 $P$ 的路程是 $BC+CP=8+2.8=10.8$，即 $2t=10.8$，$t=5.4$",
      "情况二：$AP=AB=6$（图中 $P_3$）。",
      "$CP=AC-AP=10-6=4$",
      "点 $P$ 的路程是 $BC+CP=8+4=12$，即 $2t=12$，$t=6$",
      "综上，$t=3$ 或 $5.4$ 或 $6$。"], why: "$BP=AB$ 时，$\\triangle ABP$ 的底边是 $AP$，作底边上的高，就能用三线合一求出 $AP$。" },
    { title: "第 (3) 问：PQ 平分周长", work: [
      "周长是 $6+8+10=24$（cm），一半是 $12$ cm。",
      "$P$ 走一圈要 $24\\div2=12$（秒），$Q$ 走一圈要 $24\\div1=24$（秒），$P$ 先到终点，所以 $t\\le12$。",
      "$P$ 沿 $B\\to C\\to A\\to B$ 走，$Q$ 沿 $B\\to A\\to C\\to B$ 走，两点方向相反，路程和是 $2t+t=3t$（cm）。",
      "两点相遇时，路程和正好是一圈：$3t=24$，$t=8$。", "相遇前（$t<8$）：从 $B$ 到 $P$ 和从 $B$ 到 $Q$ 这两段合起来是周长的一半，$3t=12$，$t=4$",
      "相遇后（$8<t\\le12$）：两点都走过的重叠部分，就是 $P$ 和 $Q$ 之间的一段，长 $(3t-24)$ cm；这一段是周长的一半，$3t-24=12$，$t=12$",
      "$\\therefore t=4$ 或 $12$"], why: "两点从同一点反向出发，把两段路程加起来，就是周长被分出的一部分，不用管 $P$，$Q$ 各在哪条边上。" }],
  crux: 3, end: [4, "$\\therefore t=4$ 或 $12$"],
  check: "第 (3) 问放回图中看：$t=4$ 时，$P$ 正好在点 $C$，$BQ=4$，$BQ+BC=4+8=12$；$t=12$ 时，$P$ 回到点 $B$，$Q$ 走了 $12$ cm，在 $AC$ 上，$AQ=12-6=6$，$BA+AQ=6+6=12$。两次都是周长的一半。",
  figures: [
    { svg: F.q24a, caption: "第 (2) 问：点 $P$ 的三个位置。", legend: [{ color: "#e11d48", style: "dash", label: "P₁ 在 BC 上，BP₁ = 6，t = 3" }, { color: "#2563eb", style: "dash", label: "P₂ 在 AC 上，BP₂ = 6，t = 5.4" }, { color: "#16a34a", style: "dash", label: "P₃ 在 AC 上，AP₃ = 6，t = 6" }, { color: "#6b7280", style: "dash", label: "AC 边上的高 BH" }] },
    { svg: F.q24b, caption: "第 (3) 问：两种情况，红色部分和蓝色部分都是 12 cm。", legend: [{ color: "#e11d48", style: "solid", label: "周长的一半，12 cm" }, { color: "#2563eb", style: "solid", label: "周长的另一半，12 cm" }, { color: "#16a34a", style: "dash", label: "直线 PQ" }] }],
  pitfalls: ["第 (2) 问只想到 $AP=AB$ 和点 $P$ 在 $BC$ 上的情况，漏掉点 $P$ 在 $AC$ 上且 $BP=AB$，少了 $t=5.4$。", "第 (3) 问只列 $3t=12$，漏掉相遇以后的 $t=12$。"],
  summary: "动点题先画出每种位置，再把路程写成含 $t$ 的式子列方程，最后检查 $t$ 的范围。"
},
"25": {
  answer: "(1) $BD=DE$；(2) 见步骤，由 $\\triangle DCE\\cong\\triangle BFD$ 得 $BD=DE$；(3) $CM+CN=AC$",
  knowledge: [
    { name: "等边三角形的性质与判定", content: "等边三角形三边相等，三个角都是 $60^\\circ$；三个角都相等的三角形是等边三角形。" },
    { name: "作平行线构造小等边三角形", content: "在等边三角形中作一边的平行线，会截出一个小等边三角形，得到一组相等的边和 $120^\\circ$ 的角。证明线段相等或线段的和时常用。" },
    { name: "全等三角形的判定（SAS、ASA）", content: "两边及夹角分别相等，或两角及夹边分别相等，两个三角形全等。" }],
  keys: [
    { q: "△ABC 是等边三角形", m: "三边相等，三个角都是 $60^\\circ$，三角形外面的邻补角是 $120^\\circ$。", at: [[2, "$\\because\\triangle ABC$ 是等边三角形"], [4, "$\\because\\triangle ABC$ 是等边三角形"]] },
    { q: "AD = CE", m: "把 $AD$ 换成 $DF$，就得到两个三角形的一组等边 $DF=CE$。", at: [[1, "$\\because AD=CE$"], [3, "$\\because CE=AD$"]] },
    { q: "点 D 在边 AC 的中点", m: "$BD$ 是中线，也是高和角平分线，能求出 $\\angle DBC$。", at: [[1, "$D$ 是 $AC$ 的中点"]] },
    { q: "作 DF ∥ CB", m: "平行线把 $60^\\circ$ 的角搬到 $D$，$F$ 两处，$\\triangle ADF$ 也是等边三角形。", at: [[2, "$\\because DF\\parallel CB$"]] },
    { q: "∠AMN = 60°", m: "和 $\\angle B=60^\\circ$ 相等，能推出 $\\angle BAM=\\angle CMN$。", at: [[5, "$\\angle AMN=60^\\circ$"]] },
    { q: "∠ACD 的平分线 CN", m: "能求出 $\\angle DCN=60^\\circ$，从而 $\\angle MCN=120^\\circ$。", at: [[5, "$CN$ 平分 $\\angle ACD$"]] }],
  idea: "第 (2) 问作平行线得到小等边三角形，再证全等。第 (3) 问用同样的办法：过点 $M$ 作 $AC$ 的平行线，把 $CN$ 换成 $BM$。",
  steps: [
    { title: "第 (1) 问：D 是中点时", work: [
      "$\\because$ $D$ 是 $AC$ 的中点，$BA=BC$，$\\therefore$ $BD$ 平分 $\\angle ABC$（等腰三角形三线合一）", "$\\because\\angle ABC=60^\\circ$（等边三角形的每个角都是 $60^\\circ$），$\\therefore\\angle DBC=\\dfrac{1}{2}\\angle ABC=30^\\circ$",
      "$\\because AD=CE$，$AD=CD$，$\\therefore CD=CE$，$\\angle CDE=\\angle E$（等边对等角）",
      "$\\because\\angle CDE+\\angle E=\\angle ACB=60^\\circ$（$\\angle ACB$ 是 $\\triangle DCE$ 的外角，三角形的外角等于不相邻的两个内角的和）",
      "$\\therefore\\angle E=30^\\circ=\\angle DBC$（$\\angle CDE$ 与 $\\angle E$ 相等，和是 $60^\\circ$）",
      "$\\therefore BD=DE$（等角对等边）"], why: "题目只要求直接写结论，这里说明结论是怎么来的。" },
    { title: "第 (2) 问：作平行线，得到小等边三角形", work: [
      "过点 $D$ 作 $DF\\parallel CB$，交 $AB$ 于点 $F$（图中红色虚线）。",
      "$\\because\\triangle ABC$ 是等边三角形",
      "$\\therefore AB=AC$，$\\angle A=\\angle ABC=\\angle ACB=60^\\circ$（等边三角形的性质）",
      "$\\because DF\\parallel CB$",
      "$\\therefore\\angle ADF=\\angle ACB=60^\\circ$，$\\angle AFD=\\angle ABC=60^\\circ$（两直线平行，同位角相等）",
      "$\\therefore\\triangle ADF$ 是等边三角形（三个角都相等的三角形是等边三角形）",
      "$\\therefore AD=DF=AF$（等边三角形的三边相等）"], why: "小颖的思路是证 $\\triangle DCE\\cong\\triangle BFD$，先要弄清 $DF$ 和 $\\angle BFD$。" },
    { title: "第 (2) 问：证明全等", work: [
      "$\\because CE=AD$（已知），$AD=DF$，$\\therefore CE=DF$",
      "$\\because AC=AB$，$AD=AF$，$\\therefore AC-AD=AB-AF$，即 $DC=BF$",
      "$\\angle DCE=180^\\circ-\\angle ACB=180^\\circ-60^\\circ=120^\\circ$（邻补角互补）",
      "$\\angle BFD=180^\\circ-\\angle AFD=180^\\circ-60^\\circ=120^\\circ$（邻补角互补）",
      "在 $\\triangle DCE$ 和 $\\triangle BFD$ 中：",
      "$DC=BF$，$\\angle DCE=\\angle BFD$，$CE=FD$",
      "$\\therefore\\triangle DCE\\cong\\triangle BFD$（SAS）",
      "$\\therefore DE=BD$（全等三角形的对应边相等）"], why: "两个三角形各有一个 $120^\\circ$ 的角，只要证明夹这个角的两边分别相等。" },
    { title: "第 (3) 问：作平行线，得到小等边三角形", work: [
      "结论：$CM+CN=AC$。证明如下：",
      "过点 $M$ 作 $MG\\parallel AC$，交 $AB$ 于点 $G$（图中红色虚线）。",
      "$\\because\\triangle ABC$ 是等边三角形",
      "$\\therefore AB=BC=AC$，$\\angle B=\\angle BAC=\\angle ACB=60^\\circ$（等边三角形的性质）",
      "$\\because MG\\parallel AC$",
      "$\\therefore\\angle BGM=\\angle BAC=60^\\circ$，$\\angle BMG=\\angle ACB=60^\\circ$（两直线平行，同位角相等）",
      "$\\therefore\\triangle BMG$ 是等边三角形（三个角都相等的三角形是等边三角形）",
      "$\\therefore BG=BM=GM$（等边三角形的三边相等）",
      "$\\therefore AB-BG=BC-BM$（$AB=BC$，$BG=BM$），即 $AG=MC$"], why: "第 (2) 问靠平行线造出了全等三角形，这里照样作平行线，造一个与 $\\triangle MCN$ 全等的三角形。" },
    { title: "第 (3) 问：证明全等，换线段", work: [
      "$\\angle AGM=180^\\circ-\\angle BGM=120^\\circ$（邻补角互补）",
      "$\\angle ACD=180^\\circ-\\angle ACB=120^\\circ$（邻补角互补）",
      "$\\because$ $CN$ 平分 $\\angle ACD$，$\\therefore\\angle DCN=60^\\circ$（角平分线的定义）",
      "$\\therefore\\angle MCN=180^\\circ-\\angle DCN=120^\\circ$（邻补角互补），所以 $\\angle AGM=\\angle MCN$",
      "在 $\\triangle ABM$ 中，$\\angle BAM=180^\\circ-60^\\circ-\\angle AMB=120^\\circ-\\angle AMB$（三角形内角和定理）",
      "点 $B$，$M$，$C$ 在一条直线上，$\\angle AMN=60^\\circ$，所以 $\\angle CMN=180^\\circ-60^\\circ-\\angle AMB=120^\\circ-\\angle AMB$（平角等于 $180^\\circ$）",
      "$\\therefore\\angle BAM=\\angle CMN$，即 $\\angle GAM=\\angle CMN$",
      "在 $\\triangle AGM$ 和 $\\triangle MCN$ 中：",
      "$\\angle GAM=\\angle CMN$，$AG=MC$，$\\angle AGM=\\angle MCN$",
      "$\\therefore\\triangle AGM\\cong\\triangle MCN$（ASA）",
      "$\\therefore GM=CN$（全等三角形的对应边相等）",
      "$\\because GM=BM$，$\\therefore BM=CN$",
      "$\\therefore CM+CN=CM+BM=BC=AC$（把 $CN$ 换成 $BM$）"], why: "$CM$ 和 $BM$ 合起来是 $BC$，也就是 $AC$，所以只要证明 $CN=BM$。" }],
  crux: 4, end: [5, "$\\therefore CM+CN=CM+BM=BC=AC$"],
  figures: [
    { svg: F.q25a, caption: "第 (2) 问：$\\triangle DCE$（淡蓝色）与 $\\triangle BFD$（淡红色）全等。", legend: [{ color: "#e11d48", style: "dash", label: "作出的平行线 DF" }, { color: "#e11d48", style: "mark", label: "一条短刻度：AD = DF = CE" }, { color: "#2563eb", style: "mark", label: "两条短刻度：DC = BF" }, { color: "#16a34a", style: "mark", label: "两个 120° 的角" }] },
    { svg: F.q25b, caption: "第 (3) 问：$\\triangle AGM$（淡蓝色）与 $\\triangle MCN$（淡红色）全等。", legend: [{ color: "#e11d48", style: "dash", label: "作出的平行线 MG" }, { color: "#2563eb", style: "mark", label: "两条短刻度：AG = MC" }, { color: "#16a34a", style: "mark", label: "两个 120° 的角" }, { color: "#e11d48", style: "mark", label: "相等的角：∠GAM = ∠CMN" }] }],
  pitfalls: ["第 (2) 问作完 $DF\\parallel CB$ 就直接写 $AD=DF$，没有先证明 $\\triangle ADF$ 是等边三角形，会扣步骤分。", "第 (3) 问凭看图就写 $BM=CN$，没有证明全等，会丢掉主要的分。"],
  summary: "等边三角形里证线段相等或线段的和，作平行线造小等边三角形，再找全等。"
}
} };
})();
