/* Lecture data: lecturers, institutions, YouTube IDs (YT), weeks → sessions → modules (LEC), documents.
   Module = [id, th, en, people, driveVideoId, slides[[id,label]], preFormId, postFormId, extra[[id,th,en,kind]], special] */
const PEOPLE = {
 buncha:{th:"รศ.ดร.บุญชา ชิณศรี",en:"Assoc. Prof. Dr. Buncha Chinnasri",i:"KU"},
 pongchai:{th:"รศ.ดร.พงษ์ชัย ดำรงโรจน์วัฒนา",en:"Assoc. Prof. Dr. Pongchai Dumrongrojwatthana",i:"CU-FS"},
 jean:{th:"Dr. Jean-Christophe Castella",en:"Dr. Jean-Christophe Castella",i:"IRD"},
 pimonpan:{th:"Dr. Pimonpan Sakidram",en:"Dr. Pimonpan Sakidram",i:"ADAPT-Nan"},
 parichart:{th:"ผศ.ดร.ปาริชาติ พรมโชติ",en:"Asst. Prof. Dr. Parichart Promchote",i:"KU"},
 witsanu:{th:"รศ.ดร.วิษณุ อรรถวานิช",en:"Assoc. Prof. Dr. Witsanu Attavanich",i:"KU"},
 oranutda:{th:"ผศ.ดร.อรนุดดา ชิณศรี",en:"Asst. Prof. Dr. Oranutda Chinnasri",i:"KU"},
 piyanuch:{th:"ผศ.ปิยะนุช สินันตา",en:"Asst. Prof. Piyanuch Sinunta",i:"RMUTL-Nan"},
 sakkarin:{th:"อ.ดร.ศักรินทร์ ณ น่าน",en:"Dr. Sakkarin Na nan",i:"RMUTL-Nan · NCC"},
 supot:{th:"ผศ.ดร.สุพจน์ กาเซ็ม",en:"Asst. Prof. Dr. Supot Kasem",i:"KU"},
 tansiphorn:{th:"ผศ.ดร.ธัญศุภรณ์ จันทร์หอม",en:"Asst. Prof. Dr. Tansiphorn Janhom",i:"CU-FIA"},
 supin:{th:"รศ.ดร.สุพิณ แสงสุข",en:"Assoc. Prof. Dr. Supin Sangsuk",i:"CU"},
 pimsiri:{th:"ผศ.ดร.พิมพ์สิริ ติยายน",en:"Asst. Prof. Dr. Pimsiri Tiyayon",i:"CU-FIA"},
 winai:{th:"ผศ.ดร.วินัย แก้วละมุล",en:"Asst. Prof. Dr. Winai Kaewlamun",i:"CU"},
 kittipum:{th:"ดร.กิตติภูมิ จันทร์ศรี",en:"Dr. Kittipum Chansri",i:"KU"},
};
const INSTS = [["KU","มหาวิทยาลัยเกษตรศาสตร์","Kasetsart University"],["CU","จุฬาลงกรณ์มหาวิทยาลัย (คณะวิทยาศาสตร์ · สถาบันนวัตกรรมเกษตรและอาหาร)","Chulalongkorn University (Faculty of Science · Food and Agriculture Innovation)"],["RMUTL-Nan","มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา น่าน","Rajamangala University of Technology Lanna, Nan"],["NCC","วิทยาลัยชุมชนน่าน","Nan Community College"],["IRD","สถาบันวิจัยเพื่อการพัฒนา ประเทศฝรั่งเศส","French National Research Institute for Sustainable Development"]];
// YouTube video ids: paste an id (the part after v= or youtu.be/) to play from YouTube instead of Google Drive
const YT = {};
// module: [id, th, en, people[], vid(Drive id), slides[[id,label]], pre, post, extra[[id,th,en,kind]]]
const LEC = [
 {n:1, th:"รากฐานของนิเวศเกษตร", en:"Foundations of agroecology",
  read:{th:"บทที่คัดสรรด้านพื้นฐานนิเวศเกษตร",en:"Selected chapters on agroecology fundamentals"},
  as:{th:"เขียนสะท้อนคิดหลักการนิเวศเกษตรกับเป้าหมายการพัฒนาที่ยั่งยืนในน่าน หรือระบบเกษตรที่ผู้เรียนรู้จัก (2 หน้า)",en:"Reflection on agroecological principles and the SDGs in Nan or a farming system you know (2 pages)"},
  ss:[
   {n:1,h:1,th:"นำเสนอหลักสูตรนิเวศเกษตรและกระบวนการประเมินการเรียนรู้",en:"Presenting the agroecology curriculum and learning assessment",m:[
    ["1.1","แนะนำหลักสูตรนิเวศเกษตรและเส้นทางการเรียนรู้","Introduction to the agroecology curriculum and learning journey",["jean"],"1sqmoweDl-Oha3KYDhkeMOQQuBGg-VWn8",[["103KZSbQzpOywfMKLhZP27mFolSFT_syN","Curriculum presentation"]],null,null,[["1R9_i1RDEeOe8wvterRFwst-POkScRMP7","แผ่นพับหลักสูตร","Curriculum flyer","pdf"]]],
    ["1.2","กระบวนการประเมิน: จากการถ่ายทอดความรู้สู่การมีส่วนร่วมกับชุมชน","Assessment process: beyond knowledge sharing, towards community engagement",["pimonpan","jean"],"1W_WWctNpy_FX7zQy-jJDx24fR_IYVFjH",[["18cDhZLEHvvmZQMyrvkFLN7qJWc1s-tiV","ADAPT-Nan Field Block"]],null,null,[]]]},
   {n:2,h:1.5,th:"จากหลักการนิเวศวิทยาในการเกษตรสู่หลักการนิเวศเกษตร",en:"From ecological principles in agriculture to agroecological principles",m:[
    ["2.1","การทำงานของระบบนิเวศเกษตร จากระดับแปลงถึงระดับโลก","Functioning of agroecosystems, from farm to global",["buncha"],"1x4iM8f95v7aVh6tBvL2Yo7QCXEOCp6bj",[["10DAFvR6pafgbkXWndg1FxsFoHGhP1zMW","Agroecosystem functioning"]],"19b5KHz2H02vfdtrnO1yAU6e0eaTk0dwM5dOFujWfJIY","1surADBnsSkyJfx8G9th_iy47NRWdh-mwB1hyhKe6s7I",[]],
    ["2.2","ความหลากหลายทางชีวภาพและวัฏจักรธาตุอาหาร","Biodiversity and nutrient cycling",["buncha"],"10-q2xDzxuQ9BvoepMx9IOum_3RYIIOpe",[],"1ZHuxx5_Y2-aXyeAvupFTezBnJZUFhWPm8SLg6TWnEiQ","1hkUkrbxSFGB6BpU68FqMtO15o0aZJzLwgXR7QFE8hWc",[]],
    ["2.3","การไหลของพลังงานในระบบเกษตร (สมดุลพลังงาน อัตราส่วนพลังงาน)","Energy flows in agricultural systems (energy balance, energy ratio)",["parichart"],"1vZdtFjLzVy99c0A1sPjgDFleQqusvnbQ",[["1Vty7K_Sf2ixT2RbAOQ3Nt3lZavnhWj2e","Energy flow in agricultural systems"]],"1XWUgW4jtX1wJI3OGpqKn_hjkrUjcK7FSX8Ywxo-g0EY","1Cp8Tg1HP4vRAsavJks7hAotGyut4WJpHED1835XAZR8",[]],
    ["2.4","บริบทการเกษตรของจังหวัดน่าน","Agricultural context of Nan Province",["sakkarin"],"1VMoqXbV4_kzeze8o6bymzxLy3od3JMqw",[["1PHznvuc1X8fz6-YjTPCLsPREbuGYj8XN","Agricultural context of Nan"]],null,null,[]]]},
   {n:3,h:1.5,th:"จากการเปลี่ยนแปลงระบบนิเวศเกษตรสู่การเปลี่ยนผ่านด้านนิเวศเกษตร",en:"From agroecosystem transformations to agroecological transitions",m:[
    ["3.1","บทเรียนจากการปฏิวัติเขียว","Lessons of the Green Revolution",["buncha"],"1LMdAqYmP4jixx6Xm292-dM1EOrD9QULa",[["1VKbjTJV8Zr3ccf8cA0d4QrO5hDOeCQhv","Lessons learnt from the Green Revolution"]],"1zMbD7XafWIBZgXPSltH-D2WkIeEX_Fnmxf1URZWdsoA","1r2XEVVw-RClYQlHvWUtFMK1yY257pHnbk5R-UiaKxRg",[]],
    ["3.2","ภาพรวมการเปลี่ยนแปลงสภาพภูมิอากาศ","Climate change overview",["parichart"],"1e815YNowThY4uf0GAiCsD38ehUEoktsk",[["189bIgR1DkIdC-M4r_uS7zfd9fAWE7nfI","Climate change overview"]],"15YgjEmQyT15Mkq5rE0kafnjYZGXrtVpfqYKkVRTg_94","1Jh5luasbsjJBzxyYYI5phKiasFcRLgm-grdQ5iPGHio",[]],
    ["3.3","ผลกระทบของการเปลี่ยนแปลงสภาพภูมิอากาศต่อระบบเกษตร","Climate change impacts on agricultural systems",["witsanu"],"176PLkNV5NZNMVhNYOUO60mEDL5izUpeA",[["15AdFbDQkubIGvwpWPLHAvdJRtvoqICst","Climate change impacts on agricultural systems"]],"1nbjxBdvI-al_Di105SjlNwQQP5XLupM6vdHgqnt5JhM","1Vte_SY1WAA9zl0IGL154hc_s6AeShAfSyIlsP1PPtdM",[]],
    ["3.4","มิติทางสังคมและวัฒนธรรมของการเปลี่ยนแปลง","Social and cultural dimensions of change",["oranutda"],"1TQiVOQa8XzAAQdqei1qEo4AwM0GNTVM2",[["1dH4Q6nADssqSsg3F9yJ51BURWyGyVQ1B","Social and cultural dimensions of change"]],"1mJHzb-ctsWRm5PubZ3ybU9Zr4sb5rehighLo0HqQB3s","1lBgbdPn89bQ_ITMvqDtQmyXrrbjOo-tqj5PBXj-Ya9E",[]],
    ["3.5","กรณีศึกษาน่าน: การปรับตัวของชุมชนต่อการเปลี่ยนแปลง","Case studies from Nan: community adaptation to change",["piyanuch"],"1PC3-tJyZzpyJK8dR5fH35Cyd8F5FXkqL",[],null,null,[]]]}]},
 {n:2, th:"เกษตรกรรมยั่งยืนและแนวปฏิบัติด้านนิเวศเกษตร", en:"Sustainable agriculture and agroecological practices",
  read:{th:"เอกสารและวิดีโอด้านเกษตรกรรมยั่งยืน บริบทน่าน (ภูมิศาสตร์ ภูมิอากาศ ประวัติการเกษตร) และนโยบายเกษตรกรรมยั่งยืนในน่าน",en:"Documents and videos on sustainable agriculture, the Nan context (geography, climate, agricultural history) and sustainable-agriculture policy in Nan"},
  as:{th:"เขียนสะท้อนคิดแนวปฏิบัติด้านนิเวศเกษตรที่เลือกจากกรณีศึกษา (2 หน้า)",en:"Reflection on a selected agroecological practice from a case study (2 pages)"},
  ss:[
   {n:4,h:2,th:"แนวทางเกษตรกรรมยั่งยืนและการกระจายแหล่งรายได้",en:"Sustainable agriculture approaches and livelihood diversification",m:[
    ["4.1","แนวคิดการพัฒนาที่ยั่งยืน","Sustainable development concept",["buncha"],"1H_x0fQWWEWqlPE0cuKvZQb7gHe0z6eEl",[["15RMzOXMfEJfDTNqs1fa_aJpa7dxK6P05","Sustainable development concepts"]],"18xlILxLF5zzMqOh6XUCVNMm2e8fbN_gYXkKBz5gu4Iw","1iCahdovXynUNf7AsuVZcfrnJMbITkHeUzEqYqxTU6yg",[]],
    ["4.2","เกษตรอินทรีย์: หลักการ 4 ประการของ IFOAM ระยะปรับเปลี่ยน แนวกันชน และการรับรองมาตรฐาน","Organic agriculture: the four IFOAM principles, conversion, buffer zones and certification",["supot"],"1IpewKn9dUgjtMMaXBwUqxBFT2R6yjuA2",[["1FjrV-kUqGSqiewrr_GIyZ5eTPlhPUw9h","Organic agriculture"]],"1yS0myES-ch-sKaNQ60vqp7i_HDYLKjdpyZxFSStdbO8","1KBlLCAklgQQP8sBjC2XC3kUF74Nzvhem_6uX6YqK2qY",[]],
    ["4.3","เกษตรธรรมชาติ: หลักการ 4 ประการของฟูกูโอกะ เทียบกับเกษตรอินทรีย์","Natural farming: Fukuoka's four principles, compared with organic agriculture",["supot"],"140eM2zYLBTt0RTPgEtD-Z-qJDnLGtu8k",[["18N1CSLSARv3MD8_Sg9hCj_352WPQuGnL","Natural farming"]],"1anfgHjw7_A7gVjht9esQ-N_fF_Ccn1SNpK95boObzyg","1u_U8Uijnx1N-AzObty58pULm1KKiRMHG7C_jst9NnIk",[]],
    ["4.4","เกษตรอินทรีย์และเกษตรยั่งยืนในน่าน (บทความอ่านประกอบ)","Organic and sustainable agriculture in Nan (reading)",["piyanuch"],null,[],null,null,[["1g35q3Z5WDtPMZMaAw6emIA7RKzo-FeIf","Darlington (2019) Buddhist integration of forest and farm in Northern Thailand","Darlington (2019) Buddhist integration of forest and farm in Northern Thailand","pdf"]]],
    ["4.5","คลิปเสริม: โคแดงพื้นเมืองน่าน และการผลิตสุกร","Extra clips: Nan native red cattle and pig production",[],null,[],null,null,[["1e2zPwXbN3yywsMfsyN_EgHyoPe-WtcKk","โคแดงพื้นเมืองน่าน","Nan native red cattle","video"],["1BbKSamxEWNJl3nCAb3raZEWV0eeVT_d-","การผลิตและการผสมพันธุ์สุกร","Pig production and artificial insemination","video"]]]]},
   {n:5,h:1,th:"แนวปฏิบัติเพื่อการจัดการดินและน้ำอย่างยั่งยืน",en:"Farming practices for sustainable soil and water management",m:[
    ["5.1","โลหะหนักและสารเคมีในระบบเกษตร","Heavy metals and chemicals in agricultural systems",["tansiphorn"],"1iFxNubgemorcTc1Z1jWgIQXsOL0hs398",[],"1JhMZ5-l98k2PG6gxPArKzKpISBpUhaKSwrfT-XR1KVk","1ZpKOI54mdrnDb3LgFAQWaFq_lWTBrERnCdKRKi_hqB4",[]],
    ["5.2","การจัดการดินอย่างยั่งยืน: ฟื้นฟูดินพื้นที่สูงในน่าน (หญ้าแฝก ไม่เผา ปลูกพืชตระกูลถั่ว Nan Sandbox)","Sustainable soil management: highland soil restoration in Nan (vetiver, no burning, legumes, Nan Sandbox)",["pimsiri"],"1JCmg_ijaqs6bLx-8YEnGsPaPIOEUruTj",[["1NhHqSrqb9fRrSMgsFjkaAJISHKcTkxNU","Sustainable soil management"]],"1jfFPe6Kd9KZosHKlix22z891h1x2eyQVzqjsiLExvoc","1CIitdwdYbDMgzVa8HbQLKI905yzeuaTh1tedkbh5W9w",[]],
    ["5.3","ไบโอชาร์: ความหมาย ไพโรไลซิส เตาเผา และการใช้ประโยชน์","Biochar: definition, pyrolysis, kilns and uses",["supin"],"1KGQge61pm8yZ1ZXlDt4u6hQIGt-xgxkd",[["1KPLEw9mLsrYcrUgm0GsxXPm1I6dp9rlN","ไบโอชาร์ (TH)"],["18FF9dstv5_RPXcc8UnFFb97E7YYJvn3f","Biochar (EN)"]],"1Cy5Gbj02unc0l1hYe7MVt6tS79E3LzIrgcN64K1XBJI","1iccroBvU5_pEZwZvu24_8JMWoUMkZZw9dsFF5jQU7-0",[]],
    ["5.4","การจัดการน้ำในท้องถิ่น","Local water management",["winai"],"1kJutfVsmR5TZiA5E1zERVIkoI447yqdc",[["1r8-gw2zekZ5QOSVpQ-60hy3KH_e5P8xL","Local water management"]],"1gJlB_aCVYqoaLtDqqokzmR7TwC-13krTTuh3e10cyrk","1Kxr3lw76UeqfMRxFerDiRA9roKS_va2Iy-flwn0R5G0",[]]]},
   {n:6,h:1,th:"แนวปฏิบัติเพื่อการจัดการศัตรูพืชอย่างยั่งยืน",en:"Farming practices for sustainable pest management",m:[
    ["6.1","การจัดการศัตรูพืชแบบผสมผสาน (IPM)","Integrated pest management (IPM)",["pimsiri"],"1sL6Cq_e7xyPGRUOEOHlJXRuxkmbHkv8j",[],"1mgTxADM_IBZ_VN7mCvYYhKqC_mdRrRGrG4B_Z12JHdQ","1wOAIE55xkeFyhwM9c3rZqqsyfTvXDBUnNW0W4cH-SrE",[]],
    ["6.2","การปลูกพืชหมุนเวียนเพื่อจัดการโรค แมลง และวัชพืช","Crop rotation to manage diseases, insects and weeds",["parichart"],"1hu215li_KvBtx9pqJ0KqcolYIVe7PMBk",[["1OkMyIJznwhTstFW4fCoj2SVOQzCUQt0N","Crop rotation"]],"1rL_h2iSnwFvJGmy8q-PcYepoN40H7PDTf8vzmOoe8qo","1FnLfoLEGmdyru_nZ3HeUo8rA1FTj3Tloi8PBsLsENO0",[]],
    ["6.3","ศัตรูธรรมชาติและสิ่งมีชีวิตที่เป็นประโยชน์","Natural enemies and beneficials",["kittipum"],"11zBvwfqfWAcGV62F0HRbLfJk4id_oUTu",[["1WBCJRIcnxf-tiUUZZ97vM_R5reZ_Jnti","Natural enemies and beneficials"]],"1Zw-3iE_IYAfrFOBnRJhUp8Dfrpt3lDRrYuUe8aPK_yM","1yqGpT2xi0uyGDOJJSoluskVYNLbWALOMMBKZgoeakZo",[["199A7OL5sctkc6VzKtK6IJWz8DbKnqsFa","เอกสารอ้างอิงและอ่านเพิ่มเติม","References and additional publications","pdf"]]]]}]},
 {n:3, th:"การคิดเชิงระบบและการเรียนรู้ร่วมกัน", en:"Systems thinking and collaborative learning",
  read:{th:"บทความและวิดีโอด้านระบบนิเวศ-สังคม ปัญหาพันลึก (wicked problems) และ Companion Modelling",en:"Articles and videos on socio-ecological systems, wicked problems and companion modelling"},
  as:{th:"บูรณาการความรู้ข้ามหัวข้อ จัดทำแผนที่ความคิดเกษตรน่าน และระบุความคาดหวัง/คำถาม",en:"Integrate knowledge across topics, prepare a mind map of Nan agriculture and state your expectations/questions"},
  ss:[
   {n:7,h:1.5,th:"การคิดเชิงระบบสำหรับระบบซับซ้อนและปัญหาพันลึก",en:"Systems thinking for complex systems and wicked problems",m:[
    ["7","การคิดเชิงระบบ และเกมสวมบทบาท ReHab (Zoom)","Systems thinking and the ReHab role-play game (Zoom)",["pongchai"],null,[["1ljunp6Z5GvaZPXS_bdLs2-TW1DjfUI_t","Systems thinking"]],"1xWpBDdUk07KvflY65uVO17sOcN_vfOZcWd2DIuJJ3UU","15pOQXHn62x1FapoE5aCmeTXP-IX0lR7AmFudpwoZSnA",[],"rehab"]]},
   {n:8,h:1.5,th:"การสร้างแบบจำลองเพื่อการเรียนรู้ร่วมกัน (Companion Modelling)",en:"Companion modelling",m:[
    ["8.1","Companion Modelling และการสร้างความรู้ร่วม · เกม ReHab","Companion modelling and knowledge co-production · the ReHab game",["pongchai"],null,[["1RsDrJBYTh3Ft55kT3A7uI4-V_FWkhHLZ","Companion modelling"],["1M10SxkFOQGpZJWnOImrGSm0e6g33RmAO","ReHab game"]],null,null,[]]]},
   {n:9,h:1,th:"เชื่อมภาคสนามกับทฤษฎี",en:"Connecting field to theory",m:[
    ["9.1","Sensing the Social Field: ทฤษฎียู (Theory U) กับการเปลี่ยนผ่านด้านนิเวศเกษตรในน่าน","Sensing the Social Field: Theory U and the agroecological transition in Nan",["jean"],"1uflW-HkOfJ3sYBnlvJnmm8OLxOHJgSNT",[["1T3dBtY4cBrt5AgHuZHg6_AClB4qKCSxT","Sensing the social field in Nan"]],"1ChnDa6WtRnfyGxn9Om8hD6jB8m3RlzmHLn4kxTzscC0","1VTaYY30720ZD8DUtwqQNpZcwVVpiPKopVfcubrCP1a4",[]],
    ["9.2","เอกสารประกอบ: ข้อเท็จจริงและตัวเลขสำคัญของจังหวัดน่าน (Fact Brochure 2026)","Reading: Nan Province facts and figures (Fact Brochure 2026)",[],null,[["1Vp11VPHQLNL-xx120QIh8OgDdj6kxRPf","Nan Province Fact Brochure 2026"]],null,null,[],"facts"]]}]},
 {n:4, th:"ทางออกบนฐานชุมชนและระบบอาหารนิเวศเกษตร", en:"Community-based solutions and agroecological food systems",
  read:{th:"เอกสารศูนย์เรียนรู้และธุรกิจชุมชนในน่าน",en:"Documents on learning centres and community businesses in Nan"},
  as:{th:"งานกลุ่มตามกรณีทางออกบนฐานชุมชน (2 หน้า)",en:"Group work on a community-based solution (2 pages)"},
  ss:[
   {n:10,h:1.5,th:"รูปแบบธุรกิจในเกษตรกรรมยั่งยืน",en:"Business models in sustainable agriculture",prep:true,m:[]},
   {n:11,h:1.5,th:"ระบบอาหารและรูปแบบธุรกิจ",en:"Food systems and business models",prep:true,m:[]},
   {n:12,h:1,th:"เตรียมความพร้อมลงพื้นที่น่าน",en:"Preparing for the Nan field trip",m:[
    ["12.1","แนะนำภาคสนามเข้มข้น เอกสารแหล่งศึกษา กิจกรรมกลุ่ม และการประเมินผล","Introduction to the field block, site booklet, group activities and assessment",["pongchai","jean"],null,[["1CrP-SwrorXfKYdwmMN9w72aWXEnNrIIs","ADAPT-Nan Field Block Brochure"]],null,null,[],"field"]]}]},
];
const LDOCS = [["1ZwfwLbVuaBeEPAe8pONlU7RpBKCNd4Wz","หลักสูตร Agroecology ระดับมหาวิทยาลัย (TH, PDF)","University curriculum (TH, PDF)"],["1crArfPX_bZJuoyIvfMvlzK7iJ95GUofM","หลักสูตร Agroecology ระดับมหาวิทยาลัย (EN, PDF)","University curriculum (EN, PDF)"],["1R9_i1RDEeOe8wvterRFwst-POkScRMP7","แผ่นพับหลักสูตร","Curriculum flyer"],["1CrP-SwrorXfKYdwmMN9w72aWXEnNrIIs","คู่มือภาคสนาม (Field Block Brochure)","Field Block Brochure"]];
