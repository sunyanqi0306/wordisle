/* 單字島冒險：內建資料（單字、閱讀、口說寶典） */
window.WI_DATA = (() => {
const TOEFL_RAW=`abundant|adj.|豐富的、大量的|Fossils are abundant in this layer of rock.
accumulate|v.|累積|Snow can accumulate quickly in the mountains.
adjacent|adj.|鄰近的|The lab is adjacent to the main library.
advocate|v.|提倡、擁護|Many scientists advocate stricter limits on fishing.
allocate|v.|分配|The university will allocate more funds to research.
ambiguous|adj.|模稜兩可的|The results of the first test were ambiguous.
analogous|adj.|類似的|The heart is analogous to a pump.
anomaly|n.|異常、反常現象|The warm winter was an anomaly in the climate record.
arbitrary|adj.|任意的、武斷的|The border was drawn in an arbitrary way.
assert|v.|斷言、主張|The author asserts that language shapes thought.
attribute|v.|歸因於|Researchers attribute the decline to habitat loss.
augment|v.|增加、擴大|Farmers augment their income by renting land.
catalyst|n.|催化劑、促進因素|The invention of printing was a catalyst for change.
coherent|adj.|連貫的、有條理的|Her essay presents a coherent argument.
collapse|v.|倒塌、崩潰|The ancient empire began to collapse around 400 AD.
compile|v.|彙編、收集|The team compiled data from over fifty studies.
comprise|v.|由…組成|The committee comprises ten professors.
concede|v.|承認、讓步|The critic conceded that the theory had some merit.
consecutive|adj.|連續的|It rained for five consecutive days.
constrain|v.|限制、約束|Lack of water constrains plant growth in deserts.
contemplate|v.|沉思、考慮|Early philosophers contemplated the nature of time.
controversy|n.|爭議|The new dam caused a great deal of controversy.
conventional|adj.|傳統的、慣例的|Solar panels are replacing conventional power plants.
correlate|v.|相關、使相互關聯|Income tends to correlate with education level.
criterion|n.|標準、準則|Cost was the main criterion for choosing the site.
crucial|adj.|關鍵的|Sunlight is crucial for photosynthesis.
deduce|v.|推斷、推論|From the bones, scientists deduced the animal's size.
deplete|v.|耗盡、使枯竭|Overfarming can deplete the soil of nutrients.
derive|v.|源自、取得|Many English words derive from Latin.
deteriorate|v.|惡化|The painting deteriorated in the damp room.
diminish|v.|減少、減弱|The river's flow diminishes in late summer.
disperse|v.|散播、驅散|Wind helps disperse the seeds of many plants.
distinct|adj.|明顯不同的、清楚的|The two species have distinct songs.
diverse|adj.|多樣的|Rainforests support a diverse range of life.
dominant|adj.|主導的、佔優勢的|Wolves were once the dominant predator here.
dormant|adj.|休眠的、蟄伏的|The volcano has been dormant for centuries.
durable|adj.|耐用的|Bronze tools were more durable than copper ones.
elaborate|adj.|精心製作的、詳盡的|The temple has elaborate stone carvings.
eliminate|v.|消除、排除|The vaccine helped eliminate the disease.
emerge|v.|出現、浮現|New cities emerged along the trade routes.
empirical|adj.|實證的、經驗的|The theory lacks empirical evidence.
enhance|v.|提高、增強|Good lighting can enhance a worker's focus.
erode|v.|侵蝕|Waves slowly erode the cliffs.
evolve|v.|演化、逐步發展|Birds evolved from small dinosaurs.
exploit|v.|開發、利用|Early settlers exploited the region's forests.
extinct|adj.|滅絕的|The dodo became extinct in the 1600s.
facilitate|v.|促進、使便利|Canals facilitated trade between cities.
fluctuate|v.|波動、起伏|Temperatures fluctuate widely in the desert.
fossil|n.|化石|The fossil shows a fish with legs.
fragment|n.|碎片|Archaeologists found fragments of pottery.
friction|n.|摩擦(力)|Friction between the plates causes earthquakes.
fundamental|adj.|基本的、根本的|Gravity is a fundamental force of nature.
habitat|n.|棲息地|The wetland is a habitat for many birds.
hypothesis|n.|假說|The experiment was designed to test the hypothesis.
implement|v.|實施、執行|The city implemented a new recycling plan.
inevitable|adj.|不可避免的|Some loss of heat is inevitable in any engine.
inhabit|v.|居住於、棲息於|Penguins inhabit the coasts of Antarctica.
innate|adj.|天生的、與生俱來的|Some birds have an innate ability to navigate.
integrate|v.|整合、融入|The course integrates biology and chemistry.
intense|adj.|強烈的、劇烈的|The intense heat cracked the rocks.
migrate|v.|遷徙、移居|Many whales migrate thousands of kilometers.
mimic|v.|模仿|Some insects mimic the color of leaves.
nocturnal|adj.|夜行性的|Owls are nocturnal hunters.
notion|n.|概念、想法|The notion of a round Earth is ancient.
offset|v.|抵銷、彌補|Planting trees can offset some carbon emissions.
organism|n.|生物、有機體|Bacteria are single-celled organisms.
paradox|n.|矛盾、悖論|It is a paradox that more roads can cause more traffic.
perceive|v.|察覺、感知|Bees can perceive ultraviolet light.
phenomenon|n.|現象|The northern lights are a natural phenomenon.
predator|n.|掠食者|The hawk is a predator of small mammals.
preliminary|adj.|初步的|Preliminary results suggest the drug works.
prevalent|adj.|普遍的、盛行的|The disease was prevalent in crowded cities.
profound|adj.|深遠的、深刻的|The printing press had a profound effect on society.
prolific|adj.|多產的|She was a prolific writer of short stories.
sediment|n.|沉積物|Rivers carry sediment to the sea.
simulate|v.|模擬|Computers can simulate the movement of storms.
subsequent|adj.|隨後的|Subsequent studies confirmed the finding.
sustain|v.|維持、支撐|The lake can no longer sustain large fish populations.
symbiosis|n.|共生|Clownfish and sea anemones live in symbiosis.
terrain|n.|地形|The rough terrain made travel slow.
theoretical|adj.|理論上的|The idea is still purely theoretical.
transition|n.|轉變、過渡|The transition from hunting to farming took centuries.
ubiquitous|adj.|無所不在的|Plastic is now ubiquitous in the oceans.
vast|adj.|廣大的、巨大的|The Sahara covers a vast area.
viable|adj.|可行的|Wind power is a viable energy source.
yield|n.|產量、收成|New seeds doubled the yield of rice.`;

const IELTS_RAW=`accommodation|n.|住宿|Student accommodation near campus is expensive.
affordable|adj.|負擔得起的|The city needs more affordable housing.
alleviate|v.|減輕、緩和|New bus lines may alleviate traffic congestion.
ambitious|adj.|有野心的、宏大的|The government has an ambitious plan for clean energy.
anticipate|v.|預期|We anticipate a rise in visitor numbers.
appliance|n.|家電、器具|Old appliances use a lot of electricity.
assess|v.|評估|Teachers assess students through coursework.
beneficial|adj.|有益的|Regular exercise is beneficial to health.
bias|n.|偏見、偏差|The survey results may contain some bias.
bureaucracy|n.|官僚體制、繁瑣手續|Small businesses complain about bureaucracy.
campaign|n.|運動、宣傳活動|The anti-smoking campaign reached millions.
commute|v.|通勤|Many people commute over an hour to work.
compensate|v.|補償|Workers should be compensated for overtime.
consumption|n.|消耗、消費|Meat consumption has risen in Asia.
contribute|v.|促成、貢獻|Cars contribute to air pollution.
cope|v.|應付、處理|Hospitals struggle to cope with demand in winter.
curriculum|n.|課程|Coding is now part of the school curriculum.
decline|n.|下降、衰退|There has been a decline in birth rates.
deforestation|n.|森林砍伐|Deforestation threatens many species.
demographic|adj.|人口統計的|Demographic changes affect housing needs.
deprive|v.|剝奪|Noise can deprive residents of sleep.
discrimination|n.|歧視|Laws protect workers from discrimination.
domestic|adj.|國內的、家庭的|Domestic tourism grew during the pandemic.
drawback|n.|缺點|The main drawback of city life is the cost.
emission|n.|排放(物)|The factory reduced its carbon emissions.
employment|n.|就業、僱用|Employment in the service sector is rising.
encounter|v.|遭遇、偶遇|Tourists may encounter language barriers.
endangered|adj.|瀕臨絕種的|The tiger is an endangered species.
enrol|v.|註冊、入學|More adults enrol in online courses each year.
excessive|adj.|過度的|Excessive screen time can harm children's eyes.
expenditure|n.|支出、開銷|Public expenditure on health increased.
feasible|adj.|可行的|A tunnel under the river is not feasible.
flexible|adj.|有彈性的|Flexible working hours help parents.
globalisation|n.|全球化|Globalisation has changed local economies.
hazardous|adj.|危險的、有害的|Hazardous waste must be handled carefully.
household|n.|家庭、一戶|The average household owns two cars.
inflation|n.|通貨膨脹|Inflation reduces the value of savings.
infrastructure|n.|基礎建設|Roads and bridges are vital infrastructure.
initiative|n.|倡議、新計畫|The recycling initiative was a success.
legislation|n.|法律、立法|New legislation bans single-use plastics.
leisure|n.|休閒、閒暇|People spend their leisure time online.
mandatory|adj.|強制的、義務的|Wearing seat belts is mandatory.
metropolitan|adj.|大都市的|The metropolitan area has ten million people.
migrant|n.|移民、移工|Migrant workers send money home.
neighbourhood|n.|社區、街坊|The neighbourhood has a strong community spirit.
obesity|n.|肥胖症|Childhood obesity is a growing concern.
overwhelming|adj.|壓倒性的、難以承受的|The evidence for climate change is overwhelming.
pedestrian|n.|行人|The street is now open only to pedestrians.
pollution|n.|污染|Air pollution is worst in winter.
priority|n.|優先事項|Safety is the top priority.
prohibit|v.|禁止|The law prohibits smoking in public places.
promote|v.|促進、推廣|The campaign aims to promote healthy eating.
prospect|n.|前景、可能性|Graduates face good job prospects.
recreation|n.|娛樂、消遣|Parks provide space for recreation.
regulate|v.|管理、規範|The government regulates food safety.
renewable|adj.|可再生的|Renewable energy is becoming cheaper.
residential|adj.|住宅的|This is a quiet residential area.
restriction|n.|限制|There are restrictions on water use in summer.
revenue|n.|收入、稅收|Tourism brings in significant revenue.
rural|adj.|鄉村的|Rural areas often lack good internet.
sanitation|n.|公共衛生、衛生設施|Poor sanitation spreads disease.
scheme|n.|計畫、方案|The bike-sharing scheme is popular.
sedentary|adj.|久坐的|A sedentary lifestyle increases health risks.
shortage|n.|短缺|There is a shortage of nurses.
sophisticated|adj.|精密的、複雜的|Phones now have sophisticated cameras.
statistics|n.|統計數據|Statistics show crime has fallen.
subsidy|n.|補助金|Farmers receive a subsidy from the state.
suburb|n.|郊區|Many families move to the suburbs.
surveillance|n.|監視|Surveillance cameras are common in cities.
tackle|v.|處理、對付|We must tackle the causes of poverty.
tertiary|adj.|高等(教育)的、第三的|Tertiary education should be free.
tuition|n.|學費、教學|Tuition fees have doubled in ten years.
unemployment|n.|失業(率)|Unemployment fell to four percent.
urbanisation|n.|都市化|Urbanisation puts pressure on housing.
vulnerable|adj.|脆弱的、易受傷害的|The elderly are vulnerable to heatwaves.
welfare|n.|福利、福祉|Animal welfare laws were strengthened.
workload|n.|工作量|Teachers complain about their heavy workload.`;


const TFNG=['TRUE','FALSE','NOT GIVEN'];
const TOEFL_P=[
 {t:'Desert survivors',p:'Cacti survive in deserts where rain may fall only a few times a year. Their thick stems store water, and a waxy coating reduces evaporation. Instead of broad leaves, most cacti have spines, which shade the plant and lose far less moisture. Many species also open their pores only at night, when the air is cooler, so that they can take in carbon dioxide without losing much water.',
  q:[{q:'Why do many cacti open their pores at night?',o:['To take in carbon dioxide while losing less water','To attract nocturnal insects','Because sunlight damages their spines','To release stored water into the air'],a:0},
     {q:'The word "coating" in the passage is closest in meaning to',o:['layer','root','flower','spine'],a:0}]},
 {t:'Light in the deep sea',p:'In the deep ocean, where sunlight never reaches, many animals produce their own light. This ability, called bioluminescence, results from a chemical reaction inside special cells. Some fish use a glowing lure to attract prey toward their mouths. Others flash light to confuse predators, or cover their undersides with a faint glow so that their shadow disappears against the dim water above.',
  q:[{q:'According to the passage, what causes bioluminescence?',o:['A chemical reaction in special cells','Reflected sunlight','Heat from volcanic vents','Electricity in sea water'],a:0},
     {q:'Why might an animal glow faintly on its underside?',o:['To hide its shadow from animals below','To keep its body warm','To see the sea floor','To communicate with ships'],a:0}]},
 {t:'Ancient trade routes',p:'Long before modern shipping, networks of overland trade routes linked China with the Mediterranean. Few merchants traveled the whole distance. Instead, goods passed from trader to trader through a chain of markets and oasis towns. Along with silk and spices, these routes carried ideas, religions, and technologies such as papermaking, which spread slowly westward over several centuries.',
  q:[{q:'What does the passage say about most merchants?',o:['They traveled only part of the route','They traveled from China to the Mediterranean','They avoided oasis towns','They traded only silk'],a:0},
     {q:'Papermaking is mentioned as an example of',o:['a technology that spread along the routes','a product too fragile to transport','an idea that failed to spread','a tax paid by merchants'],a:0}]},
 {t:'How glaciers shape valleys',p:'As glaciers move downhill, they act like enormous files. Rocks frozen into the base of the ice scrape the ground beneath, slowly deepening and widening valleys. A river valley usually has a narrow V shape, but a valley carved by a glacier is broad with steep sides, forming a U shape. When the ice melts, it leaves behind piles of rock and sediment called moraines.',
  q:[{q:'How does a glacier deepen a valley?',o:['Rocks in its base scrape the ground','Melting water dissolves the rock','Its weight causes earthquakes','Wind blows the sediment away'],a:0},
     {q:'A valley carved by a glacier is typically',o:['U-shaped with steep sides','V-shaped and narrow','completely flat','filled with moraines before the ice melts'],a:0}]},
 {t:'Why bees dance',p:'When a honeybee finds a rich source of flowers, it returns to the hive and performs a "waggle dance." The direction of the dance tells other bees which way to fly in relation to the sun, while the length of the waggle shows how far away the flowers are. Researchers once doubted that insects could share such precise information, but experiments with artificial feeders have repeatedly confirmed the idea.',
  q:[{q:'What does the length of the waggle indicate?',o:['The distance to the flowers','The number of flowers','The direction of the sun','The age of the bee'],a:0},
     {q:'What can be inferred about early researchers?',o:['Some were skeptical that bees could communicate precisely','They built the first artificial hives','They believed bees followed smells only','They proved bees could see colors'],a:0}]},
 {t:'The rise of cities',p:'The first cities appeared only after farming produced a surplus of food. Once fewer people were needed to grow crops, others could become potters, priests, soldiers, or traders. This specialization encouraged the invention of writing, which was first used mainly to record taxes and trade. In this sense, cities were both a result of agriculture and a catalyst for many later innovations.',
  q:[{q:'According to the passage, what made the first cities possible?',o:['A surplus of food from farming','The invention of writing','The arrival of soldiers','Trade with distant empires'],a:0},
     {q:'Why does the author call cities "a catalyst"?',o:['They encouraged later innovations','They caused farming to decline','They were built near volcanoes','They stopped people from trading'],a:0}]}
];
const IELTS_P=[
 {t:'Community gardens',p:'Over the past decade, community gardens have appeared on rooftops and empty lots in many cities. Supporters say the gardens give residents access to fresh vegetables and a place to meet neighbours. A recent survey in one city found that most gardeners were over fifty, although organisers are now running weekend workshops to attract younger people. Critics argue that the land could be used for much-needed housing.',
  q:[{q:'Most community gardeners in the surveyed city were over fifty.',o:TFNG,a:0},{q:'The gardens have reduced food prices in the city.',o:TFNG,a:2}]},
 {t:'Working from home',p:'Since 2020, the number of people working from home at least part of the week has risen sharply. Many employees report saving time and money on commuting. However, some managers worry that remote staff miss out on informal learning from colleagues. A study of software firms found that productivity stayed roughly the same after the switch, but new employees took longer to feel part of their team.',
  q:[{q:'According to the study, productivity fell sharply after the switch to remote work.',o:TFNG,a:1},{q:'New employees at the software firms took longer to feel part of their team.',o:TFNG,a:0}]},
 {t:'A bottle deposit scheme',p:'In 2019, a coastal town introduced a deposit scheme for plastic bottles. Shoppers pay a small extra charge when buying a drink and get the money back when they return the empty bottle. Within a year, the number of bottles found on local beaches had fallen by more than half. The town council now plans to extend the scheme to glass and cans.',
  q:[{q:'The deposit scheme currently includes glass bottles.',o:TFNG,a:1},{q:'Bottle litter on local beaches more than halved within a year.',o:TFNG,a:0}]},
 {t:'Paying for university',p:'Tuition fees at universities vary widely between countries. In some nations, tertiary education is free for citizens and funded through taxes. Elsewhere, students pay high fees and often graduate with large loans. Supporters of free education argue that it improves access for students from low-income families, while opponents say it places a heavy burden on taxpayers who never attend university.',
  q:[{q:'In every country, students graduate with large loans.',o:TFNG,a:1},{q:'Free university education was first introduced in Europe.',o:TFNG,a:2}]},
 {t:'Older people and technology',p:'Older adults are often described as reluctant users of technology, yet recent figures suggest the picture is changing. In one national survey, almost two thirds of people over seventy now use a smartphone every day, mainly for video calls with family. Libraries in several towns run free classes where teenagers teach seniors how to use banking apps, and organisers say both groups enjoy the sessions.',
  q:[{q:'According to the survey, most people over seventy use a smartphone daily.',o:TFNG,a:0},{q:'The free library classes are paid for by banks.',o:TFNG,a:2}]},
 {t:'Street photography and privacy',p:'Street photography captures unposed moments of everyday life in public places. In some countries, it is legal to photograph people in the street without asking, although publishing the images for advertising usually requires consent. Many photographers argue that candid shots preserve an honest record of their time. However, privacy groups point out that social media allows a single image to spread to millions of viewers within hours.',
  q:[{q:'Using street photographs in advertising usually requires permission.',o:TFNG,a:0},{q:'Privacy groups want street photography to be banned completely.',o:TFNG,a:2}]}
];

/* ---------- 雅思口說寶典 ---------- */
const PITFALLS=[
 ['徹底戒掉文謅謅的書面連接詞','少用 thereby、hence、thus、moreover（口語聽起來像在背公文，且 thereby 極易接錯子句）。口語改用 So、Therefore、As a result、Plus、On top of that。'],
 ['丟掉制式開場白','不要每篇 Part 2 都背 "Today, I would like to talk about..."，改用自然的聊天切入法，例如 "Oh, I\'ve got the perfect story for this..."、"To be honest, the first person who pops into my head is..."。'],
 ['未來計畫別只會用 would','Part 1 和 2 講確定的未來計畫時，切換成道地的 I\'m gonna...（務必帶出 \'m）；到 Part 3 嚴肅討論社會趨勢再切回 will / is likely to，展現語境切換能力（Register）。'],
 ['緊盯 P / F 與氣音','咬準雙唇爆破音 P（privacy、properly、supply）與上齒輕咬下唇的 F（offer、life），不被周遭口音帶偏。'],
 ['精準度永遠大於冷門 GRE 單字','寧可用簡單字組成的道地習語（hanging by a thread、keep it low-key），把腦力留給 he/she、過去式、複數 s、以及 avoid + V-ing。']
];
const STORIES=[
 {t:'桃園機場助人經驗',cue:'Describe a time when you helped a stranger.',use:'幫助陌生人、難忘的工作經歷、解決緊急危機、令你自豪的事、團隊合作',kw:['Taoyuan Airport / hectic shift','lost tourist / wrong terminal','language barrier / hanging by a thread','stick my neck out / radioed gate','sweating / hugely relieved'],
  text:`Well, one experience that really stands out in my mind happened over a year ago when I was working at Taoyuan Airport.
At that time, I was on a pretty hectic shift near the departure gates when I spotted a foreign tourist who looked completely lost and panicked. I approached him and quickly realized his flight was boarding in just twenty minutes, yet somehow he had ended up in the totally wrong terminal.
Things got really intense because there was a language barrier, plus he had an overwhelming amount of luggage. To make matters worse, his chance of catching the plane was literally hanging by a thread since the shuttle train had just pulled away. Instead of just pointing him in the right direction, I decided to stick my neck out and guide him there myself. We practically sprinted through the airport together, which was super exhausting, while I radioed the gate staff to hold the flight for a few extra minutes.
In the end, we made it to the gate just in time, and he actually caught his flight. Looking back, even though I was sweating like crazy, I felt hugely relieved, and honestly, it gave me a massive sense of accomplishment.`},
 {t:'女朋友生日遲到大反轉',cue:'Describe a time when you were late for an important event.',use:'重要活動遲到、突發事件、印象深刻的聚會、愉快的夜晚、出乎意料的驚喜',kw:['2 years ago / ex-GF birthday','dressed to the nines / secret friends','traffic delay / 1 hr late / angry','restaurant surprise / thrilled','leave earlier / in case'],
  text:`Oh, I've got the perfect story for this. It happened about two years ago back when I was still at university.
I was going on a date with my ex-girlfriend to celebrate her birthday. We had both dressed to the nines, and I had booked a really nice restaurant, ordered flowers, and even secretly invited our close friends to surprise her.
However, on my way to pick up the flowers, I encountered a major traffic delay. Honestly, it was such a demanding scenario. The cars weren't moving an inch, and I was getting super frustrated. As a result, I showed up an entire hour late, and as you can imagine, she was really disappointed and mad at me.
Luckily, the whole mood flipped the second we walked into the restaurant. Our friends suddenly jumped out with the birthday cake, and she was completely blown away and extremely thrilled. I felt hugely relieved right away!
At the end of the day, that night taught me an invaluable lesson: no matter how well you plan, you should always leave earlier in case unexpected situations pop up.`},
 {t:'重大決定：放棄升遷離職進修',cue:'Describe an important decision you made.',use:'艱難決定、對結果開心的重要決定、近期改變、改變重要想法、職涯轉折',kw:['quitting job / supervisor asked','lost spark / hesitant','loved coworkers vs. no fulfillment','flew to Cebu / international peers','comfort zone / life-changing'],
  text:`To be honest, the toughest decision I've ever had to make was quitting my previous job. Right before I left, my supervisor actually pulled me aside and asked, "Hey, do you want to be promoted?" My coworkers were super excited for me, yet in the end, I didn't go for it.
You see, I used to be really passionate and full of energy at work, but one day, that spark was just gone. I was pretty hesitant at first because I genuinely loved my teammates and got a real sense of accomplishment working with them. On the other hand, I no longer felt any fulfillment in my daily duties, you know what I mean?
After thinking it over for a few days, I finally handed in my resignation and flew to Cebu to attend an English language school. Even though the intensive schedule has been pretty demanding and I barely get enough sleep, studying alongside my mentors and international peers has boosted my confidence tremendously.
Looking back, stepping out of my comfort zone turned out to be a life-changing decision that is setting me up for a much stronger professional career.`},
 {t:'幫女友跨縣市搬家',cue:'Describe a time when driving or a car was very useful to you.',use:'開車/交通工具的重要性、不喜歡的短途旅行、極度疲累的一天、幫助親近的人',kw:['6 months ago / move another city','plenty of stuff / PC & mirror','stairs / exhausting / strained back','loaded car / smoothly','no license / straight to hospital'],
  text:`Honestly, a time when driving really saved the day was about half a year ago, when my girlfriend asked me to help her move to a new apartment in another city.
As I recall, she had plenty of stuff. I'm talking about a heavy desktop computer, boxes of clothes, and even a huge full-length mirror she used to check her outfits and style her hair. Carrying all those heavy items up and down the stairs was ridiculously exhausting, and I actually strained my back halfway through.
Eventually, I managed to fit everything into the car, and we drove to her new place smoothly without breaking anything valuable.
Looking back, if I hadn't had a driver's license and a car that day, the whole move would have been an absolute nightmare. Trying to carry heavy items by hand on public transport would've probably put me straight in the hospital!`},
 {t:'台北與九份「天空之城」天燈之旅',cue:'Describe a city or place you would recommend to visit.',use:'推薦旅遊地、想再去一次的城市、擁擠的地方、傳統文化體驗、電影取景地',kw:['Taipei / modern + culture','Jiufen / Castle in the Sky','winding bumpy roads','traditional architecture / pineapple cake','sky lanterns / memorable'],
  text:`When it comes to a place I'd definitely recommend, the first city that comes to mind is Taipei, Taiwan's capital. What I love about it is that Taipei is not only a modern metropolis, but also a place that strikes a great balance between culture and nature.
Just outside the city, there's a super scenic mountain town called Jiufen. It's hugely popular with Japanese tourists because its nostalgic narrow alleys and teahouses are said to have inspired Hayao Miyazaki's classic animated movie, Castle in the Sky. Now, to be fair, getting there isn't the easiest. Visitors have to ride along winding and bumpy mountain roads for quite a while.
Still, once you get past that journey, I can assure anyone that it's totally worth it. You get to see eye-opening traditional architecture and snack on scrumptious local treats, like pineapple cakes. On top of that, there's a famous spot nearby where people release sky lanterns to make wishes. Watching thousands of glowing sky lanterns float up into the night sky honestly makes the whole trip truly memorable.`},
 {t:'夢想小生意：鄉村蛋糕下午茶店',cue:'Describe a small business you would like to start.',use:'想開創的小生意、長久目標/抱負、未來的夢想事業、喜歡的甜點／咖啡廳',kw:['cozy bakery / countryside','big cities vs. quiet towns','I\'m gonna offer / scrumptious cakes','rich & mellow coffee / unwind','target customers / hectic schedule'],
  text:`If I ever get the chance to start my own business, I'm gonna open a cozy bakery out in the countryside.
The thing is, because of fast urban development, usually only people living in big cities have easy access to high-quality dessert shops. So I'm gonna bring that simple joy to a quieter town by offering scrumptious, custom-made cakes paired with rich and mellow coffee. Honestly, that combo is a real treat for any dessert lover.
Plus, in my mind, if you're going to start a business, you might as well do something you're genuinely passionate about. For me, that's baking sweet treats that help people unwind. After all, good desserts are essential for pure pleasure and stress relief. So my target customers are basically going to be anyone who needs a sweet little break from their hectic schedule, just like me!`},
 {t:'澳洲海灘救生員',cue:'Describe a short-term job you would like to do in a foreign country.',use:'想在國外做的短期工作、有趣或重要的職業、想嘗試的新事物、運動相關工作',kw:['lifeguard / Australia','no office job / breathtaking ocean','take on challenges / fitness','sweltering / hanging by a thread','stick necks out / huge relief'],
  text:`If I could pick any short-term job abroad, I'd definitely go for working as a lifeguard in Australia.
Honestly, I'm just not a typical desk-job kind of guy. Being surrounded by breathtaking scenery and a vibrant ocean every day would be a real treat for me. Plus, I love taking on challenges, and working outdoors like that is gonna seriously boost my fitness and energy levels.
Of course, it wouldn't be all sunshine and fun, especially during the humid and sweltering summer season. Lifeguards deal with super demanding scenarios, like rescuing panicked swimmers who get caught in strong currents. In those critical moments when someone's life is literally hanging by a thread, you have to stick your neck out and jump straight into action.
At the end of the day, I genuinely love helping people, and I think nothing beats that rush of huge relief and sense of accomplishment after a successful rescue. It'd definitely be an eye-opening adventure and an invaluable life lesson.`},
 {t:'愛拍照的死黨 Fish',cue:'Describe a friend who enjoys taking photos.',use:'喜歡拍照的朋友、發小／老友、一起旅行的夥伴、有趣的人',kw:['Fish / go way back','"What are you doing?!" / broken English joke','eye for detail / Instagram','Japan temples / get carried away','annoyed vs. capturing the moment'],
  text:`Haha, the first person who immediately pops into my head is my best friend. His nickname is Fish, and we go way, way back; we've actually known each other since elementary school.
He's got this hilarious habit: he loves throwing out random English phrases like, "What are you doing?!" in a super dramatic tone. You know how everyone has that one friend who only knows a tiny bit of English, yet insists on speaking it all the time? Honestly, his English is a total disaster, haha. I mean, let's just say his real talents lie in other fields, like photography!
He genuinely has an amazing eye for detail and always manages to snap super photogenic shots, so our friends constantly ask him to take pictures for our Instagram stories. Last year, we went to Japan together and visited several temples, and his photos captured some truly scenic and breathtaking views. The only catch is, he completely gets carried away and loses track of time behind the camera, which got me a bit annoyed when I was starving and wanted to move on to the next spot!
Still, despite his broken English and taking forever at one spot, he's super gifted at capturing the moment, so I still love having him as my personal photographer.`},
 {t:'嚴格又幽默的心理學教授',cue:'Describe an older person you admire.',use:'尊敬的年長者、印象深刻的課程、受歡迎的人、影響你很深的老師、教你新技能的人',kw:['psychology prof / freshman','strict attendance / high standards','however / approachable / crack jokes','many failed vs. plenty of knowledge','analyze moods / invaluable lesson'],
  text:`Someone older than me whom I genuinely admire is my university psychology professor. I actually met him back when I was a freshman taking his class.
At first, he came across as super serious and intimidating. He had a really strict attitude toward attendance and high academic standards. He wouldn't tolerate anyone skipping class because he genuinely wanted us to master the subject, rather than just skating through for an easy pass.
However, aside from that strict side, he was actually really approachable and courteous outside of class. Since psychology can get pretty heavy and hard to absorb, he often cracked jokes during his lectures to make us laugh and keep everyone awake and focused.
Even though a bunch of students actually failed his course because of his high standards, I gained plenty of valuable knowledge from him. To this day, I can still apply what I learned to read people's emotions and moods, which is why he gave me such an invaluable lesson.`},
 {t:'打烊前暖心的蛋糕店',cue:'Describe a time when you received good service.',use:'獲得優質服務、親切的店員、難忘的購物體驗、陌生人的善意、特別場合的食物',kw:['huge sweet tooth / ex-GF birthday','traffic delay / past closing / off duty','hanging by a thread / panicked','stick neck out / go extra mile / custom message','scrumptious / 5-star Google review'],
  text:`I still remember this one time I got extraordinary service at a local cake shop a couple of years ago. It was actually my ex-girlfriend's birthday. Since I have a huge sweet tooth and love sharing good desserts with people I care about, I had planned to grab her favorite signature cake right after finishing a hectic shift at work.
Of course, things didn't go as planned. I encountered a major traffic delay on the way. By the time I rushed through the doors, it was already past closing time, and the staff were off duty and mopping up. I was totally panicked because I had zero backup gift, and my surprise dinner was hanging by a thread.
Luckily, one staff member saw how stressed I looked and decided to stick his neck out for me and go the extra mile. Even though he was clearly tired, he stayed super approachable and courteous. He reopened the counter, carefully packed the cake, and even wrote a custom birthday message on the box for me.
In the end, I made it to the restaurant just in time, and the cake was scrumptious, rich, and mellow, which totally saved the night. I appreciated his heartwarming gesture so much that I left a five-star review on Google Maps right away. Looking back, it really showed me how a small act of kindness can turn someone's whole day around.`},
 {t:'用針線做 DIY 玩偶與烘焙的女友',cue:'Describe a person who is good at making things by hand.',use:'擅長做手工的人、有創造力的朋友、送朋友的禮物、喜歡下廚／烘焙的人',kw:['girlfriend / eye for detail','baking + sewing DIY plush toys','needle & thread / one-of-a-kind / 1 day','scrumptious desserts','gets carried away / remind her / masterpiece'],
  text:`When it comes to making things by hand, my girlfriend is hands down the most talented person I know.
She really has an eye for detail, which makes her amazing at making DIY crafts, from baking cakes to sewing adorable DIY plush toys using just a needle and thread. As I recall, just last month she stitched a one-of-a-kind plush toy for me by following some tutorials she found online. I was genuinely surprised. It was honestly eye-opening that she finished the whole thing in a single day, and it turned out super cute and neat.
On top of that, she's an incredible cook and baker; the desserts she makes are always scrumptious, rich, and mellow. The funny thing is, whenever she gets into a project, she totally gets carried away and loses track of time, so I constantly have to remind her to take a break when we have other plans!
All in all, I deeply admire her talent and craftsmanship. Pretty much everything she makes by hand feels like a little masterpiece.`},
 {t:'時尚穿搭：Zara、馬丁鞋與現代男性品味',cue:'Describe a person who likes to dress well, or your own interest in fashion.',use:'喜歡打扮／時尚的人、日常衣服穿搭、特殊場合穿著、個人熱情、逛街習慣',kw:['fashion-conscious / university','low-key oversized T vs. dressed to the nines / Dr. Martens','Zara & Uniqlo / tactile feel over pricey brands','carried away / Korean, city-boy, Japanese','modern men / take pride in appearance'],
  text:`To be honest, fashion and styling myself actually play a pretty big role in my daily life. I'd say I'm quite a fashion-conscious guy, and I genuinely enjoy putting together different outfits depending on where I'm going.
My interest actually started back in university when I realized how much your clothes affect your first impression and mood. On normal weekdays or when I just want to keep it low-key, I usually throw on something casual and comfy, like an oversized T-shirt and sneakers. However, whenever I go to a special event, like a wedding or a romantic date, I love getting dressed to the nines in a sharp blazer and Dr. Martens leather shoes, and of course, spending a little time styling my hair in a trendy Korean fashion.
When I shop for clothes, I'd much rather hit brick-and-mortar stores like Zara or Uniqlo than splurge on pricey designer pieces, because I care way more about the tactile feel and fit of the fabric than just a brand's logo. Sometimes I even get carried away spending hours mixing and matching different looks in front of the mirror, like Korean minimalist, American city-boy, or Japanese oversized styles.
At the end of the day, I strongly believe it's equally important for modern men to take pride in their appearance. For me, dressing well isn't about showing off; it's a fun, creative way to express who I am, and stepping out in a solid outfit always boosts my confidence.`},
 {t:'萬用救命轉折：街邊美食水土不服',cue:'Describe a trip or a place where something went wrong.',use:'陌生題急救：直接接 However（旅遊/地點/聚會/糟糕經歷）；加橋接句可用於建築/賽事/購物；禁用於純人物/科技/法律/書籍題',kw:['street food / appetizing','however / let\'s say','kissing the toilet bowl / 3 days','food poisoning / raw food','aside from disaster / still eye-opener'],
  text:`Everything was going great, and the local street food looked super appetizing, so I tried a bit of everything. However, I... let's say I ended up kissing the toilet bowl for three days straight! Haha, to put it politely, I got pretty bad food poisoning, which definitely taught me to be way more careful with raw food when traveling.
Still, aside from that little disaster, the place itself was genuinely an eye-opener, and I'd honestly still go back!`}
];
const P3=[
 {topic:'Working Abroad',q:'Have you worked abroad? Will you grab a chance to work abroad?',part:1,f:'Part 1 延伸',a:`No, I haven't worked abroad yet, though I'd love to grab the chance. Working overseas is an awesome way to meet international friends and experience a totally different lifestyle. In Taiwan, I mostly hang out with local buddies, whereas living in a place like Australia lets you immerse yourself in a multicultural environment. So if the right opportunity comes along, I'm definitely gonna go for it.`},
 {topic:'Working Abroad',q:'Is working abroad common in your country?',f:'PEEL',a:`It varies from person to person, but generally speaking, yes, especially among young graduates. This is largely driven by the fact that modern society puts a great deal of stress on people from both school and work. Take Taiwanese graduates as a prime example; many fly to Australia for a working holiday so they can step back and rethink their careers. Therefore, going abroad has become a popular way for youngsters to explore their future despite their hectic schedules.`},
 {topic:'Photography',q:'Why do some people not mind others walking into their shot?',f:'AREA',a:`Well, it really comes down to how they view photography. Essentially, many people see it as a form of real-life art and want to capture the moment as authentically as possible. For instance, street photographers often prefer candid shots of everyday life rather than staged poses, as those unscripted scenes are the best way to preserve genuine memories. However, on the other hand, if tourists are trying to snap a clean portrait at a famous landmark, having strangers photobomb the background can definitely be frustrating.`},
 {topic:'Photography',q:'Why do tourists like taking photos while travelling?',f:'PEEL',a:`Primarily, people love taking photos while traveling to preserve memories so they can reminisce about their trips years later. For example, whenever tourists visit traditional temples in Japan, they take plenty of pictures to look back on and share stories with family back home. In short, photography has become an indispensable part of modern travel.`},
 {topic:'Photography',q:"Do you think it's OK to take photos everywhere?",f:'AREA',a:`That's a bit of a gray area. It really depends on the setting. On the one hand, street photographers argue that art shouldn't be overly restricted, so they enjoy taking candid shots in public spaces. However, on the other hand, taking photos everywhere can seriously invade others' privacy. Some people take strangers' privacy for granted and post photos online without permission, which is clearly disrespectful.`},
 {topic:'Shopping & Economy',q:'Can consumption drive economic growth?',f:'PEEL',a:`Certainly, consumption plays a pivotal role in driving economic growth. Fundamentally, the economy relies heavily on supply and demand. When consumer spending on retail and dining rises, businesses expand production and hire more staff, which consequently boosts the entire economy.`},
 {topic:'Shopping & Economy',q:'What are the advantages and disadvantages of shopping online?',f:'AREA',a:`I view online shopping as a double-edged sword. One clear advantage is pure convenience. People can order almost anything from home in seconds using their smartphones. However, on the other hand, items ordered online sometimes look completely different from what you expect in a brick-and-mortar store, and dealing with a complicated return policy can be a headache. Therefore, despite the boom in e-commerce, physical stores remain indispensable.`},
 {topic:'Shopping & Economy',q:'Why do some people not like shopping in small shops?',f:'PEEL',a:`Off the top of my head, the main downside is that small shops usually offer limited choices, meaning shoppers can only browse a narrow range of brands and sizes. In contrast, major shopping malls bring together huge varieties from around the globe. As a result, customers in smaller stores often feel restricted and end up settling for items they don't truly love.`},
 {topic:'Shopping & Economy',q:'Why are shopping malls so popular in Taiwan?',f:'PEEL',a:`Mostly because large malls offer an incredible variety of goods and entertainment all under one roof. For instance, whether shoppers are looking for luxury goods, daily necessities, or just a nice place to dine in air-conditioning, they can handle everything in a single trip. Consequently, malls save time and satisfy all their needs in one convenient spot.`},
 {topic:'Art, Creativity & Education',q:'Does art, like music or theater, have an impact on society?',f:'PEEL',a:`Certainly, art forms like music and theater have a profoundly positive impact on society. Essentially, they provide a vital emotional outlet that helps people unwind from the pressures of a fast-paced, demanding society. For instance, listening to music or catching a live show after a grueling workday allows individuals to temporarily recharge. Therefore, the arts are indispensable for public mental well-being.`},
 {topic:'Art, Creativity & Education',q:'Is it good to have creative people in a team?',f:'AREA',a:`It really depends on the balance of the team. On the one hand, having creative thinkers in a company sparks fresh ideas and innovation, making the business far more adaptable to change. However, on the other hand, if a team lacks practical, detail-oriented members, those brilliant ideas may never be executed properly. Ultimately, striking a balance between creativity and practical execution is what makes a team thrive.`},
 {topic:'Art, Creativity & Education',q:'Do children these days still like doing arts and crafts?',f:'AREA',a:`It largely depends on their personalities and upbringing. On the one hand, many modern kids spend hours staring at digital screens, which completely lacks a real tactile feel. Having said that, when children actually get involved in hands-on experiences like DIY crafts or drawing on paper with real pens, it sparks a completely different, irreplaceable sense of accomplishment.`},
 {topic:'Art, Creativity & Education',q:'Do you think art classes are important for children?',f:'PEEL',a:`Definitely. Schools should expose children to art and music because holistic development is crucial at a young age. If kids only focus on exam-heavy subjects like math and science, they might miss out on invaluable life lessons about creativity and emotional expression, which could narrow their future career paths. Consequently, a well-rounded education requires both analytical skills and artistic appreciation.`},
 {topic:'Elderly & Generation Gap',q:'What kinds of things do the elderly remember for a long time?',f:'PEEL',a:`Generally speaking, senior citizens tend to hold onto the most joyful and most challenging milestones in their lives. For instance, those who lived through wars or economic hardship remember those intense struggles for decades, whereas joyful moments like their wedding day bring a sense of nostalgia even in their later years. Therefore, emotionally powerful experiences always leave the deepest mark.`},
 {topic:'Elderly & Generation Gap',q:'What sports are popular among older people?',f:'PEEL',a:`In Taiwan, the most common activities among older people are strolling in local parks and jogging at a slow pace. The main reason is that low-impact exercises aren't overly demanding on their knees, which significantly lowers the risk of getting injured. As a result, gentle daily workouts remain the top choice for seniors.`},
 {topic:'Elderly & Generation Gap',q:'Why is there a generation gap between the young and the old?',f:'AREA',a:`In my view, the generation gap is inherently driven by rapid shifts in lifestyle and technology. Younger generations grow up in a fast-paced lifestyle relying heavily on digital messaging, whereas senior citizens generally value face-to-face communication, which inevitably leads to misunderstandings. Having said that, plenty of older people today are becoming surprisingly tech-savvy, which really helps bridge the generation gap.`},
 {topic:'Elderly & Generation Gap',q:"Has older people's life quality improved compared to the past?",f:'PEEL',a:`Definitely, their quality of life has improved dramatically compared to decades ago. This is largely thanks to breakthroughs in modern technology and healthcare. In developed countries, advanced medical care allows senior citizens to receive timely treatment and enjoy much longer, healthier retirements.`}
];
const P1Q=['Do you work or are you a student?','What do you usually do on weekends?','Do you like shopping? Where do you usually shop?','Do you like taking photos?','Do you have a sweet tooth?','How do you usually get around your city?','Do you prefer staying at home or going out?','Do you like wearing fashionable clothes?','What kind of weather do you like?','Are you a morning person or a night owl?'];
const PRON=[
 ['skinny','skiing','拉長 ee 唸兩拍：SKEE-ing','滑雪'],['review to upset','refuse to accept','refuse 字尾震動 z；accept 重音在後','拒絕接受'],['prefer','prevent','咬清楚結尾 -vent：pri-VENT','預防、避免'],['tours','tools','舌尖頂上門牙發 l，不捲舌','工具'],['cream','quit','雙唇圓起發 kw-，收 t','辭職、放棄'],['moon','mood','尾音彈出 d，不是鼻音 n','情緒、心情'],['core','cold','放慢做出 l + d 兩段感','寒冷'],['war','world','放慢做出 l + d 兩段感','世界'],['listen','lesson','開口發「咧」，不是「哩」','課、教訓'],['srow','through','咬舌吹氣再捲舌：THROO','透過'],['prov-ly','properly','中間雙唇爆破音 p','妥善地'],['suddenly','certainly','中間有捲舌 r','當然'],['adventurely','eventually','不順就直接說 finally','最終'],['mentro','metro','「梅-戳」，沒有 n 的音','地鐵'],['sky lawner','sky lantern','「藍-疼」','天燈'],['wedding roads','winding roads','「歪恩-丁」','蜿蜒的路'],['assume anyone','assure anyone','「阿-許爾」，向人保證','保證'],['artitecture','architecture','中間是 k 音','建築'],['appreciated him','approached him','走近他','走近、接洽'],['fright','flight','咬準 l','航班'],['plan','plane','咬準 l；plane 長音 ei','飛機'],['over-warming','overwhelming','「歐文-威爾明」','龐大的'],['hanging by street','hanging by a thread','咬舌 th 加 r','千鈞一髮'],['swreating','sweating','沒有 r 的音','流汗'],['backing','baking','baking 烘焙','烘焙'],['sweat','sewing','sewing 唸「搜-英」','縫紉'],['toys-on','tutorials','「圖-托-瑞-爾斯」','教學課程'],['career away','get carried away','「凱-瑞德」','忘乎所以'],['cloudy','crowded','咬準 /kr/','擁擠的'],['space','pace','沒有 s','配速、步調'],['adversity','advertisements','或說 ads','廣告'],['photogranic','photogenic','重音在 JEN','上相的'],['psychological class','psychology','課程與主修用名詞','心理學'],['fiver-cy','privacy','雙唇爆破音 p','隱私'],['over','offer','氣音 f','提供'],['spy','supply','咬出 p','供給'],['sitting for','settle for','舌尖頂上顎發 l','勉為其難接受'],['Italy','the elderly','或說 senior citizens','年長者'],['Twitter','theater','咬舌 th','戲劇'],['storing','strolling','有 l','散步'],['dramastic','dramatically','沒有 s','大幅地'],['rewind','unwind','un- 開頭','放鬆']
].map(([bad,good,tip,zh])=>({bad,good,tip,zh}));
const GRAM=[
 ['avoid to argue','avoid arguing','avoid 後面 100% 接 V-ing 或名詞'],['avoid to decide','avoid making decisions','avoid 後面 100% 接 V-ing 或名詞'],['good at remember','good at remembering','介系詞後面的動詞必改 V-ing'],['after pick up','after picking up','介系詞後面的動詞必改 V-ing'],['..., thereby the city grew.','..., so the city grew. / As a result, the city grew.','口語戒掉 thereby，改用 So / Therefore / As a result'],['a fashion person','a fashion-conscious person','有時尚意識的人'],['a oversized T-shirt','an oversized T-shirt','母音開頭的字前面用 an'],['buying pricy','buying pricey designer pieces','pricey 是形容詞，後面要接名詞'],['over than the reputation of brand',"more than just a brand's reputation",'「更在乎…勝過…」用 more ... than'],['To be honestly','To be honest','固定搭配不亂改'],['According from','According to','固定搭配不亂改'],['I feel relaxable','I feel relaxed','形容人的感受用 -ed'],['I feel stressful','I feel stressed','形容人用 -ed，形容事情用 -ing'],['make me more energy','boost my energy levels','energy 是名詞；形容詞是 energetic'],['touch music','expose children to music','讓孩子接觸音樂'],['make us feel funny','make us laugh','funny 是滑稽好笑，有趣好玩用 fun'],['developing country (醫療發達)','developed countries','醫療與經濟發達＝已開發國家（-ed）'],['modern technique (現代科技)','modern technology','科技產品用 technology'],['draw a photo','take a photo','拍照用 take，畫畫用 draw a picture'],['Go to home','Go home','home 前面不加 to'],['Self-challenge','Challenge myself','挑戰自我用動詞片語'],['Talk to friends (敘舊)','Catch up with friends','敘舊聊近況'],['12 kl','12 km','公里縮寫是 km'],['plenty of friend','plenty of friends','plenty of / several / many 後的可數名詞必加 s'],['a lot of luggages','a lot of luggage','luggage、stuff 是不可數名詞，不加 s'],['hang by thread','hang by a thread','習語必加冠詞 a'],['in case it will rain','in case it rains','in case 後面不加 will'],['by mean of','by means of','means 必加 s'],['the odd is on my side','the odds are on my side','odds 是複數，加 the']
].map(([bad,good,why])=>({bad,good,why}));
const WRITE=[
 {id:'w1',exam:'IELTS',type:'Task 2',min:250,time:40,lv:'mid',q:'Some people believe that shopping online will eventually replace shopping in physical stores. To what extent do you agree or disagree?'},
 {id:'w2',exam:'IELTS',type:'Task 2',min:250,time:40,lv:'mid',q:'In many countries, young people choose to work abroad for a year or two after graduating. Do the advantages of this trend outweigh the disadvantages?'},
 {id:'w3',exam:'IELTS',type:'Task 2',min:250,time:40,lv:'hard',q:'Some people think art and music lessons are a waste of time and schools should focus on subjects like maths and science. Discuss both views and give your own opinion.'},
 {id:'w4',exam:'IELTS',type:'Task 2',min:250,time:40,lv:'hard',q:'Taking photos of strangers in public places and posting them online has become common. Is this a positive or negative development?'},
 {id:'w5',exam:'TOEFL',type:'Academic Discussion',min:100,time:10,lv:'mid',q:'Professor: This week we are looking at technology and older adults. Should governments spend public money teaching senior citizens to use digital technology, or would that money be better spent elsewhere? Why?\nKelly: Yes. Banking, health care and even shopping are moving online, so seniors who cannot use apps are left behind.\nAndrew: I disagree. Families can teach their own grandparents. The money should go to hospitals and nursing care instead.'},
 {id:'w6',exam:'TOEFL',type:'Academic Discussion',min:100,time:10,lv:'mid',q:'Professor: Many cities are turning car lanes into bike lanes and pedestrian streets. Is this a good use of public space? Explain your view.\nMaria: Definitely. Fewer cars means cleaner air, and people spend more money in shops when they can walk around.\nJun: Not always. In places with hot weather or long distances, people still need cars, and traffic just moves to other streets.'}
];
return {TOEFL_RAW,IELTS_RAW,TFNG,TOEFL_P,IELTS_P,PITFALLS,STORIES,P3,P1Q,PRON,GRAM,WRITE};
})();
