// 5vengers: immutable release shell and a single bounded artwork store.
// BUILD and INVENTORY are generated from the final distribution, not a directory listing at runtime.
const BUILD = 'a36510e1a6a6'
const SHELL = 'ovengers-v3-' + BUILD
const ART = 'ovengers-art-v2'
const V1 = 'ovengers-v1'
const ROOT = self.registration.scope
const CORE = ["./","./manifest.webmanifest","./ys-install.js","./ys-qr.js","./ys-kit.css","./qr.svg","./icons/icon-192.png","./assets/arcade-423dc8b5ed.js","./assets/awards-472e4f42f0.js","./assets/black-han-sans-korean-400-normal-BRSjNtUw.woff2","./assets/black-han-sans-latin-400-normal-D0-AjncF.woff2","./assets/exporter-817b72f4ff.js","./assets/index-CgREVNsX.css","./assets/index-38d20adbf4.js"]
const INDEX = new Map(CORE.map(key => [new URL(key, ROOT).href,key]))
const LIMIT = 64 * 1048576
const TARGET = 48 * 1048576
const BATCH = 6
// The key encodes panel and quality. Values contain the SHA-256 prefix and exact decoded response bytes.
const INVENTORY = {"ep01":["f2410af463",686006],"ep01-thumb":["6edd8d3b7a",27070],"ep01-p1":["6305b1a83c",80076],"ep01-p2":["da55d5edf8",75944],"ep01-p3":["ebace43b18",78270],"ep01-p4":["8171163915",80374],"ep01-p5":["32d68062e6",83176],"ep01-p6":["20b50f0aae",82740],"ep01-p7":["3c47623e7a",83098],"ep01-p8":["bea90dcf20",84404],"ep02":["063b27c4d9",667616],"ep02-thumb":["42afa33728",26800],"ep02-p1":["e5e167a0a5",78594],"ep02-p2":["5cf7cdb27a",69644],"ep02-p3":["fed40013dd",75842],"ep02-p4":["6b11694645",86476],"ep02-p5":["9993b01aab",64964],"ep02-p6":["59fb145b51",76998],"ep02-p7":["778104ee5c",72498],"ep02-p8":["f862cc5ed0",84206],"ep03":["296ef28e84",627952],"ep03-thumb":["628b850981",22316],"ep03-p1":["d487dac8c8",70378],"ep03-p2":["dae4f6a73f",54068],"ep03-p3":["3921e6ed83",83264],"ep03-p4":["823386f62e",69982],"ep03-p5":["7b8c18cc6a",78728],"ep03-p6":["ac0b4c199d",62410],"ep03-p7":["97a5f9b1f2",70492],"ep03-p8":["147bd4bb65",101508],"ep04":["3e06952aae",676456],"ep04-thumb":["99b37196b1",25608],"ep04-p1":["bcb3ef7673",85994],"ep04-p2":["fe3fbcc45b",74912],"ep04-p3":["c1e19c2c27",69716],"ep04-p4":["70d8c47719",71656],"ep04-p5":["26605e62e8",70272],"ep04-p6":["ee032edae2",81900],"ep04-p7":["8e2f2db696",80992],"ep04-p8":["7b82cb6bb9",98046],"ep05":["a29c3a8134",659742],"ep05-thumb":["198f4f8897",24442],"ep05-p1":["a96292d650",79806],"ep05-p2":["9a8d7e1c99",78206],"ep05-p3":["d660ec6f18",98804],"ep05-p4":["b27d5b235c",71590],"ep05-p5":["716f32b19b",72868],"ep05-p6":["0def6a4e4d",72954],"ep05-p7":["a3af2bfc13",63896],"ep05-p8":["fd2dc74933",79330],"ep06":["5346050d95",665614],"ep06-thumb":["082b666748",27004],"ep06-p1":["0f11c7180a",78486],"ep06-p2":["aebd7750b2",69440],"ep06-p3":["148912bcc2",72932],"ep06-p4":["7874acd4df",67752],"ep06-p5":["0663eac5b7",93832],"ep06-p6":["45e9803ce0",68426],"ep06-p7":["4682f5115c",77358],"ep06-p8":["764be798ae",91264],"ep07":["cbc640a49c",600744],"ep07-thumb":["1821008304",21194],"ep07-p1":["9b52e0941d",70108],"ep07-p2":["c2dababf80",76034],"ep07-p3":["eba4030b82",72468],"ep07-p4":["dd5d084b2c",56106],"ep07-p5":["902dde101f",79988],"ep07-p6":["21ba602335",66016],"ep07-p7":["6cc627b6ae",73734],"ep07-p8":["8c14e62093",74328],"ep08":["ece639f383",666432],"ep08-thumb":["6aa9d992c2",27868],"ep08-p1":["ef4d5d3c86",84482],"ep08-p2":["86a483580d",70832],"ep08-p3":["ab5767347e",65978],"ep08-p4":["b48db1ab29",69618],"ep08-p5":["f61ee9e5ab",83298],"ep08-p6":["32b230cfc7",61270],"ep08-p7":["f70a83edbe",102586],"ep08-p8":["f6e338db23",87868],"ep09":["c18aea71b4",634100],"ep09-thumb":["6436c3ad80",20104],"ep09-p1":["59ee59f5e1",63418],"ep09-p2":["539044ff33",64888],"ep09-p3":["83618adac9",71174],"ep09-p4":["0b67d1fc8c",88274],"ep09-p5":["0ab2a19da7",72816],"ep09-p6":["4e38aae20f",78078],"ep09-p7":["49d4335a82",81782],"ep09-p8":["beadcf76ea",71768],"ep10":["f831dfb763",602622],"ep10-thumb":["88c89051e3",23782],"ep10-p1":["87652e75ee",70302],"ep10-p2":["5e3fd5c7c2",63954],"ep10-p3":["294e258120",60700],"ep10-p4":["4a5ba1306d",59380],"ep10-p5":["c12899531a",71010],"ep10-p6":["b62bee4f06",70298],"ep10-p7":["5ef977f5b4",88630],"ep10-p8":["989e9435d1",85508],"ep11":["60d6278507",659766],"ep11-thumb":["a902acfc04",28164],"ep11-p1":["f6d7777176",83562],"ep11-p2":["b5e80cbd5f",64314],"ep11-p3":["a4f42c4731",73132],"ep11-p4":["68c8fd77b9",67010],"ep11-p5":["616a4c66d0",79572],"ep11-p6":["d9a4f56fed",84310],"ep11-p7":["dd1883a945",71456],"ep11-p8":["1715307d99",93320],"ep12":["a21178a9d1",645436],"ep12-thumb":["c82ea4c9b2",22504],"ep12-p1":["ee8f66d96b",70290],"ep12-p2":["18a43f5d44",86708],"ep12-p3":["880ca2c34c",62416],"ep12-p4":["55ceeb38bc",74940],"ep12-p5":["1be8a3edad",74186],"ep12-p6":["40fcb1cfd6",73332],"ep12-p7":["bd2dabecdc",69314],"ep12-p8":["a8a057022b",87478],"ep13":["7edc36d391",652264],"ep13-thumb":["88fc0d5b35",22878],"ep13-p1":["3eb72c88dc",66548],"ep13-p2":["67ad07d4a7",78410],"ep13-p3":["c32fd08ce3",83656],"ep13-p4":["9486f5fba8",74712],"ep13-p5":["56968b0e06",62418],"ep13-p6":["a2aacf141e",80124],"ep13-p7":["a09a8254ea",80386],"ep13-p8":["b466ac7f38",92744],"ep14":["8066c3a430",608626],"ep14-thumb":["a555f14f77",24864],"ep14-p1":["72d3840402",78888],"ep14-p2":["975f50449e",70718],"ep14-p3":["f9c8a5d996",59372],"ep14-p4":["4b75afce2f",73546],"ep14-p5":["df8029d54c",64878],"ep14-p6":["97d19948af",80566],"ep14-p7":["574b488f97",74924],"ep14-p8":["6bd02918db",68752],"ep15":["c1bd7dacc5",631322],"ep15-thumb":["ab614d0e19",27674],"ep15-p1":["c3f88f7b86",81242],"ep15-p2":["7af1bc1210",80324],"ep15-p3":["9e018ea4ae",68794],"ep15-p4":["00208aa2a6",99058],"ep15-p5":["d52b81f7d4",63016],"ep15-p6":["2dbd4b9f04",66734],"ep15-p7":["bda7161896",53016],"ep15-p8":["2600682be6",74256],"ep16":["187f81fc79",633912],"ep16-thumb":["8b602846f3",21732],"ep16-p1":["16c50fdc84",68696],"ep16-p2":["98114fb201",72222],"ep16-p3":["855dc96bff",67756],"ep16-p4":["4ae808b396",79628],"ep16-p5":["9a9b27fcbe",59406],"ep16-p6":["3e98d7bae7",70660],"ep16-p7":["476238180c",81248],"ep16-p8":["e814369220",93778],"ep17":["0728a55a47",684648],"ep17-thumb":["6a0bd6bb67",23078],"ep17-p1":["95ccd63d8a",75954],"ep17-p2":["0c303de775",81714],"ep17-p3":["700fd46323",88358],"ep17-p4":["e815b98b28",77964],"ep17-p5":["3e062ca855",70258],"ep17-p6":["6426e8c501",82926],"ep17-p7":["c7126c8aca",75676],"ep17-p8":["ad1cd3ebf7",86498],"ep18":["68e67b150a",647852],"ep18-thumb":["71aeaafec9",24578],"ep18-p1":["51fbf8ab65",70136],"ep18-p2":["06ece53061",66328],"ep18-p3":["4996b11c7a",77444],"ep18-p4":["5de21b8bdc",85928],"ep18-p5":["33616a979a",65690],"ep18-p6":["b39d15ddb0",77322],"ep18-p7":["2879dcd2e0",75108],"ep18-p8":["f2fea77439",92286],"ep19":["47a737fdc3",597962],"ep19-thumb":["0461ca2ecc",24760],"ep19-p1":["e840fe3c1c",71140],"ep19-p2":["2eba257c16",72188],"ep19-p3":["ac692100ff",62722],"ep19-p4":["1f316c5e60",66482],"ep19-p5":["5255d4f2bc",61262],"ep19-p6":["a57af8fef1",65548],"ep19-p7":["1d17617f15",88826],"ep19-p8":["40309ce210",81206],"ep20":["b9e09a7e2e",659048],"ep20-thumb":["c652b4cebf",25306],"ep20-p1":["5f81f12838",75116],"ep20-p2":["763d609c14",64148],"ep20-p3":["9c559f9472",77598],"ep20-p4":["50f96e70db",72978],"ep20-p5":["f95117d724",81060],"ep20-p6":["e2b27e7e99",87852],"ep20-p7":["9a171117a7",62722],"ep20-p8":["0054d805dc",97362],"team":["32c02224f7",329604],"heeyeop":["7c700f57d9",26008],"jeong":["b089882ee2",27160],"sangjun":["6113e5635d",28610],"eunjin":["8b8f51a3e4",31302],"kyunghoon":["00f2d8ae6e",31646],"cover20":["7031beeaa4",74766],"cover19":["78b2c1df86",78100],"cover18":["aff749aaec",81982],"cover17":["f39a3dde75",74870],"ep01-head":["8835b9dace",493848],"ep01-p1-hd":["975536707b",218700],"ep01-p1-ultra":["1186376a8d",809618],"ep01-p2-hd":["4b059f7404",187904],"ep01-p2-ultra":["bb530317a7",715772],"ep01-p3-hd":["6c0d824022",198460],"ep01-p3-ultra":["1e44e9e762",787474],"ep01-p4-hd":["be7d2be403",213190],"ep01-p4-ultra":["1b138b6aad",785124],"ep01-p5-hd":["97fa9fc189",213564],"ep01-p5-ultra":["981fd4de7e",810672],"ep01-p6-hd":["a75e036003",219350],"ep01-p6-ultra":["fe84d48be3",832134],"ep01-p7-hd":["4c29c3c18e",226496],"ep01-p7-ultra":["7183f53211",811448],"ep01-p8-hd":["c7c5f7228c",224056],"ep01-p8-ultra":["1ea26f4091",804196],"ep02-head":["9fef89ab21",588154],"ep02-p1-hd":["36fd27cb2f",222468],"ep02-p1-ultra":["0c614e6f34",819206],"ep02-p2-hd":["cda2c51a65",175188],"ep02-p2-ultra":["3279b438e3",717780],"ep02-p3-hd":["e6589b3c01",192960],"ep02-p3-ultra":["5b06534eb7",727092],"ep02-p4-hd":["5312498443",228266],"ep02-p4-ultra":["5e1208e596",794866],"ep02-p5-hd":["be6f4bdbaa",153142],"ep02-p5-ultra":["dd14d401bc",698824],"ep02-p6-hd":["7fc17dd3ab",199678],"ep02-p6-ultra":["5a4c52f1ea",756390],"ep02-p7-hd":["b1b21a5cc1",183958],"ep02-p7-ultra":["2d93de52c2",697124],"ep02-p8-hd":["cd910c1997",217340],"ep02-p8-ultra":["4d5aed0ab0",860522],"ep03-head":["4fbb61f87d",473748],"ep03-p1-hd":["2730434852",172350],"ep03-p1-ultra":["40f5256842",672076],"ep03-p2-hd":["bb499af3e1",137546],"ep03-p2-ultra":["250deb5909",625680],"ep03-p3-hd":["d74dd73e7f",213906],"ep03-p3-ultra":["b223c9c468",796490],"ep03-p4-hd":["f3badb779d",179040],"ep03-p4-ultra":["53c8ecf77e",718058],"ep03-p5-hd":["7dd762d0cd",199832],"ep03-p5-ultra":["edc4d18b81",742940],"ep03-p6-hd":["8017cfd89d",155788],"ep03-p6-ultra":["61fbeb8026",652510],"ep03-p7-hd":["fcfdd0b5a2",177952],"ep03-p7-ultra":["6eba88d2e1",668608],"ep03-p8-hd":["bf889504d7",279332],"ep03-p8-ultra":["ab97bf4a15",937430],"ep04-head":["9307a12898",434800],"ep04-p1-hd":["1159795907",220214],"ep04-p1-ultra":["503cb579f6",811864],"ep04-p2-hd":["0c8a2f7644",185238],"ep04-p2-ultra":["c2066271d5",731632],"ep04-p3-hd":["83c7b6b1e5",181540],"ep04-p3-ultra":["d5b4d14d76",698958],"ep04-p4-hd":["eec6176cc8",177308],"ep04-p4-ultra":["31ff708a7c",696862],"ep04-p5-hd":["59592629f5",171514],"ep04-p5-ultra":["2849349701",655856],"ep04-p6-hd":["40215683b5",217820],"ep04-p6-ultra":["67f5ab3002",788390],"ep04-p7-hd":["37d83e03ec",203402],"ep04-p7-ultra":["8dbb3cf293",763450],"ep04-p8-hd":["0d584260db",254188],"ep04-p8-ultra":["d87fe4fa7a",906546],"ep05-head":["b4708a2393",493914],"ep05-p1-hd":["b3196301aa",199572],"ep05-p1-ultra":["5c5dfe63fe",773832],"ep05-p2-hd":["053eea9b4f",196164],"ep05-p2-ultra":["633649b93c",778252],"ep05-p3-hd":["6929c5a39c",269796],"ep05-p3-ultra":["2fadf1c864",883422],"ep05-p4-hd":["b3c334f713",189952],"ep05-p4-ultra":["c7ada3ecf0",761634],"ep05-p5-hd":["57c1f6c483",194254],"ep05-p5-ultra":["b4ebacf07a",740546],"ep05-p6-hd":["04498d6ce4",181270],"ep05-p6-ultra":["80142ba592",674040],"ep05-p7-hd":["8307c71210",149358],"ep05-p7-ultra":["979b35cfbe",606972],"ep05-p8-hd":["4fa18c5b69",215514],"ep05-p8-ultra":["a99ae298bf",826758],"ep06-head":["4db1dc32a1",471724],"ep06-p1-hd":["aaca27d795",211646],"ep06-p1-ultra":["35b90b223d",776194],"ep06-p2-hd":["ba2f1806e1",173214],"ep06-p2-ultra":["9d0fcc85ff",681518],"ep06-p3-hd":["3877e61006",183130],"ep06-p3-ultra":["6414ecdd7a",747502],"ep06-p4-hd":["d67ce0698f",168950],"ep06-p4-ultra":["b7cf6ab033",673438],"ep06-p5-hd":["e279305fd6",250410],"ep06-p5-ultra":["226be52037",880768],"ep06-p6-hd":["a808969a73",178162],"ep06-p6-ultra":["8117390800",723854],"ep06-p7-hd":["a92ba17b4d",198280],"ep06-p7-ultra":["d5e2abcd85",768516],"ep06-p8-hd":["f0107b65c3",257014],"ep06-p8-ultra":["67acb5664e",913034],"ep07-head":["ec46090b69",481040],"ep07-p1-hd":["40089b5d19",169956],"ep07-p1-ultra":["57b89c90b9",666232],"ep07-p2-hd":["6dc8c47354",189620],"ep07-p2-ultra":["1cc190dbb1",710646],"ep07-p3-hd":["a361fa26cb",176442],"ep07-p3-ultra":["4e4ae0640b",703594],"ep07-p4-hd":["cbbea9caad",150658],"ep07-p4-ultra":["8d4d5e5bfa",659888],"ep07-p5-hd":["808fdc5e8a",201144],"ep07-p5-ultra":["255edac862",769972],"ep07-p6-hd":["3351e4f0ad",173974],"ep07-p6-ultra":["adbacc061c",695030],"ep07-p7-hd":["4d964cd2d5",187432],"ep07-p7-ultra":["f2fb05a4a5",734522],"ep07-p8-hd":["655b215411",201340],"ep07-p8-ultra":["b091e8a79d",861206],"ep08-head":["c9355d8208",452556],"ep08-p1-hd":["43315c0f40",230834],"ep08-p1-ultra":["c4128106ad",839498],"ep08-p2-hd":["61210f1451",173248],"ep08-p2-ultra":["8b2031f18c",724840],"ep08-p3-hd":["d2e609ad7b",175194],"ep08-p3-ultra":["9608d6d6cb",694964],"ep08-p4-hd":["9bfc634371",173658],"ep08-p4-ultra":["0fa58d6420",711166],"ep08-p5-hd":["cae749112e",213812],"ep08-p5-ultra":["bb7a3f328e",797306],"ep08-p6-hd":["e131651136",152142],"ep08-p6-ultra":["1514765ec0",622114],"ep08-p7-hd":["ba4bd0b0c5",303468],"ep08-p7-ultra":["b607496a30",974126],"ep08-p8-hd":["f14477f099",229662],"ep08-p8-ultra":["4f040614d1",850922],"ep09-head":["717339b21c",484346],"ep09-p1-hd":["ac33b96a8c",164256],"ep09-p1-ultra":["645aeb802b",664960],"ep09-p2-hd":["abf036a0da",170280],"ep09-p2-ultra":["f1712c0f0b",691276],"ep09-p3-hd":["058924cafe",187046],"ep09-p3-ultra":["702d3e22eb",749474],"ep09-p4-hd":["5728f196f2",230570],"ep09-p4-ultra":["d84d98a46f",854890],"ep09-p5-hd":["64e98ccaeb",192428],"ep09-p5-ultra":["853960062b",771768],"ep09-p6-hd":["07726d6528",205050],"ep09-p6-ultra":["93e4c8a626",797126],"ep09-p7-hd":["722153379b",225164],"ep09-p7-ultra":["766f65b2ff",838758],"ep09-p8-hd":["6d18a8e94f",188322],"ep09-p8-ultra":["20adec0303",744820],"ep10-head":["0cb2c32894",454578],"ep10-p1-hd":["42cedfa548",186330],"ep10-p1-ultra":["010bab33f4",735116],"ep10-p2-hd":["3b06b56e33",158844],"ep10-p2-ultra":["4a46dc3efb",665198],"ep10-p3-hd":["b607e3cf39",159032],"ep10-p3-ultra":["0ac520dc09",673538],"ep10-p4-hd":["3a921c3b2e",150850],"ep10-p4-ultra":["9f9bfc4b1e",647726],"ep10-p5-hd":["1a0690ceec",186402],"ep10-p5-ultra":["a166014f0d",748178],"ep10-p6-hd":["d6a617b2fd",178686],"ep10-p6-ultra":["297a22da19",745364],"ep10-p7-hd":["795ce0eeaa",246444],"ep10-p7-ultra":["a3dbbcbe3a",874754],"ep10-p8-hd":["ded29ade46",235950],"ep10-p8-ultra":["f35d05f18b",847590],"ep11-head":["f5332f0ee0",467266],"ep11-p1-hd":["0da968410a",230974],"ep11-p1-ultra":["0beb9bce2d",814482],"ep11-p2-hd":["fb2e4476ff",161684],"ep11-p2-ultra":["0383f510a9",648738],"ep11-p3-hd":["76f2ff85be",173578],"ep11-p3-ultra":["27dceeac54",701764],"ep11-p4-hd":["e6de2b79be",159438],"ep11-p4-ultra":["6150cd9e8f",675178],"ep11-p5-hd":["7d900d752e",193278],"ep11-p5-ultra":["bac6d77184",735922],"ep11-p6-hd":["420a3b184a",229238],"ep11-p6-ultra":["add6424f12",828882],"ep11-p7-hd":["3ff9b31d93",175126],"ep11-p7-ultra":["bb8903e525",660686],"ep11-p8-hd":["37b24d7d35",264688],"ep11-p8-ultra":["930bb8dba9",941376],"ep12-head":["017f10c967",527840],"ep12-p1-hd":["908a81d1db",176804],"ep12-p1-ultra":["4d3d1e2b62",718230],"ep12-p2-hd":["394aaf9b58",221954],"ep12-p2-ultra":["81e601b83d",810648],"ep12-p3-hd":["817292fdbe",151776],"ep12-p3-ultra":["ef5352a04c",643310],"ep12-p4-hd":["ff86569a15",204448],"ep12-p4-ultra":["bf08e98040",798096],"ep12-p5-hd":["ed55d45335",191264],"ep12-p5-ultra":["9839ca6300",743398],"ep12-p6-hd":["2889d4079c",194744],"ep12-p6-ultra":["aeebb0b77f",762460],"ep12-p7-hd":["612f42ee18",174668],"ep12-p7-ultra":["c2ece809d0",704748],"ep12-p8-hd":["ee38346903",230612],"ep12-p8-ultra":["a23dd9510a",868098],"ep13-head":["630395f75b",440092],"ep13-p1-hd":["b78a0f2aeb",174106],"ep13-p1-ultra":["305909cb35",702264],"ep13-p2-hd":["4bfbf6b8ea",207690],"ep13-p2-ultra":["5cef5db588",792444],"ep13-p3-hd":["235c6ac02d",236136],"ep13-p3-ultra":["2264d1d75a",813376],"ep13-p4-hd":["ac5984d5e8",191910],"ep13-p4-ultra":["901b428841",739300],"ep13-p5-hd":["f972d001ef",166390],"ep13-p5-ultra":["3db9dcded9",659906],"ep13-p6-hd":["506a5434fc",211818],"ep13-p6-ultra":["3c5a241d00",774970],"ep13-p7-hd":["83225c0ae8",216834],"ep13-p7-ultra":["53f165583b",811778],"ep13-p8-hd":["edbee5dc56",255912],"ep13-p8-ultra":["ff61a7ff23",876112],"ep14-head":["375fde7028",432644],"ep14-p1-hd":["d9d6fee1f3",190862],"ep14-p1-ultra":["64930c3166",753454],"ep14-p2-hd":["65048436a6",180446],"ep14-p2-ultra":["3b89e1eebd",727512],"ep14-p3-hd":["597da755b4",145546],"ep14-p3-ultra":["fe878ef0a3",652754],"ep14-p4-hd":["5f29ea2b9c",204802],"ep14-p4-ultra":["c184647dcb",769294],"ep14-p5-hd":["b2c1031f17",172650],"ep14-p5-ultra":["793acbba65",685112],"ep14-p6-hd":["77a7cd801f",208704],"ep14-p6-ultra":["90d1ef06fb",810432],"ep14-p7-hd":["f76398b81f",215652],"ep14-p7-ultra":["d8fa292236",728168],"ep14-p8-hd":["aaf36e66a4",184972],"ep14-p8-ultra":["051bcabb9b",762158],"ep15-head":["ff931c9102",458040],"ep15-p1-hd":["3e09691214",214946],"ep15-p1-ultra":["ea28776dca",823120],"ep15-p2-hd":["a2b9358e50",205732],"ep15-p2-ultra":["8e525978ed",835110],"ep15-p3-hd":["42add6f51b",186688],"ep15-p3-ultra":["50a66cc89b",781704],"ep15-p4-hd":["cb331b96a1",273226],"ep15-p4-ultra":["092b049789",1020042],"ep15-p5-hd":["bcc67c2a7a",167442],"ep15-p5-ultra":["6911f4166d",617376],"ep15-p6-hd":["b8d57f0bad",185286],"ep15-p6-ultra":["1ee13335ef",676218],"ep15-p7-hd":["7e5d5fee93",135886],"ep15-p7-ultra":["d838e0c384",538086],"ep15-p8-hd":["4a0124c228",193208],"ep15-p8-ultra":["69b96b99cf",767634],"ep16-head":["05d7ad4421",466790],"ep16-p1-hd":["475495d309",169536],"ep16-p1-ultra":["29dd0d3cb9",678894],"ep16-p2-hd":["60d54c3b5f",188712],"ep16-p2-ultra":["c1f6934c12",730060],"ep16-p3-hd":["b80c3ef781",172102],"ep16-p3-ultra":["34155f8c19",745774],"ep16-p4-hd":["e75521bfa3",212534],"ep16-p4-ultra":["e2660259e5",790366],"ep16-p5-hd":["6cf5e4d193",155110],"ep16-p5-ultra":["afe32a1afc",622396],"ep16-p6-hd":["f964302a2f",174030],"ep16-p6-ultra":["c13c742418",662222],"ep16-p7-hd":["756a88d9da",194968],"ep16-p7-ultra":["5eefb350ee",788088],"ep16-p8-hd":["d54a5328c4",233588],"ep16-p8-ultra":["4cc7d65ceb",876638],"ep17-head":["0eedd75766",474966],"ep17-p1-hd":["43bf928310",184302],"ep17-p1-ultra":["250317ba95",725782],"ep17-p2-hd":["07380a5752",202982],"ep17-p2-ultra":["73f63c3837",782056],"ep17-p3-hd":["937758a4c3",230200],"ep17-p3-ultra":["850b85cd86",842368],"ep17-p4-hd":["2d1f5aff85",200572],"ep17-p4-ultra":["74a7c1dcf3",786522],"ep17-p5-hd":["8c1d3f112d",183656],"ep17-p5-ultra":["f8e2122f2e",723674],"ep17-p6-hd":["4c8c911385",216772],"ep17-p6-ultra":["51d0a04c39",754034],"ep17-p7-hd":["3053c049c6",186028],"ep17-p7-ultra":["b19557d44c",722130],"ep17-p8-hd":["0f2ada5429",225918],"ep17-p8-ultra":["e6628e51ed",845462],"ep18-head":["397688f955",425278],"ep18-p1-hd":["370796101c",185294],"ep18-p1-ultra":["f8ec94f759",745158],"ep18-p2-hd":["1147e045d8",159548],"ep18-p2-ultra":["722dc3cf72",670082],"ep18-p3-hd":["31bdb4967b",194646],"ep18-p3-ultra":["2df2df538a",782710],"ep18-p4-hd":["c7565aa372",228572],"ep18-p4-ultra":["ca93b40686",893826],"ep18-p5-hd":["3344f85a7a",167290],"ep18-p5-ultra":["36b72b763e",607358],"ep18-p6-hd":["8cafa9cdb1",206702],"ep18-p6-ultra":["f63bc105f4",784306],"ep18-p7-hd":["8cf773d5ee",189462],"ep18-p7-ultra":["a19f3600dc",715006],"ep18-p8-hd":["9398802660",262924],"ep18-p8-ultra":["6bec8448ed",949044],"ep19-head":["073c32510a",465234],"ep19-p1-hd":["4b57467367",185168],"ep19-p1-ultra":["c906470813",737808],"ep19-p2-hd":["61e9105ab9",181204],"ep19-p2-ultra":["98975752e5",728604],"ep19-p3-hd":["de8ad9c8b0",156834],"ep19-p3-ultra":["4f608ca21b",664096],"ep19-p4-hd":["a3e06d4ec8",170252],"ep19-p4-ultra":["294dededf4",707378],"ep19-p5-hd":["b6a6a28adc",159232],"ep19-p5-ultra":["9d05f4c4c2",650848],"ep19-p6-hd":["7a74af4083",165982],"ep19-p6-ultra":["5ab2e7a61e",668348],"ep19-p7-hd":["5273a36783",234386],"ep19-p7-ultra":["539527a526",910742],"ep19-p8-hd":["f725a8f42e",209942],"ep19-p8-ultra":["7ac01c61d6",839052],"ep20-head":["d18dd53701",504694],"ep20-p1-hd":["eac6e43852",192740],"ep20-p1-ultra":["49b089260f",722380],"ep20-p2-hd":["aadd937bfa",169382],"ep20-p2-ultra":["318a2c6b20",673736],"ep20-p3-hd":["a1ec66a3f9",202778],"ep20-p3-ultra":["0c3db20a39",771544],"ep20-p4-hd":["8cc2b178a0",188848],"ep20-p4-ultra":["e27b5adf06",737548],"ep20-p5-hd":["ce04e2a23d",213362],"ep20-p5-ultra":["f4e404eecd",782950],"ep20-p6-hd":["c24fcd1400",232834],"ep20-p6-ultra":["f735091e64",886434],"ep20-p7-hd":["beec3ca9b9",159186],"ep20-p7-ultra":["96ca0149bb",591060],"ep20-p8-hd":["11b182a5b5",269656],"ep20-p8-ultra":["3e495a8955",954386],"team-hd":["34f0d340e2",803458],"heeyeop-hd":["c5e50f80d1",153344],"jeong-hd":["fd4ea53070",162666],"sangjun-hd":["c8d07a03c9",169592],"eunjin-hd":["9fc36d2ff7",187124],"kyunghoon-hd":["8a22d195a6",191556],"cover20-hd":["2e46224b73",274240],"cover17-hd":["4804c09b40",278000],"cover18-hd":["ecb0e9833e",302672],"cover19-hd":["2b5c0899ba",287674]}
const files = new Map()
for (const [id,[hash,n]] of Object.entries(INVENTORY)) {
  const base=id.replace(/-(hd|ultra)$/, '')
  files.set('art/'+id+'-'+hash+'.webp', {id,base,hash,n,episode:/^ep\d+-p\d+$/.test(base)?base.split('-')[0]:'', ultra:id.endsWith('-ultra')})
}
const urlOf = key => new URL(key,ROOT).href
const keyOf = url => url.startsWith(ROOT) ? url.slice(ROOT.length) : null
const knownShell = s => s===V1 || s==='ovengers-v2-4b998911dd' || s==='ovengers-v2-397c1dfc9e' || /^ovengers-v3-[a-f0-9]{12}$/.test(s)
const isArt = key => /^art\/[a-z0-9-]+-[a-f0-9]{10}\.webp$/.test(key)
const valid = res => res && res.status===200 && !res.redirected && res.type!=='opaque' &&
  /^image\/webp(?:;|$)/i.test(res.headers.get('Content-Type')||'') && !res.headers.has('Content-Range') &&
  (!res.headers.has('Vary') || res.headers.get('Vary').toLowerCase().trim()==='accept-encoding')
const delay = () => new Promise(r=>setTimeout(r,0))
let tail = Promise.resolve()
function serial(operation) {
  const next = tail.then(operation)
  tail = next.catch(()=>{repair=true})
  return next
}
let dbPromise
function database(){
  if(!dbPromise) dbPromise = new Promise((resolve,reject)=>{
    const open=indexedDB.open('ovengers-art-ledger-v3',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('images',{keyPath:'key'})
    open.onsuccess=()=>{const db=open.result;db.onversionchange=()=>{db.close();dbPromise=null};resolve(db)}
    open.onerror=()=>reject(open.error)
    open.onblocked=()=>reject(Error('blocked'))
  })
  return dbPromise
}
let ledgerError=false,failedSaves=0,evictions=0,quotaRetries=0,lastTrim=null
async function ledger(changes=null){
  try {
    const db=await database()
    return await new Promise((resolve,reject)=>{
      const tx=db.transaction('images',changes?'readwrite':'readonly')
      const st=tx.objectStore('images')
      let read
      tx.oncomplete=()=>resolve(read?.result||[])
      tx.onabort=()=>reject(tx.error)
      if(!changes) read=st.getAll()
      else for(const row of changes) typeof row==='string'?st.delete(row):st.put(row)
    })
  } catch {
    // The in-memory budget remains authoritative even without IndexedDB.
    dbPromise=null;ledgerError=true
    return []
  }
}
const rows=new Map(),active=new Map(),inFlight=new Map()
let bytes=0,clock=0,started=false,repair=false,visits=0,legacy=true,older=[],v1Pending=false
const time=()=>clock=Math.max(Date.now(),clock+1)
function remember(row){
  bytes+=row.n-(rows.get(row.key)?.n||0)
  rows.set(row.key,row)
  clock=Math.max(clock,row.at)
}
function forget(key){
  bytes-=rows.get(key)?.n||0
  rows.delete(key)
}
async function measure(response,entry){
  if(!valid(response))return 0
  const buf=await response.arrayBuffer()
  if(!entry)return buf.byteLength
  if(buf.byteLength!==entry.n)return 0
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',buf))
  const hash=Array.from(digest.slice(0,5),x=>x.toString(16).padStart(2,'0')).join('')
  return hash===entry.hash ? buf.byteLength : 0
}
async function scan(cache){
  const prior=new Map((await ledger()).map(r=>[r.key,r]))
  const found=new Set(),edits=[]
  const list=(await cache.keys()).filter(q=>keyOf(q.url)?.startsWith('art/'))
  for(let i=0;i<list.length;i+=BATCH){
    const part=list.slice(i,i+BATCH)
    for(const q of part){
      const key=keyOf(q.url),entry=files.get(key)
      if(!entry&&(!legacy||!isArt(key))){await cache.delete(q);continue}
      const row=rows.get(key)||prior.get(key)
      if(row && Number.isSafeInteger(row.n) && row.n>0 && Number.isSafeInteger(row.at) && (!entry||row.n===entry.n)){
        remember(row);found.add(key)
        if(!prior.has(key)||prior.get(key).at!==row.at) edits.push(row)
        continue
      }
      const res=await cache.match(q)
      if(!res)continue
      const n=await measure(res,entry)
      if(!n||n>LIMIT){await cache.delete(q);continue}
      const fresh={key,n,at:time()}
      remember(fresh);found.add(key);edits.push(fresh)
    }
    if(i+BATCH<list.length)await delay()
  }
  for(const key of new Set([...prior.keys(),...rows.keys()])) if(!found.has(key)){forget(key);edits.push(key)}
  if(edits.length)await ledger(edits)
  repair=false;visits=0
  if(bytes>LIMIT)await trim(cache,TARGET)
}
// Recompute one survivor per panel on each eviction. No permanent pins if all the content is important.
function ranked(){
  const latest=new Map(),best=new Map(),focus=new Set([...active.values()].filter(Boolean))
  for(const row of rows.values()){
    const m=files.get(row.key)
    if(!m?.episode)continue
    latest.set(m.episode,Math.max(latest.get(m.episode)||0,row.at))
    const old=best.get(m.base)
    // Keep a smaller copy when it can replace a redundant lossless one.
    if(!old || (files.get(old.key).ultra!==m.ultra?!m.ultra:row.at>old.at))best.set(m.base,row)
  }
  const recent=[...latest].sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0])
  return [...rows.values()].map(row=>{
    const m=files.get(row.key)
    let rank=!m?(legacy?4:0):!m.episode?3:best.get(m.base)!==row?(m.ultra?1:2):recent.includes(m.episode)?6:5
    if(m&&focus.has(m.base))rank+=8
    return {row,rank}
  }).sort((a,b)=>a.rank-b.rank||a.row.at-b.row.at||b.row.n-a.row.n)
}
async function trim(cache,goal){
  const before=bytes,deleted=[]
  for(const {row} of ranked()){
    if(bytes<=goal)break
    await cache.delete(urlOf(row.key))
    forget(row.key);deleted.push(row.key)
  }
  if(deleted.length){
    await ledger(deleted);evictions+=deleted.length
    lastTrim={before,after:bytes,goal}
  }
}
async function storeImage(cache,key,res,n){
  if(n>LIMIT||!n)return false
  if(rows.has(key) && await cache.match(urlOf(key))){await touch(key);return true}
  forget(key)
  if(bytes+n>LIMIT) await trim(cache,Math.max(0,TARGET-n))
  for(let attempt=0;attempt<2;attempt++){
    try {
      await cache.put(urlOf(key),res.clone())
      const row={key,n,at:time()}
      remember(row)
      await ledger([row])
      return true
    }catch(error){
      if(error.name!=='QuotaExceededError'||attempt){failedSaves++;repair=true;return false}
      quotaRetries++
      await trim(cache,Math.max(0,Math.min(TARGET-n,bytes-Math.max(n,1048576))))
    }
  }
}
async function touch(key){
  const row=rows.get(key)
  if(!row){repair=true;return}
  row.at=time()
  await ledger([row])
}
async function windows(){
  const clients=(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).filter(c=>{
    if(!c.url.startsWith(ROOT))return false
    const u=new URL(c.url);u.hash='';u.search=''
    return u.href===ROOT||u.href===ROOT+'index.html'
  })
  for(const id of active.keys())if(!clients.some(c=>c.id===id))active.delete(id)
  legacy=clients.some(c=>!active.has(c.id))
  for(const c of clients)if(!active.has(c.id))c.postMessage({type:'OV_WHO',build:BUILD})
  return clients
}
async function retire(cache){
  const open=await windows()
  older=(await caches.keys()).filter(k=>k!==SHELL&&knownShell(k))
  if(legacy){
    for(const c of open)if(active.has(c.id))c.postMessage({type:'OV_RECHECK',build:BUILD})
    return
  }
  const gone=[]
  for(const key of rows.keys())if(!files.has(key)){
    await cache.delete(urlOf(key));forget(key);gone.push(key)
  }
  if(gone.length)await ledger(gone)
  if(self.registration.installing || self.registration.waiting)return
  for(const name of older){
    if(name===V1&&v1Pending)continue
    const c=await caches.open(name)
    const keys=await c.keys()
    if(keys.every(q=>q.url.startsWith(ROOT)))await caches.delete(name)
    else for(const q of keys)if(q.url.startsWith(ROOT))await c.delete(q)
  }
  older=older.filter(n=>n===V1&&v1Pending)
}
async function migrate(cache){
  if(!v1Pending)return
  const previous=await caches.open(V1)
  const pending=(await previous.keys()).filter(q=>isArt(keyOf(q.url)))
  let remaining=0
  for(let i=0;i<pending.length;i+=BATCH){
    for(const q of pending.slice(i,i+BATCH)){
      const key=keyOf(q.url),spec=files.get(key)
      if(!spec){if(!legacy)await previous.delete(q);else remaining++;continue}
      if(!rows.has(key)){
        const old=await previous.match(q)
        if(!old)continue
        const n=await measure(old.clone(),spec)
        if(n&&n<=LIMIT&&!await storeImage(cache,key,old,n)){remaining++;continue}
      }
      await previous.delete(q)
    }
    if(i+BATCH<pending.length)await delay()
  }
  v1Pending=remaining>0
}
async function maintain(cache,force=false){
  if(!started){
    await windows()
    older=(await caches.keys()).filter(k=>k!==SHELL&&knownShell(k))
    v1Pending=older.includes(V1)
    await scan(cache)
    await migrate(cache)
    await retire(cache)
    started=true
    return
  }
  if(force||repair||++visits>=64)await scan(cache)
  if(force){
    await windows()
    if(v1Pending)await migrate(cache)
    await retire(cache)
    let estimate
    try{estimate=await self.navigator.storage?.estimate?.()}catch{}
    if(estimate?.quota>0&&estimate.usage>estimate.quota*.92&&bytes>TARGET)await trim(cache,TARGET)
  }
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const shell=await caches.open(SHELL)
  await shell.addAll(CORE.map(x=>new Request(urlOf(x),{cache:'reload',redirect:'error'})))
  for(const key of CORE){
    const res=await shell.match(urlOf(key))
    const type=res?.headers.get('content-type')||''
    if(res?.status!==200 || (key.endsWith('.js')&&!/javascript|ecmascript/i.test(type)) ||
      (key.endsWith('.css')&&!/text\/css/i.test(type)) || (key==='./'&&!/text\/html/i.test(type)))throw Error('invalid shell')
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim()
  // Scan in extendable fetch/message work. Do not stall the new controller on 560 bodies.
  await windows()
})()))
function sharedNetwork(req,key,cache){
  if(inFlight.has(key))return inFlight.get(key)
  const task=(async()=>{
    const response=await fetch(req)
    let work=Promise.resolve()
    if(valid(response)&&files.get(key).n<=LIMIT){
      const sample=response.clone()
      work=serial(async()=>{
        await maintain(cache)
        const n=await measure(sample,files.get(key))
        if(n)await storeImage(cache,key,response,n)
      })
    }
    return {response,work}
  })()
  inFlight.set(key,task)
  task.then(({work})=>work).catch(()=>{}).finally(()=>inFlight.delete(key))
  return task
}
async function artwork(req,key){
  let cache,local
  try{
    cache=await caches.open(ART)
    local=await cache.match(req)
    if(!local&&(!started||v1Pending)&&await caches.has(V1))local=await (await caches.open(V1)).match(req)
  }catch{
    repair=true
    return {response:await fetch(req)}
  }
  if(valid(local))return {response:local,work:serial(async()=>{
    await maintain(cache)
    await touch(key)
  })}
  if(!files.has(key))return {response:await fetch(req)}
  const {response,work}=await sharedNetwork(req,key,cache)
  return {response:response.clone(),work}
}
self.addEventListener('message',e=>{
  const data=e.data||{},src=e.source
  if(!src||!src.url.startsWith(ROOT))return
  if(data.type==='OV_VIEW'&&data.build===BUILD){
    const fresh=!active.has(src.id)
    active.set(src.id,/^ep\d+-p\d+$/.test(data.panel)?data.panel:'')
    if(fresh||data.check)e.waitUntil(serial(async()=>maintain(await caches.open(ART),true)).catch(()=>{}))
  }
  if(data.type==='OV_STATS'&&e.ports[0])e.waitUntil(serial(async()=>{
    try{
      await maintain(await caches.open(ART),true)
      e.ports[0].postMessage({bytes,count:rows.size,evictions,quotaRetries,failedSaves,ledgerError,lastTrim,legacy,build:BUILD,limit:LIMIT,target:TARGET})
    }catch{e.ports[0].postMessage({error:true})}
  }))
})
self.addEventListener('fetch',e=>{
  const req=e.request,key=keyOf(req.url)
  if(req.method!=='GET'||key===null||req.headers.has('range')||req.headers.has('authorization'))return
  if(files.has(key)||isArt(key)){
    const job=artwork(req,key).catch(()=>({response:Response.error()}))
    e.respondWith(job.then(x=>x.response))
    e.waitUntil(job.then(x=>x.work).catch(()=>{}))
    return
  }
  const u=new URL(req.url)
  const home=req.mode==='navigate'&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL(ROOT).pathname+'index.html')
  if(home||INDEX.has(req.url)){
    e.respondWith((async()=>{
      const shell=await caches.open(SHELL)
      return await shell.match(home?ROOT:req.url)||fetch(req)
    })())
    if(home)e.waitUntil(serial(async()=>maintain(await caches.open(ART),true)).catch(()=>{}))
    return
  }
  if(/^assets\/[\w-]+\.(js|css|woff2)$/.test(key))e.respondWith((async()=>{
    for(const name of await caches.keys()){
      if(name===SHELL||!knownShell(name))continue
      const match=await (await caches.open(name)).match(req)
      if(match)return match
    }
    return fetch(req)
  })())
})

