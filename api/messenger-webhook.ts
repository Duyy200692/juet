interface Product {
  handle: string;
  title: string;
  categories: string[];
  priceVnd: number;
  image: string;
  url: string;
}

const CATALOG: Product[] = [{"handle":"bo001","title":"BO001","categories":["hoa-sinh-nhat","hoa-bo"],"priceVnd":3480000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08140_10c276bd0de947cb9ce5eec9c2f9c409.jpg","url":"https://juinternational.com/products/bo001"},{"handle":"bo002","title":"BO002","categories":["hoa-sinh-nhat","hoa-bo"],"priceVnd":2400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08162__1__800cf27d7ca6459ea0e6eb5eabf4dbc4.jpg","url":"https://juinternational.com/products/bo002"},{"handle":"bo003","title":"BO003","categories":["hoa-sinh-nhat","hoa-bo"],"priceVnd":1950000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08367_11f938655c3648388628412096b06407.jpg","url":"https://juinternational.com/products/bo003"},{"handle":"mica004","title":"MICA004","categories":["hoa-sinh-nhat","hop-hoa-mica"],"priceVnd":2210000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6863483358794_d8d7ed7bb799f4fb2025f5359d445c9d_1805f5ddd76f46e5a2bd61f00cd8a1d1.jpg","url":"https://juinternational.com/products/mica004"},{"handle":"mica005","title":"MICA005","categories":["hoa-sinh-nhat","hop-hoa-mica"],"priceVnd":1750000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6863483765216_5657c3dbcfa5120bb0f0ff4dbb4b06f8_8f6c264915ed4b8bbdc6f04a44fa5ea1.jpg","url":"https://juinternational.com/products/mica005"},{"handle":"cuoi001","title":"CUOI001","categories":["hoa-cuoi"],"priceVnd":1050000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08200_5454b40c6b004733b51100c1483eeec1.jpg","url":"https://juinternational.com/products/cuoi001"},{"handle":"cuoi002","title":"CUOI002","categories":["hoa-cuoi"],"priceVnd":2460000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08262_a1573f5821b04088b8c3497a589fa342.jpg","url":"https://juinternational.com/products/cuoi002"},{"handle":"cuoi003","title":"CUOI003","categories":["hoa-cuoi"],"priceVnd":2415000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06589_57715d32dd8945cc8b8b200c8c28bd06.jpg","url":"https://juinternational.com/products/cuoi003"},{"handle":"cuoi004","title":"CUOI004","categories":["hoa-cuoi"],"priceVnd":1950000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06745_6a6d197514414572ac8913013710caf6.jpg","url":"https://juinternational.com/products/cuoi004"},{"handle":"cuoi005","title":"CUOI005","categories":["hoa-cuoi"],"priceVnd":1575000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06694_fe89578191184866b6975c7c77f88046.jpg","url":"https://juinternational.com/products/cuoi005"},{"handle":"cuoi006","title":"CUOI006","categories":["hoa-cuoi"],"priceVnd":2355000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06820_2df48e30b3b94a3f83b87ec03768df61.jpg","url":"https://juinternational.com/products/cuoi006"},{"handle":"cuoi007","title":"CUOI007","categories":["hoa-cuoi"],"priceVnd":1067500,"image":"https://cdn.hstatic.net/products/200000933631/dsc06551_f2d2cfe617c8424090c0ca0091c9d3fe.jpg","url":"https://juinternational.com/products/cuoi007"},{"handle":"cuoi009","title":"CUOI008","categories":["hoa-cuoi"],"priceVnd":1697500,"image":"https://cdn.hstatic.net/products/200000933631/dsc06610_745b8edbd9d9433a88807d6075cf828f.jpg","url":"https://juinternational.com/products/cuoi009"},{"handle":"cuoi010","title":"CUOI009","categories":["hoa-cuoi"],"priceVnd":3660000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06718_a0421a09abd1493582a38b378a851f43.jpg","url":"https://juinternational.com/products/cuoi010"},{"handle":"cuoi011","title":"CUOI010","categories":["hoa-cuoi"],"priceVnd":2715000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06548_ff083cf932d2402eb2611cedec4a256b.jpg","url":"https://juinternational.com/products/cuoi011"},{"handle":"cuoi012","title":"CUOI011","categories":["hoa-cuoi"],"priceVnd":2030000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06845_220b76a95beb484caeba3b2cad2a2b4a.jpg","url":"https://juinternational.com/products/cuoi012"},{"handle":"cuoi013","title":"CUOI012","categories":["hoa-cuoi"],"priceVnd":2550000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06633_cefc36fe258b48df9bd04eae440a802f.jpg","url":"https://juinternational.com/products/cuoi013"},{"handle":"cuoi014","title":"CUOI013","categories":["hoa-cuoi"],"priceVnd":3180000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06891_730ac8609046476da62b21a6e6053db0.jpg","url":"https://juinternational.com/products/cuoi014"},{"handle":"cuoi015","title":"CUOI014","categories":["hoa-cuoi"],"priceVnd":1650000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06670_b660186f31aa4dd28ecd161358a5a6cc.jpg","url":"https://juinternational.com/products/cuoi015"},{"handle":"cuoi016","title":"CUOI015","categories":["hoa-cuoi"],"priceVnd":2685000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06570_97094e29d3a84588ac363b9a6699145b.jpg","url":"https://juinternational.com/products/cuoi016"},{"handle":"cuoi017","title":"CUOI016","categories":["hoa-cuoi"],"priceVnd":2865000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06731_a05d5276fe344459bf3aa617dbe4309f.jpg","url":"https://juinternational.com/products/cuoi017"},{"handle":"kt001","title":"BO006","categories":["hoa-khai-truong","hoa-bo"],"priceVnd":0,"image":"https://cdn.hstatic.net/products/200000933631/dsc08479__1__d2c9abde2e1348769b25795731916d85.jpg","url":"https://juinternational.com/products/kt001"},{"handle":"chau001","title":"CHAU001","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":4630000,"image":"https://cdn.hstatic.net/products/200000933631/chau001_9fee56416bd049778440ba7873162925.jpg","url":"https://juinternational.com/products/chau001"},{"handle":"chau003","title":"CHAU003","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":4390000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6852270110516_26e39b313de0aad0bfa03e0592efb360_ab6e0977df1549e48b1fcb4099037caf.jpg","url":"https://juinternational.com/products/chau003"},{"handle":"chau005-1","title":"CHAU005","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":9730000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6852271485659_e52260d27549bc6b2510a36e9cae7280_5b9057c8952840c9ab92fc4e3e29a9bf.jpg","url":"https://juinternational.com/products/chau005-1"},{"handle":"chau007","title":"CHAU007","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":4905000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05737_de55eb4092af4b3b8c41b0c790206448.jpg","url":"https://juinternational.com/products/chau007"},{"handle":"chau008","title":"CHAU008","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":4935000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05220_7c4dfdf7f29a4b7d8174e275f6a804df.jpg","url":"https://juinternational.com/products/chau008"},{"handle":"chau009","title":"CHAU009","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":5600000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05192_4b9ac157369a45c6b66631ec4fd75055.jpg","url":"https://juinternational.com/products/chau009"},{"handle":"chau013","title":"CHAU011","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":6275000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05081_142c4b0ea6c04969a383712eac2d755d.jpg","url":"https://juinternational.com/products/chau013"},{"handle":"chau012","title":"CHAU012","categories":["hoa-khai-truong","chau-hoa"],"priceVnd":6475000,"image":"https://cdn.hstatic.net/products/200000933631/b_n_sao_c_a_dsc05175_f4e2fd70551e4d4f94039b690c30bb95.jpg","url":"https://juinternational.com/products/chau012"},{"handle":"chau018-1","title":"CHAU018","categories":["hoa-khai-truong"],"priceVnd":6200000,"image":"https://cdn.hstatic.net/products/200000933631/z7592801746309_7c86169b5a5d28b9edbc7eb027ca31a1_ff7b5020cf1c44b5ad9e9c0c07d20dd9.jpg","url":"https://juinternational.com/products/chau018-1"},{"handle":"chau019","title":"CHAU019","categories":["hoa-khai-truong","hoa-chuc-mung"],"priceVnd":6300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc00628_6da6277e996848ddacd462c424a1f1c2.jpg","url":"https://juinternational.com/products/chau019"},{"handle":"chau018","title":"GIO003","categories":["hoa-khai-truong","hoa-chuc-mung"],"priceVnd":4000000,"image":"https://cdn.hstatic.net/products/200000933631/z7592782170328_023d7c1ba5a335415f33d7ff5586c9c8_e4a393a76c1a41d680cfb7dedf22956a.jpg","url":"https://juinternational.com/products/chau018"},{"handle":"gio004","title":"GIO004","categories":["hoa-khai-truong","hoa-chuc-mung"],"priceVnd":6900000,"image":"https://cdn.hstatic.net/products/200000933631/dsc00623_acdaa21efef447b7a1df70c239c3ff90.jpg","url":"https://juinternational.com/products/gio004"},{"handle":"chau0002","title":"CHAU002","categories":["hoa-chuc-mung","chau-hoa"],"priceVnd":5030000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6852268737698_650b59ec4c4b5a9663882fad405f1b94_abe8f15b1b584cfe894f022404e7f4ed.jpg","url":"https://juinternational.com/products/chau0002"},{"handle":"chau005","title":"CHAU004","categories":["hoa-chuc-mung","chau-hoa"],"priceVnd":4140000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6852270664119_2789170d2432c56e7c095bb64b2aa5f9_8fab5231721240829595b5138f698871.jpg","url":"https://juinternational.com/products/chau005"},{"handle":"chau013-1","title":"CHAU013","categories":["hoa-chuc-mung"],"priceVnd":5050000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06385_e4f991456194464398ccb8b82605cc1b.jpg","url":"https://juinternational.com/products/chau013-1"},{"handle":"chau014","title":"CHAU014","categories":["hoa-chuc-mung"],"priceVnd":4500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06393_45aaffb3ae134cccbdd40be53bc3da0c.jpg","url":"https://juinternational.com/products/chau014"},{"handle":"gio0002","title":"GIO002","categories":["hoa-chuc-mung","gio-hoa"],"priceVnd":2160000,"image":"https://cdn.hstatic.net/products/200000933631/71291b0ce03c6962302d_f75a200cdcb24b348027e64553a19df2.jpg","url":"https://juinternational.com/products/gio0002"},{"handle":"mica001","title":"MICA001","categories":["hoa-chuc-mung","hop-hoa-mica"],"priceVnd":1520000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6863181583696_167b3e93a3127305bd2c2cffc23620fb_db542303508c49b7b957a2762f998aeb.jpg","url":"https://juinternational.com/products/mica001"},{"handle":"lan001","title":"LAN001","categories":["lan-ho-diep-1"],"priceVnd":5800000,"image":"https://cdn.hstatic.net/products/200000933631/558198641_122165417354781635_7440172252574049783_n_d2bd1bfcb5684295a5905ae2621627ba.jpg","url":"https://juinternational.com/products/lan001"},{"handle":"lan002","title":"LAN002","categories":["lan-ho-diep-1"],"priceVnd":6800000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07637_1cb98f18222b4c11948d837479de6b5b.jpg","url":"https://juinternational.com/products/lan002"},{"handle":"lan003","title":"LAN003","categories":["lan-ho-diep-1"],"priceVnd":6400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07657__1__1d133ad220594e79a0705b78ee1fef91.jpg","url":"https://juinternational.com/products/lan003"},{"handle":"lan004","title":"LAN004","categories":["lan-ho-diep-1"],"priceVnd":8900000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07675_6073858eef2f4a5c91b995a15c7050f5.jpg","url":"https://juinternational.com/products/lan004"},{"handle":"lan005","title":"LAN005","categories":["lan-ho-diep-1"],"priceVnd":8700000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08868_9a84b758691045c38f75993ca0d515d9.jpg","url":"https://juinternational.com/products/lan005"},{"handle":"lan006","title":"LAN006","categories":["lan-ho-diep-1"],"priceVnd":3400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09315_93f83576efa54133a57009790e2d1d38.jpg","url":"https://juinternational.com/products/lan006"},{"handle":"lan007","title":"LAN007","categories":["lan-ho-diep-1"],"priceVnd":13100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09287_d4d7d3ff156d44a086d6cf063f5e4de2.jpg","url":"https://juinternational.com/products/lan007"},{"handle":"lan008","title":"LAN008","categories":["lan-ho-diep-1"],"priceVnd":15300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09267_5b483cd4f9cb4ada883cceeef1c34821.jpg","url":"https://juinternational.com/products/lan008"},{"handle":"lan009","title":"LAN009","categories":["lan-ho-diep-1"],"priceVnd":6400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09333_311bcce4b0414ebca419a95161587fe6.jpg","url":"https://juinternational.com/products/lan009"},{"handle":"lan010","title":"LAN010","categories":["lan-ho-diep-1"],"priceVnd":7000000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09366_a8d33388ba07407fa6ffc3798d2ad2b8.jpg","url":"https://juinternational.com/products/lan010"},{"handle":"lan011","title":"LAN011","categories":["lan-ho-diep-1"],"priceVnd":7700000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09359_998f56b07446458089c522914eae1183.jpg","url":"https://juinternational.com/products/lan011"},{"handle":"lan012","title":"LAN012","categories":["lan-ho-diep-1"],"priceVnd":7500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09342_6ca8d04402124eafa9f8883d71df6e90.jpg","url":"https://juinternational.com/products/lan012"},{"handle":"lan013","title":"LAN013","categories":["lan-ho-diep-1"],"priceVnd":7900000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09447_65b27b295ab54e918e7554f09e30942d.jpg","url":"https://juinternational.com/products/lan013"},{"handle":"lan014","title":"LAN014","categories":["lan-ho-diep-1"],"priceVnd":2200000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09438_36a873f4df354288a7f43b31c23ffe4c.jpg","url":"https://juinternational.com/products/lan014"},{"handle":"lan015","title":"LAN015","categories":["lan-ho-diep-1"],"priceVnd":4100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09429_3edda48222d9421f8e21dd051617f681.jpg","url":"https://juinternational.com/products/lan015"},{"handle":"lan016","title":"LAN016","categories":["lan-ho-diep-1"],"priceVnd":6400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09186_eba2428f4e1f48c099274c05c6fb8e44.jpg","url":"https://juinternational.com/products/lan016"},{"handle":"lan017","title":"LAN017","categories":["lan-ho-diep-1"],"priceVnd":2500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09425_e06bebf132e34be58f5bc9d01b2cba16.jpg","url":"https://juinternational.com/products/lan017"},{"handle":"lan018","title":"LAN018","categories":["lan-ho-diep-1"],"priceVnd":770000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09416_70e35f98eec748a7b723ae85f770ff21.jpg","url":"https://juinternational.com/products/lan018"},{"handle":"lan019","title":"LAN019","categories":["lan-ho-diep-1"],"priceVnd":8200000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09560_bb4e9a9a3a98404dace5bdd1821bb053.jpg","url":"https://juinternational.com/products/lan019"},{"handle":"lan020","title":"LAN020","categories":["lan-ho-diep-1"],"priceVnd":2400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09570_0b7b4463d5c7447086791e361d77ec5c.jpg","url":"https://juinternational.com/products/lan020"},{"handle":"lan021","title":"LAN021","categories":["lan-ho-diep-1"],"priceVnd":1300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09409_85f7a0e39087485bae52fd846d37b9de.jpg","url":"https://juinternational.com/products/lan021"},{"handle":"lan022-1","title":"LAN022","categories":["lan-ho-diep-1"],"priceVnd":6500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09647_47c4686352e547eba99dcd1d043faed8.jpg","url":"https://juinternational.com/products/lan022-1"},{"handle":"lan023-1","title":"LAN023","categories":["lan-ho-diep-1"],"priceVnd":6500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09626_7386c268c21c457c85d1cbf90688032a.jpg","url":"https://juinternational.com/products/lan023-1"},{"handle":"lan024","title":"LAN024","categories":["lan-ho-diep-1"],"priceVnd":5100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09592_21dc628a816c4cceb48845a56ee33cbe.jpg","url":"https://juinternational.com/products/lan024"},{"handle":"lan025","title":"LAN025","categories":["lan-ho-diep-1"],"priceVnd":3600000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09686_51b13e64222d4fb7b42fafeeef8ec4e0.jpg","url":"https://juinternational.com/products/lan025"},{"handle":"lan026","title":"LAN026","categories":["lan-ho-diep-1"],"priceVnd":3400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09672_3f8de90393104d4eacc28a9228b83a41.jpg","url":"https://juinternational.com/products/lan026"},{"handle":"lan027","title":"LAN027","categories":["lan-ho-diep-1"],"priceVnd":6800000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05961_76b8d2e3b1f949b894c0fcb1ca11672b.jpg","url":"https://juinternational.com/products/lan027"},{"handle":"lan028","title":"LAN028","categories":["lan-ho-diep-1"],"priceVnd":1300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09722_09de8fad2bf04d2eabb5dc8ff76e697e.jpg","url":"https://juinternational.com/products/lan028"},{"handle":"lan022","title":"LAN029","categories":["lan-ho-diep-1"],"priceVnd":4000000,"image":"https://cdn.hstatic.net/products/200000933631/9_252b624e30d1401682f9311fb264a34f.jpg","url":"https://juinternational.com/products/lan022"},{"handle":"lan023","title":"LAN030","categories":["lan-ho-diep-1"],"priceVnd":12600000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09304_c87a3a4c24e043dfb25c28c202f6b6b2.jpg","url":"https://juinternational.com/products/lan023"},{"handle":"bo004","title":"BO004","categories":["hoa-bo"],"priceVnd":1500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08440__1__b5480b871eda498f84c752a8b0e56e02.jpg","url":"https://juinternational.com/products/bo004"},{"handle":"bo005","title":"BO005","categories":["hoa-bo","hoa-valentine"],"priceVnd":3600000,"image":"https://cdn.hstatic.net/products/200000933631/dsc08534__1__091557c4962e4bc8aba312543233c6f7.jpg","url":"https://juinternational.com/products/bo005"},{"handle":"bo007","title":"BO007","categories":["hoa-bo"],"priceVnd":5050000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06408_08a28779743f4d7a94c267dbaf7a1825.jpg","url":"https://juinternational.com/products/bo007"},{"handle":"bo009","title":"BO009","categories":["hoa-bo","hoa-valentine"],"priceVnd":3300000,"image":"https://cdn.hstatic.net/products/200000933631/img_9716_abd9249f8c614eb39cb5fa11e11f35c7.jpg","url":"https://juinternational.com/products/bo009"},{"handle":"bo010","title":"BO010","categories":["hoa-bo","hoa-valentine"],"priceVnd":1750000,"image":"https://cdn.hstatic.net/products/200000933631/571691413_122168433224781635_5014308964238134904_n_4c45eea9cb29406e969a0e23bf5fe2e9.jpg","url":"https://juinternational.com/products/bo010"},{"handle":"bo011","title":"BO011","categories":["hoa-bo","hoa-valentine"],"priceVnd":1017000,"image":"https://cdn.hstatic.net/products/200000933631/566246158_122167929746781635_2646946498308679436_n_6cd693c9bf614f96a3ea1511d9c4f973.jpg","url":"https://juinternational.com/products/bo011"},{"handle":"bo012","title":"BO012","categories":["hoa-bo","hoa-valentine"],"priceVnd":3000000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05792_2d205733b6de472ea15f2bd5c1138000.jpg","url":"https://juinternational.com/products/bo012"},{"handle":"bo013","title":"BO013","categories":["hoa-bo","hoa-valentine"],"priceVnd":2070000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05641_d962b01169eb4db2af56684b3b7517bd.jpg","url":"https://juinternational.com/products/bo013"},{"handle":"bo014","title":"BO014","categories":["hoa-bo","hoa-valentine"],"priceVnd":1425000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05608_4f6676cdca9a48b3bc9049d1ee18c735.jpg","url":"https://juinternational.com/products/bo014"},{"handle":"bo015","title":"BO015","categories":["hoa-bo","hoa-valentine"],"priceVnd":2350000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05653_877e5e2e66d64c02ae1d6371b686f200.jpg","url":"https://juinternational.com/products/bo015"},{"handle":"bo016","title":"BO016","categories":["hoa-bo","hoa-valentine"],"priceVnd":4202500,"image":"https://cdn.hstatic.net/products/200000933631/img_9775_bf49d7f5bc0d4703a2946e9a018ca1ee.jpg","url":"https://juinternational.com/products/bo016"},{"handle":"bo017","title":"BO017","categories":["hoa-bo","hoa-valentine"],"priceVnd":3350000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04391_6a3c19cc37c9487fb41b1cb36e7c2ec4.jpg","url":"https://juinternational.com/products/bo017"},{"handle":"bo018","title":"BO018","categories":["hoa-bo","hoa-valentine"],"priceVnd":2100000,"image":"https://cdn.hstatic.net/products/200000933631/z7115603289438_5cda5b27a6929e46b7757eab68ee0b64_cef5e168c8c44f3e8cde47941171f332.jpg","url":"https://juinternational.com/products/bo018"},{"handle":"bo019","title":"BO019","categories":["hoa-bo","hoa-valentine"],"priceVnd":5737500,"image":"https://cdn.hstatic.net/products/200000933631/dsc05667_8ba682e831f1478ebdae9f1edca0f16c.jpg","url":"https://juinternational.com/products/bo019"},{"handle":"bo020","title":"BO020","categories":["hoa-bo","hoa-valentine"],"priceVnd":2625000,"image":"https://cdn.hstatic.net/products/200000933631/img_9833_14690ad7c90d4cfcafe4a74b9f455f58.jpg","url":"https://juinternational.com/products/bo020"},{"handle":"bo021","title":"BO021","categories":["hoa-bo","hoa-valentine"],"priceVnd":1863000,"image":"https://cdn.hstatic.net/products/200000933631/z7115603329324_fd876286365a66d1b8c7e01499c05da4_06a255f6a95a4b26bbba175c6426d1c0.jpg","url":"https://juinternational.com/products/bo021"},{"handle":"bo022","title":"BO022","categories":["hoa-bo","hoa-valentine"],"priceVnd":3900000,"image":"https://cdn.hstatic.net/products/200000933631/z7115603425523_34ea96825d8062e724a576ae5a340f61_bd36d3f5e4f04fc7b4c7e9f1618e6374.jpg","url":"https://juinternational.com/products/bo022"},{"handle":"bo023","title":"BO023","categories":["hoa-bo","hoa-valentine"],"priceVnd":2950000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05392_de4458f2166047aa89f129d902c5916b.jpg","url":"https://juinternational.com/products/bo023"},{"handle":"bo024","title":"BO024","categories":["hoa-bo","hoa-valentine"],"priceVnd":950000,"image":"https://cdn.hstatic.net/products/200000933631/577575024_122172047726781635_1330034473920104463_n_ddcf4554b4ce490e80faa7c163459dc2.jpg","url":"https://juinternational.com/products/bo024"},{"handle":"bo025","title":"BO025","categories":["hoa-bo","hoa-valentine"],"priceVnd":4275000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04943_0960cb2774434cd2b1c327cfa8a0c884.jpg","url":"https://juinternational.com/products/bo025"},{"handle":"bo026","title":"BO026","categories":["hoa-bo","hoa-valentine"],"priceVnd":4675000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04854_c0a2d9fa50ba48d58a4be946f179e4ed.jpg","url":"https://juinternational.com/products/bo026"},{"handle":"bo027","title":"BO027","categories":["hoa-bo","hoa-valentine"],"priceVnd":3800000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04476_1b914a629d1948948de1a67480796da5.jpg","url":"https://juinternational.com/products/bo027"},{"handle":"bo028","title":"BO028","categories":["hoa-bo","hoa-valentine"],"priceVnd":2850000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04740_2_ed19e6d057d1457bbdafdba1b34078f2.jpg","url":"https://juinternational.com/products/bo028"},{"handle":"bo029","title":"BO029","categories":["hoa-bo","hoa-valentine"],"priceVnd":3500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04689_2098ca92b1d14ac997f78397dc0c37e5.jpg","url":"https://juinternational.com/products/bo029"},{"handle":"bo030","title":"BO030","categories":["hoa-bo","hoa-valentine"],"priceVnd":2210000,"image":"https://cdn.hstatic.net/products/200000933631/dsc01499_f5a978c4d8b84143b99e957ce72744c6.jpg","url":"https://juinternational.com/products/bo030"},{"handle":"bo031","title":"BO031","categories":["hoa-bo","hoa-valentine"],"priceVnd":4600000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04977_9806e969d9be4e6496f3fdd55627ea0e.jpg","url":"https://juinternational.com/products/bo031"},{"handle":"mica002","title":"MICA002","categories":["hop-hoa-mica"],"priceVnd":1750000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6863181242019_2b66e77e6f444102e7f190a42878bf88_258677e294554d959692aecd595689ea.jpg","url":"https://juinternational.com/products/mica002"},{"handle":"mica003","title":"MICA003","categories":["hop-hoa-mica"],"priceVnd":2110000,"image":"https://cdn.hstatic.net/products/200000933631/gen-h-z6863482974726_63a7c45f0f856a3ac2f4917120b825b5_f74513e63e8040309aef060d5a4db7f5.jpg","url":"https://juinternational.com/products/mica003"},{"handle":"mica006","title":"MICA006","categories":["hop-hoa-mica"],"priceVnd":3680000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04895_d794ee39c4454fa5b3fb57ef5f526bc5.jpg","url":"https://juinternational.com/products/mica006"},{"handle":"gio001","title":"GIO001","categories":["gio-hoa"],"priceVnd":2220000,"image":"https://cdn.hstatic.net/products/200000933631/2a7f8cea72dafb84a2cb_6e7fbcbf6b10427c8782ef1868087383.jpg","url":"https://juinternational.com/products/gio001"},{"handle":"chau006","title":"CHAU006","categories":["chau-hoa"],"priceVnd":5605000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05199_3ede5cb60ada40b0b6ea8325ffefa6b2.jpg","url":"https://juinternational.com/products/chau006"},{"handle":"chau010","title":"CHAU010","categories":["chau-hoa"],"priceVnd":4705000,"image":"https://cdn.hstatic.net/products/200000933631/b_n_sao_c_a_dsc05240_2667db6ddc3b4c6ca74e91eece4c4817.jpg","url":"https://juinternational.com/products/chau010"},{"handle":"hoa-chu-j","title":"HOA CHỮ J","categories":["hoa-chu"],"priceVnd":3645000,"image":"https://cdn.hstatic.net/products/200000933631/dsc03611_fba853333d3f4023b9b945775c3fc574.jpg","url":"https://juinternational.com/products/hoa-chu-j"},{"handle":"xmas001","title":"XMAS001","categories":["san-pham-giang-sinh"],"priceVnd":555000,"image":"https://cdn.hstatic.net/products/200000933631/579640114_122173192310781635_8374526441854497410_n_8ba8105ac2594351810f0d502101ef8b.jpg","url":"https://juinternational.com/products/xmas001"},{"handle":"xmas002","title":"XMAS002","categories":["san-pham-giang-sinh"],"priceVnd":630000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06987_885c12b2c7a740debe67cb783aad9200.jpg","url":"https://juinternational.com/products/xmas002"},{"handle":"xmas003","title":"XMAS003","categories":["san-pham-giang-sinh"],"priceVnd":800000,"image":"https://cdn.hstatic.net/products/200000933631/dsc06969_4fc5af4d1fa04468841f29a5c683f2a4.jpg","url":"https://juinternational.com/products/xmas003"},{"handle":"xmas004","title":"XMAS004","categories":["san-pham-giang-sinh"],"priceVnd":815000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07087_201ee24919c644e791313a861976f86d.jpg","url":"https://juinternational.com/products/xmas004"},{"handle":"xmas005","title":"XMAS005","categories":["san-pham-giang-sinh"],"priceVnd":650000,"image":"https://cdn.hstatic.net/products/200000933631/579790815_122173192328781635_8941749957407959007_n_5a14b0e6136e46ebbfd5b20a2f8e3994.jpg","url":"https://juinternational.com/products/xmas005"},{"handle":"xmas006","title":"XMAS006","categories":["san-pham-giang-sinh"],"priceVnd":3180000,"image":"https://cdn.hstatic.net/products/200000933631/579360051_122173192226781635_8979645754957506276_n_f29f64658ca242b98e0fe2f1936f8c88.jpg","url":"https://juinternational.com/products/xmas006"},{"handle":"xmas008","title":"XMAS007","categories":["san-pham-giang-sinh"],"priceVnd":3720000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07108_82670d013c0e481d96e68514b32bb950.jpg","url":"https://juinternational.com/products/xmas008"},{"handle":"xmas009","title":"XMAS008","categories":["san-pham-giang-sinh"],"priceVnd":3880000,"image":"https://cdn.hstatic.net/products/200000933631/hoa_y_u_th__ng__1080_x_1080_px_-3_a3dcc473c5f84e13a40802453d64dd67.jpg","url":"https://juinternational.com/products/xmas009"},{"handle":"xmas009-1","title":"XMAS009","categories":["san-pham-giang-sinh"],"priceVnd":7190000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07194_e8562d8fe6314e45ba1e648e3cf59053.jpg","url":"https://juinternational.com/products/xmas009-1"},{"handle":"xmas010","title":"XMAS010","categories":["san-pham-giang-sinh"],"priceVnd":6207500,"image":"https://cdn.hstatic.net/products/200000933631/dsc07210_27a800d23d3e48c3b3629f57011a10da.jpg","url":"https://juinternational.com/products/xmas010"},{"handle":"xmas011","title":"XMAS011","categories":["san-pham-giang-sinh"],"priceVnd":3672500,"image":"https://cdn.hstatic.net/products/200000933631/dsc07153_45b059ec4d0747dea92013cab83aea28.jpg","url":"https://juinternational.com/products/xmas011"},{"handle":"xmas012","title":"XMAS012","categories":["san-pham-giang-sinh"],"priceVnd":1804000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07220_b1452ddb3acf48eeb2f9677178d2295d.jpg","url":"https://juinternational.com/products/xmas012"},{"handle":"xmas013","title":"XMAS013","categories":["san-pham-giang-sinh"],"priceVnd":2612500,"image":"https://cdn.hstatic.net/products/200000933631/dsc07189_37b0bc670c0b476593e276bdc8606f99.jpg","url":"https://juinternational.com/products/xmas013"},{"handle":"xmas014","title":"XMAS014","categories":["san-pham-giang-sinh"],"priceVnd":3105000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07234_0049f99a00ef4bcbb82617d9dacf1abd.jpg","url":"https://juinternational.com/products/xmas014"},{"handle":"xmas015","title":"XMAS015","categories":["san-pham-giang-sinh"],"priceVnd":2780000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07360_02f06617213f4361a1143cda2eb00bf7.jpg","url":"https://juinternational.com/products/xmas015"},{"handle":"xmas016","title":"XMAS016","categories":["san-pham-giang-sinh"],"priceVnd":1950000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07333_ca6f8f40dc59436ebb40774cf3e21a80.jpg","url":"https://juinternational.com/products/xmas016"},{"handle":"xmas017","title":"XMAS017","categories":["san-pham-giang-sinh"],"priceVnd":2400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07344_d453d61142414b09b89d0b6e13afcfaa.jpg","url":"https://juinternational.com/products/xmas017"},{"handle":"xmas018","title":"XMAS018","categories":["san-pham-giang-sinh"],"priceVnd":1930000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07309_9b8d78ec957c4f468167c970c674086c.jpg","url":"https://juinternational.com/products/xmas018"},{"handle":"xmas019","title":"XMAS019","categories":["san-pham-giang-sinh"],"priceVnd":2710000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07167_e1dac232219f423cb2c0abc6043a55b0.jpg","url":"https://juinternational.com/products/xmas019"},{"handle":"xmas020","title":"XMAS020","categories":["san-pham-giang-sinh"],"priceVnd":2150000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07182_89cb7205b7cc4e6fbbb42675ec4d12f6.jpg","url":"https://juinternational.com/products/xmas020"},{"handle":"xmas021","title":"XMAS021","categories":["san-pham-giang-sinh"],"priceVnd":2480000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07237_f5613965cdb74715860e7ce74b545e7f.jpg","url":"https://juinternational.com/products/xmas021"},{"handle":"xmas022","title":"XMAS022","categories":["san-pham-giang-sinh"],"priceVnd":4155000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07355_72c3905a38c14549b81a06fd60d18f24.jpg","url":"https://juinternational.com/products/xmas022"},{"handle":"xmas023","title":"XMAS023","categories":["san-pham-giang-sinh"],"priceVnd":2800000,"image":"https://cdn.hstatic.net/products/200000933631/img_2164_33b2395f4a95409f8b360fddfe6e4c27.jpg","url":"https://juinternational.com/products/xmas023"},{"handle":"xmas024","title":"XMAS024","categories":["san-pham-giang-sinh"],"priceVnd":3400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07351_588c38e203ea4ddc8edccad923a20f71.jpg","url":"https://juinternational.com/products/xmas024"},{"handle":"xmaso25","title":"XMAS025","categories":["san-pham-giang-sinh"],"priceVnd":1940000,"image":"https://cdn.hstatic.net/products/200000933631/dsc07666_87571102eb0a4b78bd3fd220023a491b.jpg","url":"https://juinternational.com/products/xmaso25"},{"handle":"bo008-1","title":"BO008","categories":["hoa-valentine"],"priceVnd":2100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05834_a8b7c6e54ba94963a8d9c21ed27e0f1f.jpg","url":"https://juinternational.com/products/bo008-1"},{"handle":"bo032","title":"BO032","categories":["hoa-valentine"],"priceVnd":2195000,"image":"https://cdn.hstatic.net/products/200000933631/dsc05040_7811d6ba327c42d9b3b52c97c3251ca8.jpg","url":"https://juinternational.com/products/bo032"},{"handle":"bo033","title":"BO033","categories":["hoa-valentine"],"priceVnd":4500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04049_768ded5145ec4475949e4b5b72278aa6.jpg","url":"https://juinternational.com/products/bo033"},{"handle":"bo034","title":"BO034","categories":["hoa-valentine"],"priceVnd":2000000,"image":"https://cdn.hstatic.net/products/200000933631/561537059_122166447680781635_330950257594841960_n_348b434c3e1b42ab988a3d5901f71fc6.jpg","url":"https://juinternational.com/products/bo034"},{"handle":"bo035","title":"BO035","categories":["hoa-valentine"],"priceVnd":2090000,"image":"https://cdn.hstatic.net/products/200000933631/dsc03471_27bce9230afa48d78cde803219fead77.jpg","url":"https://juinternational.com/products/bo035"},{"handle":"bo036","title":"BO036","categories":["hoa-valentine"],"priceVnd":3050000,"image":"https://cdn.hstatic.net/products/200000933631/dsc04335_f72d63156f884e9bb91b62bca0d3d4cb.jpg","url":"https://juinternational.com/products/bo036"},{"handle":"tet001","title":"TET001","categories":["hoa-tet"],"priceVnd":5300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09740_6fe0f135e9bf42c2b612a857ac6598b1.jpg","url":"https://juinternational.com/products/tet001"},{"handle":"tet002","title":"TET002","categories":["hoa-tet"],"priceVnd":6100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09734_3b4fd543a83f4212a4d9b8357a84fc63.jpg","url":"https://juinternational.com/products/tet002"},{"handle":"tet003","title":"TET003","categories":["hoa-tet"],"priceVnd":5300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09728_ad201016a1914ccd9b4cf807354f23c0.jpg","url":"https://juinternational.com/products/tet003"},{"handle":"tet004","title":"TET004","categories":["hoa-tet"],"priceVnd":5200000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09794_d1af28fe971c4cd299c40d2debc529e2.jpg","url":"https://juinternational.com/products/tet004"},{"handle":"tet005","title":"TET005","categories":["hoa-tet"],"priceVnd":6300000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09787_71ace57bbc6c43e2b5cf10412180d23c.jpg","url":"https://juinternational.com/products/tet005"},{"handle":"tet006","title":"TET006","categories":["hoa-tet"],"priceVnd":4100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09778_3a5178239f8341db8f1e3cd4bc2c6e01.jpg","url":"https://juinternational.com/products/tet006"},{"handle":"tet007","title":"TET007","categories":["hoa-tet"],"priceVnd":5900000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09761_21cb399ec19548c1a8b4712a355f7929.jpg","url":"https://juinternational.com/products/tet007"},{"handle":"tet008","title":"TET008","categories":["hoa-tet"],"priceVnd":8700000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09800_7335420d2e324a60ab55b83c98ebc0bd.jpg","url":"https://juinternational.com/products/tet008"},{"handle":"tet009","title":"TET009","categories":["hoa-tet"],"priceVnd":7200000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09809_61093f3c3e274fc698ab1b30069b1b6d.jpg","url":"https://juinternational.com/products/tet009"},{"handle":"tet010","title":"TET010","categories":["hoa-tet"],"priceVnd":5500000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09815_dab2f9fa232649c9b8b19962ad75d5f4.jpg","url":"https://juinternational.com/products/tet010"},{"handle":"tet011","title":"TET011","categories":["hoa-tet"],"priceVnd":8400000,"image":"https://cdn.hstatic.net/products/200000933631/dsc00034_213d7bd29013400e850fc3d64f751cf1.jpg","url":"https://juinternational.com/products/tet011"},{"handle":"tet012","title":"TET012","categories":["hoa-tet"],"priceVnd":6600000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09932_a63c5b3914334ea5a774fd9bbf897a96.jpg","url":"https://juinternational.com/products/tet012"},{"handle":"tet013","title":"TET013","categories":["hoa-tet"],"priceVnd":3800000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09955_714d127c9cc94610aa23ffebd07dd6ee.jpg","url":"https://juinternational.com/products/tet013"},{"handle":"tet014","title":"TET014","categories":["hoa-tet"],"priceVnd":5100000,"image":"https://cdn.hstatic.net/products/200000933631/dsc09944_46277e9aa6d44611966154bb95464496.jpg","url":"https://juinternational.com/products/tet014"}];

const CATEGORY_LABELS: Record<string, string> = {
  'hoa-sinh-nhat': 'Hoa Sinh Nhật',
  'hoa-cuoi': 'Hoa Cưới Độc Bản',
  'hoa-khai-truong': 'Hoa Khai Trương',
  'hoa-chuc-mung': 'Hoa Chúc Mừng',
  'lan-ho-diep-1': 'Lan Hồ Điệp Cao Cấp',
  'hoa-bo': 'Bó Hoa Nghệ Thuật',
  'hop-hoa-mica': 'Hộp Hoa Mica',
  'gio-hoa': 'Giỏ Hoa Thiết Kế',
  'chau-hoa': 'Chậu Hoa Để Bàn',
  'hoa-chu': 'Hoa Chữ Thiết Kế',
  'san-pham-giang-sinh': 'Hoa Giáng Sinh',
  'hoa-valentine': 'Hoa Valentine & Tình Yêu',
  'hoa-tet': 'Hoa Tết Cao Cấp',
};

function formatPrice(vnd: number): string {
  if (!vnd || vnd <= 0) return 'Liên hệ báo giá';
  return `${vnd.toLocaleString('vi-VN')}đ`;
}

function isProductInStock(p: Product): boolean {
  const outList = (process.env.OUT_OF_STOCK_IDS || '')
    .toLowerCase()
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (outList.includes(p.handle.toLowerCase()) || outList.includes(p.title.toLowerCase())) {
    return false;
  }
  return true;
}

function findSameTierAlternatives(target: Product, limit = 3): Product[] {
  const available = CATALOG.filter((p) => p.handle !== target.handle && isProductInStock(p));
  return available
    .sort((a, b) => {
      const diffA = Math.abs(a.priceVnd - target.priceVnd);
      const diffB = Math.abs(b.priceVnd - target.priceVnd);
      const shareCatA = a.categories.some((c) => target.categories.includes(c)) ? -500000 : 0;
      const shareCatB = b.categories.some((c) => target.categories.includes(c)) ? -500000 : 0;
      return diffA + shareCatA - (diffB + shareCatB);
    })
    .slice(0, limit);
}

function buildCompactCatalogSummary(): string {
  const inStock = CATALOG.filter(isProductInStock);
  return inStock
    .slice(0, 80)
    .map((p) => `${p.handle}|${p.title}|${p.categories.join(',')}|${p.priceVnd}`)
    .join('\n');
}

async function fetchImageAsBase64(url: string): Promise<{ mimeType: string; data: string } | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const mimeType = res.headers.get('content-type') || 'image/jpeg';
    const buf = Buffer.from(await res.arrayBuffer());
    return { mimeType, data: buf.toString('base64') };
  } catch {
    return null;
  }
}

interface GeminiConsultantResult {
  replyText: string;
  suggestedHandles?: string[];
  orderExtracted?: {
    customerPhone?: string;
    flowerName?: string;
    deliveryTime?: string;
    deliveryAddress?: string;
    cardMessage?: string;
    note?: string;
  } | null;
}

/**
 * Gọi Gemini 2.5 Flash (hỗ trợ cả văn bản + nhìn ảnh khách gửi)
 */
async function askGeminiConsultant(
  incomingText: string,
  imageUrl?: string
): Promise<GeminiConsultantResult | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const systemPrompt = `Bạn là nhân viên tư vấn hoa cao cấp của tiệm hoa **JU et Saigon** (31 Nguyễn Trãi, Q.1, TP.HCM — website: https://juinternational.com/).
Phong cách nói chuyện:
- Xưng "em", gọi khách là "anh/chị", giọng điệu nhẹ nhàng, tinh tế, tự nhiên như người thật nhắn tin (KHÔNG cứng nhắc như chatbot, KHÔNG lặp lại câu chào dài dòng nếu khách đang hỏi thẳng vào vấn đề).
- Nếu khách gửi ẢNH bó hoa/giỏ hoa: hãy nhận xét tinh tế về kiểu dáng/tông màu/loài hoa trong ảnh, báo tầm giá phù hợp dựa trên kho sản phẩm của tiệm (hoặc hỏi thêm kích thước/ngân sách nếu ảnh là mẫu thiết kế riêng) và chọn 2-3 mẫu tương đồng nhất từ danh sách kho.
- Nếu khách hỏi theo dịp (sinh nhật, cưới, khai trương, valentine, lan hồ điệp, hộp mica, tết...) hoặc ngân sách: tư vấn ngắn gọn, hỏi thêm 1 ý tự nhiên (tặng ai / tông màu / giờ giao) và chọn 2-4 mã handle phù hợp nhất trong kho.
- Nếu khách gửi Số Điện Thoại để chốt đơn: xác nhận giữ đơn ấm áp, nhắc lại tóm tắt thông tin và điền đầy đủ vào trường orderExtracted.

BẢNG GIÁ CHUẨN 2025 CỦA JU ET SAIGON (Dùng để báo giá chính xác khi khách hỏi theo loài hoa/số cành hoặc gửi ảnh):
[Bó Hoa Cơ Bản] Bó 10 hoa hồng: 1.450.000đ (Lễ: 2.146.000đ)
[Bó Hoa Cơ Bản] Bó 15 hoa hồng: 1.610.000đ (Lễ: 2.382.800đ)
[Bó Hoa Cơ Bản] Bó 20 hoa hồng: 2.875.000đ (Lễ: 4.255.000đ)
[Bó Hoa Cơ Bản] Bó 10 hoa tulip: 950.000đ (Lễ: 1.406.000đ)
[Bó Hoa Cơ Bản] Bó 15 hoa tulip: 1.425.000đ (Lễ: 2.109.000đ)
[Bó Hoa Cơ Bản] Bó 20 hoa tulip: 1.900.000đ (Lễ: 2.812.000đ)
[Bó Hoa Cơ Bản] Bó 25 hoa tulip: 2.375.000đ (Lễ: 3.515.000đ)
[Bó Hoa Cơ Bản] Bó 30 hoa tulip: 2.850.000đ (Lễ: 4.218.000đ)
[Bó Hoa Cơ Bản] Bó 40 hoa tulip: 3.800.000đ (Lễ: 5.624.000đ)
[Bó Hoa Cơ Bản] Bó 5 Tú cầu: 1.287.500đ (Lễ: 1.857.500đ)
[Bó Hoa Cơ Bản] Bó 10 Tú cầu: 2.475.000đ (Lễ: 3.615.000đ)
[Bó Hoa Cơ Bản] Bó 15 Tú cầu: 3.662.500đ (Lễ: 5.372.500đ)
[Hoa Tulip] bó 40 cành tulip: 4.200.000đ (Lễ: 4.666.667đ)
[Hoa Tulip] bó 20 tulip: 2.280.000đ (Lễ: 2.533.333đ)
[Hoa Tulip] Bó 40 tulip: 3.800.000đ (Lễ: 4.222.222đ)
[Hoa Tulip] Bó 8 tulip: 912.000đ (Lễ: 1.013.333đ)
[Hoa Tulip] Bó  12 hoa  tulip: 1.368.000đ (Lễ: 1.520.000đ)
[Hoa Tulip] Hộp 27 hoa tulip: 4.208.000đ (Lễ: 4.675.556đ)
[Hoa Tulip] Bó tulip 10 cành: 1.110.000đ (Lễ: 1.233.333đ)
[Hoa Tulip] Bó 30 tulip: 3.420.000đ (Lễ: 3.800.000đ)
[Hoa Tulip] Hộp 27 tulip tím: 4.220.000đ (Lễ: 4.688.889đ)
[Hoa Tulip] Bó 10 hoa tulip nhuộm xanh: 950.000đ (Lễ: 1.055.556đ)
[Hoa Tulip] 10 Tulip, Voan, 10 Hồng Môn (9k): 1.620.000đ (Lễ: 1.800.000đ)
[Hoa Tulip] 15 tím nhạt x 15 tím đậm: 3.150.000đ (Lễ: 3.500.000đ)
[Hoa Tulip] 15 cành Tulip: 1.710.000đ (Lễ: 1.900.000đ)
[Hoa Tulip] 20 cành Cotton Sky: 1.750.000đ (Lễ: 1.944.444đ)
[Hoa Tulip] 15 hồng nhạt + 15 hồng đậm: 2.550.000đ (Lễ: 2.833.333đ)
[Hoa Tulip] 40 Tulip Trắng: 3.960.000đ (Lễ: 4.400.000đ)
[Hoa Tulip] 20 Tulip, Voan, 10 Rum: 2.725.000đ (Lễ: 3.027.778đ)
[Hoa 8/3] 10 Hoa hồng Ecu đỏ: 1.450.000đ
[Hoa 8/3] 15 Hoa hồng Ecu đỏ: 2.175.000đ
[Hoa 8/3] 20 Hoa hồng Ecu đỏ: 2.900.000đ
[Hoa 8/3] 30 Hoa hồng Ecu đỏ: 4.350.000đ
[Hoa 8/3] 40 Hoa hồng Ecu đỏ: 5.800.000đ
[Hoa 8/3] 10 Hoa hồng Ecu Christa: 1.200.000đ
[Hoa 8/3] 15 Hoa hồng Ecu Christa: 1.800.000đ
[Hoa 8/3] 20 Hoa hồng Ecu Christa: 2.400.000đ
[Hoa 8/3] 30 Hoa hồng Ecu Christa: 3.600.000đ
[Hoa 8/3] 40 Hoa hồng Ecu Christa: 4.800.000đ
[Hoa 8/3] 10 Hoa hồng Ecu Cotton Candy: 1.200.000đ
[Hoa 8/3] 15 Hoa hồng Ecu Cotton Candy: 1.800.000đ
[Hoa 8/3] 20 Hoa hồng Ecu Cotton Candy: 2.400.000đ
[Hoa 8/3] 30 Hoa hồng Ecu Cotton Candy: 3.600.000đ
[Hoa 8/3] 10 hồng Ecu mother: 770.000đ
[Hoa 8/3] 15 hồng Ecu mother: 1.650.000đ
[Hoa 8/3] 20 hồng Ecu mother: 2.200.000đ
[Hoa 8/3] 30 hồng Ecu mother: 3.300.000đ
[Hoa 8/3] 5 hoa Peony: 1.875.000đ
[Hoa 8/3] 10 hoa Peony: 3.750.000đ
[Hoa 8/3] 15 hoa Peony: 5.625.000đ
[Hoa 8/3] 10 hoa tulip: 900.000đ
[Hoa 8/3] 15 hoa tulip: 1.350.000đ
[Hoa 8/3] 20 hoa tulip: 1.800.000đ
[Hoa 8/3] 30 hoa tulip: 2.700.000đ
[Hoa 8/3] 40 hoa tulip: 3.600.000đ
[Hoa 8/3] 5 cẩm tú cầu: 2.000.000đ
[Hoa 8/3] 10 cẩm tú cầu: 4.000.000đ
[Hoa 8/3] 15 cẩm tú cầu: 6.000.000đ
[Hoa 8/3] 20 cẩm tú cầu: 8.000.000đ
[Hoa Valentine] 50 Cành Candy Cotton + 1 Lan: 5.737.500đ (Lễ: 6.375.000đ)
[Hoa Valentine] king hồng,7 christa, 6 bỉ ngạn, 3 ctc: 2.755.000đ (Lễ: 3.061.111đ)
[Hoa Valentine] 10 ctc, 10 cc: 3.450.000đ (Lễ: 3.833.333đ)
[Hoa Valentine] 10 hồng ohara trắng, xịt hồng 1 mẫu đơn, 2 cành lan trắng xịt hồng, 1 cành địa lan hồng niuzilan, 5 cẩm chướng, 5 bỉ ngạn hồng, 1 bó cỏ cánh giáng, salix, lá hoàng kim.: 7.230.000đ (Lễ: 8.033.333đ)
[Hoa Valentine] Phi yến 1 bó, tú cầu hồng Đà Lạt 5 cành, tú cầu lolipo 2 cành, lá trái tim 1, dền rủ hồng 1 bó: 2.195.000đ (Lễ: 2.438.889đ)
[Hoa Valentine] 2 cúc mẫu đơn, 8 ctc, 1 bó cát tường, 20 cành cẩm chướng, 2 địa lan, 1 bó tuyết mai lá: 5.600.000đ (Lễ: 6.222.222đ)
[Hoa Valentine] Chậu 41 hoa hồng mix gỗ và 2 lá angel heart: 5.602.500đ (Lễ: 6.225.000đ)
[Hoa Valentine] 20 shimmer, 20 moab: 3.950.000đ (Lễ: 4.388.889đ)
[Hoa Valentine] Bó 41 hoa hồng mix gỗ: 4.702.500đ (Lễ: 5.225.000đ)
[Hoa Valentine] 6 ctc, 2 địa lan,  1 bó ct cánh đơn, cmd 2, 10 cẩm chướng HL, tuyết mai 1 bó, chuỗi ngọc trắng, 1 lá môn: 4.935.000đ (Lễ: 5.483.333đ)
[Hoa Valentine] 20 hồng  ecu, 1 ctc  trắngg: 2.300.000đ (Lễ: 2.555.556đ)
[Hoa Valentine] Cẩm Tú cầu 15 hoa: 5.725.000đ (Lễ: 6.361.111đ)
[Hoa Valentine] 15 bông ecuador, ctc trắng, lan hồ điệp mix cùng salix: 3.900.000đ (Lễ: 4.333.333đ)
[Hoa Valentine] Bó hoa 5 ctc maglinn, cúc gỗ: 2.125.000đ (Lễ: 2.361.111đ)
[Hoa Valentine] Bó 3 thảo đường hoàng đế, lá Tuyết Mai: 2.950.000đ (Lễ: 3.277.778đ)
[Hoa Valentine] Bó 5 tú cầu, 10 tulip: 2.087.500đ (Lễ: 2.319.444đ)
[Hoa Valentine] 10 tú cầu xanh tím, 10 tú cầu trắng: 4.500.000đ (Lễ: 5.000.000đ)
[Hoa Valentine] Bó 10 bỉ ngạn, cẩm tú cầu: 3.050.000đ (Lễ: 3.388.889đ)
[Hoa Valentine] 20 cành cẩm chướng: 975.000đ (Lễ: 1.083.333đ)
[Hoa Valentine] 10 cmc ,10 Rum,10 Tulip
20 Cc,3 San hô, bó Cát tường,3 lá trái tim
Tuyết mai,Salix 3 cành,dây nho: 4.905.000đ (Lễ: 5.450.000đ)
[Hoa Valentine] 5 cành Tú Cầu Trắng VN (62k), Christa 8 cành, Lan, Salix: 2.007.500đ (Lễ: 2.230.556đ)
[Hoa Valentine] 2 cành hồ điệp, 1 bó trúc bách hợp nâu, 1 bó cỏ cánh gián, 1 bó mao lương hồng, 10 tulip, 5 cành bỉ ngạn hồng, 1 bó lá chanh, 1 bó tuyết mai, 1 salit,15 cành cẩm chướng: 5.050.000đ (Lễ: 5.611.111đ)
[Lan Hồ Điệp] 10 Lan, 2 Chậu Cây, 3m Dây Rừng, 3 Lá Trái Tim, 2 Chậu Thuỷ Tinh Trang Trí, Dền Matcha: 6.125.000đ
[Lan Hồ Điệp] 10 Lan, 2 Chậu Cây, 3m Dây Rừng, 3 Lá Trái Tim, Dền Matcha, Salixn+Cỏ Nến Khô (100K): 5.785.000đ
[Lan Hồ Điệp] 10 lan trắng, 1 lá trái tim, 1 đuôi công, 1 hạt dưa, cỏ nến, dát vàng, đồ decor, lũa: 8.028.725đ
[Lan Hồ Điệp] 10 cành trắng, 3 lá trái tim, 1 chậu hạt dưa, 1 chậu đuôi phụng, 1 bó dền rủ, 1 cỏ nến: 5.605.000đ
[Lan Hồ Điệp] 11 cành trắng, 5kg thông ,cỏ nến, xịt: 7.875.000đ
[Lan Hồ Điệp] 4 lan, 1 trầu bà, lũa, cỏ nến, Dây rừng 3m: 3.062.500đ
[Lan Hồ Điệp] 10 trắng, 10 xanh, 1 cung đàn vàng, 1 tổ yến, 1 môn quan âm, 1 trầu bà hồng, 1 môn polly, 1 trầu bà ,cỏ nến, 8m dây rừng, 10 kg lũa miếng, 1 kg lũa cành: 13.825.000đ
[Lan Hồ Điệp] 10 hồng, 1 trầu bà, 2m dây rừng, 3kg lũa, cỏ nến, lũa đỗ uyên: 6.217.500đ
[Lan Hồ Điệp] 10 lan 3 khúc, lũa 3m, dây rừng 1 bó, dền đỏ, 1 tổ phụng: 6.337.500đ
[Lan Hồ Điệp] 6 lan hồng, 4 lan san hô, 4 khúc lũa ,1 trầu bà hồng, 2 m dây rừng cỏ nến: 5.792.500đ
[Lan Hồ Điệp] 10 lan trắng, 2 lũa đỗ quyên, 3 khúc lũa ,2m dây rừng, trầu bà 1 ,1 đui phụng: 6.997.500đ
[Lan Hồ Điệp] 10 lan vàng, 2 tổ yến, 1 hạt dưa, cỏ nến, 5m dây rừng, 1 cành lũa đỗ quyên: 8.510.000đ
[Lan Hồ Điệp] 10 lan, 4m dây rừng, 1 khúc lũa đỗ quyên, cỏ nến, 2 tổ phụng, 4 dứa Nam Mỹ: 8.722.500đ
[Lan Hồ Điệp] 2lan, 2 khúc lũa, 1 lũa đỗ quyên, 1m dây rừng cỏ nến: 1.960.000đ
[Lan Hồ Điệp] 2 lan xanh bơ, 2 lan trắng, 3 mảnh vỏ thông, 3m dây rừng, 1 ổ phụng, 1 trầu bà, 1 môn: 3.697.500đ
[Lan Hồ Điệp] 3 lan 1 lũa 2m dây rừng 1 hạt dưa: 2.215.000đ
[Lan Hồ Điệp] Một lan san hô, cỏ cánh gián: 700.000đ
[Lan Hồ Điệp] 8 cành lan 10m dây rừng: 7.395.000đ
[Lan Hồ Điệp] 4 lan san hô, 1 tổ yến ,1 cung đàn vàng ,2 khúc lũa, 2 cành lũa đỗ uyên ,2m dây rừng ,1 trầu bà ,1 lá trái tim: 3.500.000đ
[Lan Hồ Điệp] 1 lằn san hô, 1 cung đàn vàng, 1 môn quan âm, 1m dây rừng: 1.150.000đ
[Lan Hồ Điệp] 3 lan, 2 võ thông, 2m dây rừng, 1 trầu bà, 2 cây quạt cỏ nến: 3.582.000đ
[Lan Hồ Điệp] 10 trắng, 10 xanh bơ, 3 lũa hình, 4 cành lũa đỗ uyên, 3 dứa Nam Mỹ, 3 tổ yến, 1 môn quan âm, 1 môn polly, 1 trầu bà, 1 cung đàn vàng, 1 trầu bà hồng, cỏ nến.: 9.577.500đ
[Lan Hồ Điệp] 5 trắng, 1 môn polly, 2 tổ yến, 3m dây rừng, cỏ nến, 1 cây quạt: 5.905.000đ
[Lan Hồ Điệp] 4 lan san hô, 6 hồng, 1 tổ yến lớn, 3 nơ voan đỏ, cỏ nến, 1m dây rừng: 5.885.000đ
[Lan Hồ Điệp] 1 trắng, 2 xanh bơ, 10m dây thừng, 3 dứa Nam Mỹ, 1 môn Quan Âm, 1 lá trái tim, 1 cung đàn vàng, 1 quạt, 1 cỏ nến.: 4.620.500đ
[Lan Hồ Điệp] 2 trắng 2 tổ yến 1 quạt cỏ nến, 1m dây rừng: 3.185.000đ
[Lan Hồ Điệp] 4 trắng 1 lũa đõ uyên 1 lũa hình 1 dứa nam mỹ 1 lá trái tim: 3.035.000đ
[Lan Hồ Điệp] 1 lan xanh bơ, 1 lũa hình, 1 môn quan âm 1m, dây rừng: 1.122.500đ
[Lan Hồ Điệp] 10 cành lan, 5m dây rừng, 4 trầu bà batik, cỏ nến, 1 bó dền rủ xanh: 6.115.000đ
[Lan Hồ Điệp] 8 cành apolo, 2 batik, 2 parasol, 2 dương sỉ vàng, 2 ĐC lá mỏng: 5.200.000đ
[Lan Hồ Điệp] 15 cành lan trắng, 1 cây dương sỉ, 1 bó dền rũ: 6.590.000đ
[Lan Hồ Điệp] 6 cành lan cam đào, 2 dây rừng, 1 lũa, cỏ nến,2 lá tim kèm phụ kiện trang trí: 3.700.000đ
[Lan Hồ Điệp] 8cành lan trắng, 1 lũa, 4 dây rừng, 1 trầu bà, 3 lá dứa hồng, 2 cụm môn: 5.472.500đ
[Lan Hồ Điệp] 10 cành lan, cỏ nến, dây rừng, kèm phụ kiện trang trí: 3.850.000đ
[Lan Hồ Điệp] 10 cành lan, cỏ nến, dây lạc, tre, kèm đồ trang trí: 4.225.000đ
[Lan Hồ Điệp] 7 cành apolo, cỏ nến, dây rừng, kèm cây cảnh trang trí: 4.875.000đ
[Kệ Hoa Khai Trương] kệ khai trương gồm : mo cau, lá trầu bà, lũa đổ quyên, lan, hồbg shyla, cúc mẫu đơn, cẩm chướng, cầu gai, delphinium, lá tổ phụg, dền rũ, cành khô, quạt, huyết dụ, chuỗi ngọc: 10.450.000đ (Lễ: 11.611.111đ)
[Kệ Hoa Khai Trương] kệ khai trương gồm: delphinium, lá trầu bà, lá tổ phụng, cúc mẫu đơn, cẩm chướng, cúc pingpong, lan, cầu gai, cành khô, hồng celes: 9.085.000đ (Lễ: 10.094.444đ)
[Kệ Hoa Khai Trương] kệ gồm : 6 quạt, lá tổ phụng, mo cau, trầu bà, đổ quyên, delphinim, ctc, tulip, hồng seles, cúc pingpong, lan,dền rũ: 10.562.500đ (Lễ: 11.736.111đ)
[Kệ Hoa Khai Trương] kệ gồm: mo cau, 2 cành khô, 2 quạt, đổ quyên, hồng celes, hồng shala, tulip nhuộm, lan, delphinium, trầu bà, cúc pingpong, sao biển, sò và các phụ kiện trang trí: 13.100.000đ (Lễ: 14.555.556đ)
[Kệ Hoa Khai Trương] kệ gồm: ctc, quạt, trầu bà, lá tổ phụng, đổ quyên, hồng shyla, hồng celes, lan, tulip, dền rũ: 10.500.000đ (Lễ: 11.666.667đ)
[Kệ Hoa Khai Trương] kệ gồm : delphinium, trầu bà, mo cau, huyết dụ, quạt, cầu gai, cmđ, cẩm chướng, sao xanh, đổ quyên, 2 cành khô, bansia, lan,: 9.687.500đ (Lễ: 10.763.889đ)
[Kệ Hoa Khai Trương] tiểu tú cầu, cầu xuân, phi yến, mo cau, vạn tuế, sỉ bạc, thược dược, cc chùm cam, hồng trắng, hồng simmer, cc xanh, cc hồng, cúc nút, dướng xỉ, chuông, salix: 11.825.000đ (Lễ: 13.138.889đ)
[Kệ Hoa Khai Trương] quạt,dền rũ hồng/ xanh, ctc xanh/hồng, hồng pume, csabiosa, cầu xuân, hồng tuyết, phụ kiện nơ: 8.050.000đ (Lễ: 8.944.444đ)
[Hoa Cưới] 10 Rum, 1 Cành Lan HĐ, Cỏ thép: 2.415.000đ (Lễ: 2.978.500đ)
[Hoa Cưới] 10 cành dạ Lan Hương, phụ kiện châu gắn: 1.950.000đ (Lễ: 2.405.000đ)
[Hoa Cưới] 10 cành Tulip trắng, 1 Bó Voan, Cỏ tia: 1.575.000đ (Lễ: 1.942.500đ)
[Hoa Cưới] Địa Lan Hồng, Lan HĐ, Dền trắng, Dạ Lan Hương: 2.355.000đ (Lễ: 2.904.500đ)
[Hoa Cưới] dền trắng, lan hồ điêp: 1.067.500đ (Lễ: 1.128.500đ)
[Hoa Cưới] 10 tulip 1 hồ điệp: 1.697.500đ
[Hoa Cưới] 5 cành peony, cát tường xoăn trắng: 3.660.000đ
[Hoa Cưới] cúc bách nhật, voan, lan, 10 tulip: 2.715.000đ
[Hoa Cưới] Địa Lan Hồng, Peony: 2.030.000đ
[Hoa Cưới] Cúc bách nhật, 3 Peony, 2 Flannel: 2.550.000đ
[Hoa Cưới] 10 rum, 10 tulip , dền, nhí nhọn: 3.180.000đ
[Hoa Cưới] 10 Dạ Lan Hương: 1.650.000đ
[Hoa Cưới] 10 Rum, Lan, Cỏ Tia: 2.685.000đ
[Hoa Cưới] 10 Rum Lan Dền Tẩy: 2.865.000đ
[Hoa Noel] Tùng Size S 3 Pha Lê nhựa: 555.000đ
[Hoa Noel] Tùng Size M, 3 quế 3 chanh, ruy băng Nhung 30k: 630.000đ
[Hoa Noel] Tùng Size L 15 Châu Mix, 3 Châu Nhung, Ruy Băng Nhung: 800.000đ
[Hoa Noel] Tùng size L, Dền Trắng, 3 Nhung , 2 Chau Mix, Gỗ, Vải Ren: 812.500đ
[Hoa Noel] Tùng size M, Vải Ren, RB nhung, Quế, Cam,: 650.000đ
[Hoa Noel] Salix, 2kg Thông ĐM, Mộc Lan,3 Châu Mix, 5 Rum, 5 Gòn, 2 Foam: 3.178.750đ
[Hoa Noel] 4 Cành Đào Đông
Peony 
Ren Bạc
0,5k Thông
Lan, 6 Châu Mix
2 Foam: 3.353.750đ
[Hoa Noel] Tuyết Mai Khô, 3 Đào Đông, 2kg Thông ĐM, Mộc Lan, Thông Tia, 6 Châu Nhung, 3 Châu Mix, 2 Foam: 3.720.000đ
[Hoa Noel] 3 Tulip nâu, 4 Đào Đông, 2kg thông, Thông tia, 2 foam, 2 Châu Nhung: 3.880.000đ
[Hoa Noel] 2Kg Thông
Dền Rũ
Hồ Điệp 
Foam: 2.480.000đ
[Hoa Noel] 2 Peony , 1 Kg Thông
5 Dao Dong
2 Gon, Dây Leo
Ren bac, Salix: 4.155.000đ
[Hoa Noel] 7 Lát Cam
2 Thông Trung
3 Gòn, 7 Châu Mix
1 Kg Thông 
3 Đào Đông
Ren bạc 
Foam: 2.777.500đ
[Hoa Noel] 5 Cành Huệ, 5 đào đông, Nụ Mộc Lan, 3 Kg Thông , 5 foam, Thông Tia, Dền Đỏ, Lá Tai Lừa, Lá Mộc Lan: 7.187.500đ
[Hoa Noel] 5 Cành Huệ, 3 Kg Thông, Mộc Lan lá, Nụ Mộc Lan, Salix, Dền Đỏ, Thông Tia, 4 Đào Đông, Tai Lừa, 3 Foam: 6.207.500đ
[Hoa Noel] 4 kg thông,3 châu Nhung, 4 Gòn, 4 Trái Thông Trung, 20 Châu mix, 80cm: 3.672.500đ
[Hoa Noel] 2,5kg thông, 3 gòn, 4 châu pha lê nhựa, ngọc trang trí 1 mặt,35-40cm: 1.803.750đ
[Hoa Noel] 4kg thông, 7 gòn, 11 pha lê, ngọc trang trí 1 mặt, 80cm: 2.612.500đ
[Hoa Noel] 4 kg thông,3 châu Nhung, 13 Châu mix,3 Nơ Lớn 80cm: 3.103.750đ
[Hoa Noel] 4kg Thông
3 Châu Nhung
1 Nơ Lớn
4 Foam: 2.778.750đ
[Hoa Noel] 2 Kg Thông (vòng size M)
1 Thông Trung
6 Cam Khứa
8 Cam Lát Quế
2 Gòn- Châu: 1.947.500đ
[Hoa Noel] 2KG Thông
14 châu mix
3 thông trung
6 Cam Khứa
5 Cam Lát Quế 
Ngọc trai Quấn: 2.397.500đ
[Hoa Noel] 1,5 kg thông
Thông Tia,Lá Mộc Lan, Dền Nhuộm Đỏ
3 Châu Nhung, 3 Châu Mix, 2 Lát Cam: 1.923.750đ
[Hoa Noel] 2 kí Thông
4 Gòn
3 BB (45k/c)
6 Châu Ngà
2 Foam: 1.932.500đ
[Hoa Noel] 3 đào đông
0,5 Thông
Thông Tia, Mộc Lan, Salix
4 Cam Khứa: 2.143.750đ
[Hoa Tết] lẵng hoa tết gồm 5 đào đông, 5 cúc mẫu đơn, 3 cá đỏ, 1 cành lan hồ điệp, 3 dây rừng, 5 trúc nâu + phụ kiện trang trí: 4.650.000đ
[Hoa Tết] lẵng hoa tết gồm 2 cá, 5cmđ, 2 dền rũ, 5 trúc nâu, 4 đào đông, 6 cúc nút,cẩm chướng zurigo: 5.437.500đ
[Hoa Tết] lẵng hoa tết gồm 1 lan hồng, 2 lá cọ, lúa, lau, bạc đối xứng, 3 tre, tùng nho, trúc nâu, dền, dây lạc 2m: 4.725.000đ
[Hoa Tết] lẵng hoa tết gồm 3ctc hồng, 3 cá, 1 lan hồ điệp, tùng nho, tiểu tú cầu, có lau, cúc nút,đồng tiền xoăn: 4.625.000đ
[Hoa Tết] lẵng hoa tết gồm3 cá, 2 lan hồ điệp, 3 đào đông, 10 đồng tiền, tùng nho, lúa khô, cỏ lau,, trúc nâu + phụ kiện đi kèm: 5.550.000đ
[Hoa Tết] lẵng hoa tết gồm 3cmđ, 1 cành lan hồng, trúc nâu, tiểu tú cầu, cẩm chướng zurigo,cúc nút, dền rũ: 3.612.500đ
[Hoa Tết] lẵng hoa tết gồm 5 đào đông, cmđ, cá chép, lúa,lau, lá cọ, 2m lạc, 1m rừng, 3 tre, trúc nâu: 5.262.500đ
[Hoa Tết] lẵng hoa tết gồm đào đông, cỏ lau, lúa, cá chép, tre, 2m lạc, dền,: 7.750.000đ
[Hoa Tết] lẵng hoa tết gồm 5 cúc mẫu đơn, dền rũ,đào đông, cẩm chướng zurigo, cỏ lau, hồng ecu t + phụ kiện: 6.352.500đ
[Hoa Tết] lẵng hoa tết gồm 2 đào đông, 2 đài den, 2 cỏ nến, 3 cỏ lau, 10 ecu: 4.875.000đ
[Hoa Tết] lẵng hoa tết gồm 10 đào đông, dền rũ, lau, lúa, dền, 2m dây lạc: 7.475.000đ
[Hoa Tết] lẳng hoa tết gồm đào đông, dền rũ, tùng nho: 5.850.000đ
[Hoa Tết] lẳng hoa tết gồm cá, cọ, cmđ, đồng tiền, vạn tuế, cúc nút, lau, chổi, lan hồ điệp: 3.362.500đ
[Hoa Tết] lẵng hoa tết gồm 3 cá, hồng ecu, đồng tiền, dền, lúa, lau, có nến, ống tre, dây lạc + kèm phụ kiện trang trí: 4.550.000đ
[Hoa Tết] chậu chưng tết gồm địa lan kèm phụ kiện trang trí: 4.850.000đ
[Hoa Tết] chậu chưng tết gồm địa lan, dây rừng, cỏ nến, quạt, liễng: 5.075.000đ
[Hoa Tết] bình hoa tết gồm đào đông, thảo đường hoàng đế, dề rũ, salix, trúc nâu, tùng nho trắng kèm phụ kiện trang trí: 4.475.000đ
[Hoa Tết] bình địa lan chưng tết kèm phụ kiện trang trí: 4.950.000đ
[Workshop] 10.0: 100.000đ
[Workshop] 20.0: 200.000đ
[Workshop] 50.0: 500.000đ

Danh sách kho hoa hiện có (định dạng: handle|tên|chủ_đề|giá_VND):
${buildCompactCatalogSummary()}

BẮT BUỘC trả về JSON hợp lệ theo đúng cấu trúc sau (không thêm markdown \`\`\`json):
{
  "replyText": "Câu trả lời tự nhiên bằng tiếng Việt gửi khách",
  "suggestedHandles": ["handle1", "handle2"],
  "orderExtracted": {
    "customerPhone": "SĐT nếu khách có cung cấp, không thì để trống",
    "flowerName": "Tên/mã mẫu hoa khách chọn",
    "deliveryTime": "Ngày giờ giao nếu có",
    "deliveryAddress": "Địa chỉ giao nếu có",
    "cardMessage": "Nội dung thiệp nếu có",
    "note": "Ghi chú thêm"
  }
}`;

  const parts: any[] = [{ text: systemPrompt }];

  if (imageUrl) {
    const imgData = await fetchImageAsBase64(imageUrl);
    if (imgData) {
      parts.push({
        inlineData: {
          mimeType: imgData.mimeType,
          data: imgData.data,
        },
      });
    }
  }

  parts.push({
    text: `Tin nhắn của khách hàng: "${incomingText || '(Khách vừa gửi 1 hình ảnh mẫu hoa)'}"`,
  });

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts }],
          generationConfig: {
            temperature: 0.7,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!res.ok) return null;
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;
    return JSON.parse(rawText) as GeminiConsultantResult;
  } catch (err) {
    console.error('Gemini API error:', err);
    return null;
  }
}

async function sendMessengerText(psid: string, text: string, pageToken: string) {
  await fetch(`https://graph.facebook.com/v21.0/me/messages?access_token=${pageToken}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipient: { id: psid },
      messaging_type: 'RESPONSE',
      message: { text },
    }),
  });
}

async function sendMessengerProductCards(psid: string, products: Product[], pageToken: string) {
  const elements = products.slice(0, 5).map((p) => {
    const primaryCat = CATEGORY_LABELS[p.categories[0]] || 'JU et Saigon';
    return {
      title: `${p.title} — ${formatPrice(p.priceVnd)}`,
      image_url: p.image,
      subtitle: primaryCat,
      default_action: {
        type: 'web_url',
        url: p.url,
        webview_height_ratio: 'tall',
      },
      buttons: [
        {
          type: 'postback',
          title: 'Chọn Mẫu Này',
          payload: `ORDER_PRODUCT_${p.handle}`,
        },
        {
          type: 'web_url',
          url: p.url,
          title: 'Xem Trên Web',
        },
      ],
    };
  });

  await fetch(`https://graph.facebook.com/v21.0/me/messages?access_token=${pageToken}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipient: { id: psid },
      messaging_type: 'RESPONSE',
      message: {
        attachment: {
          type: 'template',
          payload: {
            template_type: 'generic',
            elements,
          },
        },
      },
    }),
  });
}

async function recordOrderAndNotify(order: {
  orderCode: string;
  phone: string;
  flowerName: string;
  deliveryTime?: string;
  deliveryAddress?: string;
  cardMessage?: string;
  rawText: string;
  imageUrl?: string;
}) {
  const now = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

  // 1. Bắn chuông Telegram
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (botToken && chatId) {
    const text = `🌸 *[ĐƠN HÀNG MỚI TỪ FANPAGE MESSENGER]*
━━━━━━━━━━━━━━━━━━
📋 *Mã Đơn*: \`${order.orderCode}\`
💐 *Mẫu hoa*: ${order.flowerName || 'Theo tư vấn Messenger'}
📞 *SĐT Khách*: \`${order.phone}\`
🏠 *Địa chỉ*: ${order.deliveryAddress || 'Cần gọi xác nhận'}
📅 *Giờ giao*: ${order.deliveryTime || 'Cần gọi xác nhận'}
💌 *Thiệp*: ${order.cardMessage || 'Chưa ghi'}
💬 *Tin nhắn gốc*: ${order.rawText}${order.imageUrl ? `\n🖼 *Ảnh khách gửi*: ${order.imageUrl}` : ''}
⏰ *Thời gian*: ${now}
━━━━━━━━━━━━━━━━━━
⚡ Gọi hoặc nhắn Zalo số \`${order.phone}\` để xác nhận giao hoa ngay!`;

    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'Markdown',
      }),
    });
  }

  // 2. Ghi tự động vào Google Sheets (nếu có cấu hình)
  const sheetWebhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (sheetWebhook) {
    try {
      await fetch(sheetWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'messenger_order',
          ...order,
          createdAt: now,
        }),
      });
    } catch (err) {
      console.error('Google Sheet sync error:', err);
    }
  }
}

export default async function handler(req: any, res: any) {
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    const verifyToken = process.env.META_VERIFY_TOKEN || 'juet_saigon_verify_2026';

    if (mode === 'subscribe' && token === verifyToken) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send('Forbidden: Invalid verify token');
  }

  if (req.method === 'POST') {
    const body = req.body;
    if (body?.object !== 'page') {
      return res.status(404).send('Not a page event');
    }

    const pageToken = process.env.META_PAGE_ACCESS_TOKEN;

    for (const entry of body.entry || []) {
      const event = entry.messaging?.[0];
      if (!event || !event.sender?.id || event.message?.is_echo) continue;

      const senderPsid = event.sender.id;
      const postbackPayload: string = event.postback?.payload || '';
      const incomingText: string = event.message?.text || '';
      const imageAttachment = (event.message?.attachments || []).find(
        (a: any) => a.type === 'image' && a.payload?.url
      );
      const customerImageUrl: string | undefined = imageAttachment?.payload?.url;

      if (!pageToken) continue;

      // 1. Khách bấm nút Chọn Mẫu Này
      if (postbackPayload.startsWith('ORDER_PRODUCT_')) {
        const handle = postbackPayload.replace('ORDER_PRODUCT_', '');
        const prod = CATALOG.find((p) => p.handle === handle);
        if (prod) {
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu ${prod.title} (${formatPrice(prod.priceVnd)}) rất đẹp luôn ạ 🌸. Anh/chị nhắn giúp em số điện thoại, thời gian giao và nội dung thiệp để em giữ hoa tươi và lên đơn ngay cho mình nhé!`,
            pageToken
          );
          continue;
        }
      }

      if (!incomingText && !customerImageUrl) continue;

      // 2. Ưu tiên dùng Gemini 2.5 Flash AI + Vision (nếu đã cài GEMINI_API_KEY)
      const aiResult = await askGeminiConsultant(incomingText, customerImageUrl);
      if (aiResult && aiResult.replyText) {
        const phoneFromAi = aiResult.orderExtracted?.customerPhone?.replace(/[\s.-]/g, '');
        const phoneFromRegex = incomingText.replace(/[\s.-]/g, '').match(/(0[35789]\d{8})/)?.[1];
        const finalPhone = phoneFromAi?.match(/^0[35789]\d{8}$/) ? phoneFromAi : phoneFromRegex;

        if (finalPhone) {
          const orderCode = `JUET-${Math.floor(1000 + Math.random() * 9000)}`;
          await recordOrderAndNotify({
            orderCode,
            phone: finalPhone,
            flowerName: aiResult.orderExtracted?.flowerName || 'Theo tư vấn Messenger',
            deliveryTime: aiResult.orderExtracted?.deliveryTime,
            deliveryAddress: aiResult.orderExtracted?.deliveryAddress,
            cardMessage: aiResult.orderExtracted?.cardMessage,
            rawText: incomingText,
            imageUrl: customerImageUrl,
          });
          await sendMessengerText(
            senderPsid,
            `${aiResult.replyText}\n\n📋 Mã đơn giữ hoa của mình: ${orderCode}`,
            pageToken
          );
        } else {
          await sendMessengerText(senderPsid, aiResult.replyText, pageToken);
        }

        if (aiResult.suggestedHandles && aiResult.suggestedHandles.length > 0) {
          const matched = aiResult.suggestedHandles
            .map((h) => CATALOG.find((p) => p.handle === h))
            .filter((p): p is Product => Boolean(p && isProductInStock(p)));
          if (matched.length > 0) {
            await sendMessengerProductCards(senderPsid, matched, pageToken);
          }
        }
        continue;
      }

      // 3. Fallback thông minh khi chưa cài GEMINI_API_KEY
      const normalized = incomingText.toLowerCase();
      const phoneMatch = incomingText.replace(/[\s.-]/g, '').match(/(0[35789]\d{8})/);

      if (phoneMatch) {
        const phone = phoneMatch[1];
        const orderCode = `JUET-${Math.floor(1000 + Math.random() * 9000)}`;
        await recordOrderAndNotify({
          orderCode,
          phone,
          flowerName: 'Theo tư vấn Messenger',
          rawText: incomingText,
          imageUrl: customerImageUrl,
        });
        await sendMessengerText(
          senderPsid,
          `Dạ em đã nhận được thông tin và giữ đơn cho anh/chị rồi ạ (Mã đơn: ${orderCode}) 🌸. Bạn tư vấn viên bên em sẽ gọi xác nhận địa chỉ giao & lời chúc thiệp qua số ${phone} trong ít phút tới nha!`,
          pageToken
        );
        continue;
      }

      if (customerImageUrl) {
        await sendMessengerText(
          senderPsid,
          `Dạ mẫu hoa anh/chị vừa gửi rất xinh luôn ạ 🌸. Em đang kiểm tra lại đúng loại hoa tươi hôm nay để báo giá chính xác nhất cho mình. Anh/chị dự định cần hoa vào khung giờ nào để em ưu tiên báo trước nha?`,
          pageToken
        );
        continue;
      }

      const exactProduct = CATALOG.find(
        (p) =>
          normalized.includes(p.title.toLowerCase()) ||
          normalized.includes(p.handle.toLowerCase())
      );

      if (exactProduct) {
        if (!isProductInStock(exactProduct)) {
          const alts = findSameTierAlternatives(exactProduct, 3);
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu ${exactProduct.title} (${formatPrice(exactProduct.priceVnd)}) hiện bên em vừa tạm hết hoa tươi trong ngày mất rồi ạ 🥺. Em gửi anh/chị xem trước 3 mẫu có sẵn hoa rất đẹp cùng tầm giá để mình chọn thay thế nhé:`,
            pageToken
          );
          await sendMessengerProductCards(senderPsid, alts, pageToken);
        } else {
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu ${exactProduct.title} hiện bên em có hoa tươi ạ, giá là ${formatPrice(exactProduct.priceVnd)} (đã gồm thiệp viết tay). Em gửi lại ảnh mẫu để anh/chị xem kỹ hơn nhé:`,
            pageToken
          );
          await sendMessengerProductCards(senderPsid, [exactProduct], pageToken);
        }
        continue;
      }

      const inStock = CATALOG.filter(isProductInStock);
      const sample = inStock.slice(0, 3);
      await sendMessengerText(
        senderPsid,
        'Dạ JU et Saigon chào anh/chị ạ 🌸. Không biết hôm nay mình đang tìm hoa cho dịp nào và tầm ngân sách khoảng bao nhiêu để em chọn mẫu chuẩn gu nhất gửi mình xem ạ?',
        pageToken
      );
      if (sample.length > 0) {
        await sendMessengerProductCards(senderPsid, sample, pageToken);
      }
    }

    return res.status(200).send('EVENT_RECEIVED');
  }

  return res.status(405).send('Method Not Allowed');
}
