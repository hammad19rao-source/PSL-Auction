(() => {
  'use strict';

  const purseLimit = 51;
  const minSquad = 15;
  const maxSquad = 20;
  const maxOverseas = 8;
  const tiers = { Platinum: 4.5, Diamond: 2, Gold: 1, Emerging: 0.6 };
  const tierOrder = { Platinum: 0, Diamond: 1, Gold: 2, Emerging: 3 };
  const teams = [
    { id:'karachi', name:'Karachi Kings', short:'KK', color:'#55a8f4', city:'KARACHI' },
    { id:'islamabad', name:'Islamabad United', short:'IU', color:'#ed604e', city:'ISLAMABAD' },
    { id:'lahore', name:'Lahore Qalandars', short:'LQ', color:'#9acb44', city:'LAHORE' },
    { id:'hyderabad', name:'Hyderabad Kingsmen', short:'HK', color:'#ef9d4a', city:'HYDERABAD' },
    { id:'quetta', name:'Quetta Gladiators', short:'QG', color:'#b687e2', city:'QUETTA' },
    { id:'peshawar', name:'Peshawar Zalmi', short:'PZ', color:'#f0ca47', city:'PESHAWAR' },
    { id:'pindiz', name:'Rawalpindiz', short:'RWP', color:'#72bfd0', city:'RAWALPINDI' },
    { id:'multan', name:'Multan Sultans', short:'MS', color:'#68c99a', city:'MULTAN' }
  ];
  const countries = {
    Pakistan:['Pakistan','🇵🇰'], England:['England','🏴'], Australia:['Australia','🇦🇺'],
    'New Zealand':['New Zealand','🇳🇿'], 'South Africa':['South Africa','🇿🇦'],
    'West Indies':['West Indies','🏝️'], 'Sri Lanka':['Sri Lanka','🇱🇰'], Bangladesh:['Bangladesh','🇧🇩'],
    Afghanistan:['Afghanistan','🇦🇫'], Ireland:['Ireland','🇮🇪'], Zimbabwe:['Zimbabwe','🇿🇼'],
    Nepal:['Nepal','🇳🇵'], Scotland:['Scotland','🏴'], Netherlands:['Netherlands','🇳🇱'],
    USA:['USA','🇺🇸'], UAE:['UAE','🇦🇪'], Oman:['Oman','🇴🇲']
  };

  // The pool uses franchise-eligible T20 names and omits known age-40+ players.
  const seeds = [];
  function add(country, role, names) {
    names.split('|').map(n => n.trim()).filter(Boolean).forEach(name => seeds.push({ name, country, role }));
  }
  add('Pakistan','Batter','Babar Azam|Fakhar Zaman|Shan Masood|Saud Shakeel|Abdullah Shafique|Haider Ali|Omair Bin Yousuf|Tayyab Tahir|Sahibzada Farhan|Kamran Ghulam|Muhammad Riazullah|Muhammad Zulkifal|Mohammad Huraira|Imran Butt|Saad Ali|Zain Abbas|Sharoon Siraj|Farhan Yousuf|Azan Awais|Sameer Minhas|Muhammad Faiq|Ali Imran|Sharjeel Khan|Sharoon Siraj|Mohammad Taha|Umar Siddiq|Khalid Usman|Abdul Faseeh|Abbas Ali|Razaullah|Saad Khan|Hussain Talat|Khurram Manzoor|Umar Amin|Ahsan Ali|Ammad Butt|Sami Aslam|Rizwan Hussain|Rameez Raja Jr|Shahzaib Khan|Abdul Samad|Rohail Nazir|Mohammad Akhlaq|Shayan Jahangir|Mohammad Shahzad|Saif Badar|Ali Shan|Mohammad Faizan|Agha Salman|Hammad Azam|Umair Masood|Saqlain Mushtaq Jr|Abdul Wahid Bangalzai|Jalat Khan|Basit Ali|Naveed Malik|Asad Shafiq|Mohammad Junaid|Khushdil Shah|Mohammad Irfan Khan|Abdullah Fazal|Qasim Akram|Danish Aziz|Jahanzaib Sultan|Muhammad Zulkifal|Ali Raza|Mohammad Faiq|Azan Awais|Mohammad Suleman|Hamza Nazar|Shahzaib Bhatti|Saim Ayub');
  add('England','Batter','James Vince|Dawid Malan|Jason Roy|Will Smeed|Tom Banton|Harry Brook|Ben Duckett|Alex Hales|Phil Salt|Jonny Bairstow|Liam Livingstone|Will Jacks|Sam Hain|Tom Kohler-Cadmore|Joe Clarke|Dan Lawrence|Tom Abell|Jordan Cox|Ben Allison|George Garton');
  add('Australia','Batter','Jake Fraser-McGurk|Ashton Turner|Jake Weatherald|Max Bryant|Usman Khawaja|Tim David|Aaron Hardie|Cooper Connolly|Matt Renshaw|Matthew Short|Marcus Harris|Hilton Cartwright|Jake Lehmann|Mackenzie Harvey|Josh Brown|Sam Heazlett');
  add('New Zealand','Batter','Mark Chapman|Will Young|Chad Bowes|Finn Allen|Glenn Phillips|Rachin Ravindra|Tim David|Daryl Mitchell|Kane Williamson|Tom Blundell|Henry Nicholls|Nick Kelly|Dean Foxcroft|Katene Clarke|Dale Phillips');
  add('South Africa','Batter','Rilee Rossouw|Reeza Hendricks|Tony de Zorzi|David Miller|Aiden Markram|Rassie van der Dussen|Tristan Stubbs|Matthew Breetzke|Dewald Brevis|Ryan Rickelton|Donovan Ferreira|Jordan Hermann|Jason Smith|Ethan Bosch|Leus du Plooy|Rubin Hermann');
  add('West Indies','Batter','Brandon King|Evin Lewis|Shamarh Brooks|Rovman Powell|Shimron Hetmyer|Nicholas Pooran|Andre Fletcher|Johnson Charles|Sherfane Rutherford|Brandon McMullen|Kirk McKenzie|Alick Athanaze|Keacy Carty|Evin Lewis|Kadeem Alleyne|Ackeem Auguste|Quentin Sampson');
  add('Sri Lanka','Batter','Avishka Fernando|Charith Asalanka|Pathum Nissanka|Kusal Mendis|Bhanuka Rajapaksa|Dinesh Chandimal|Kusal Perera|Kamindu Mendis|Sadeera Samarawickrama|Niroshan Dickwella|Dhananjaya de Silva|Ashen Bandara|Nuwanidu Fernando|Lahiru Udara');
  add('Bangladesh','Batter','Towhid Hridoy|Litton Das|Najmul Hossain Shanto|Parvez Hossain Emon|Tanzid Hasan Tamim|Mahmudullah|Shamim Hossain|Afif Hossain|Yasir Ali|Zakir Hasan|Mominul Haque|Rishad Hossain|Akbar Ali|Jaker Ali|Tawhid Hridoy');
  add('Afghanistan','Batter','Ibrahim Zadran|Rahmanullah Gurbaz|Hazratullah Zazai|Sediqullah Atal|Darwish Rasooli|Najibullah Zadran|Usman Ghani|Mohammad Ishaq|Wafiullah Tarakhil|Zubaid Akbari|Bahir Shah|Mohammad Shahzad');
  add('Ireland','Batter','Paul Stirling|Harry Tector|Lorcan Tucker|Ross Adair|Harry Tector|Gareth Delany|Stephen Doheny|Neil Rock|Tim Tector|Murray Commins');
  add('Nepal','Batter','Kushal Bhurtel|Rohit Paudel|Aasif Sheikh|Kushal Malla|Aarif Sheikh|Gyanendra Malla|Sundeep Jora|Dev Khanal|Pratis GC|Bhim Sharki');
  add('Zimbabwe','Batter','Brian Bennett|Tadiwanashe Marumani|Wesley Madhevere|Craig Ervine|Clive Madande|Dion Myers|Milton Shumba|Innocent Kaia|Johnathan Campbell|Tadiwanashe Marumani');
  add('Pakistan','Keeper','Mohammad Rizwan|Haseebullah Khan|Mohammad Haris|Azam Khan|Rohail Nazir|Khawaja Mohammad Nafay|Muhammad Akhlaq|Muhammad Ghazi Ghori|Bismillah Khan|Saad Baig|Umair Masood|Rizwanullah|Rehan Afridi|Noman Ali');
  add('England','Keeper','Jos Buttler|Sam Billings|Tom Moores|Ben Foakes|Michael Pepper|Jamie Smith|Phil Salt|Tom Banton|Jordan Cox|Lachlan Shaw|Samuel Harper|Alex Davies');
  add('Australia','Keeper','Josh Philippe|Ben McDermott|Alex Carey|Mitchell Hay|Josh Inglis|Jake Doran|Matthew Gilkes|Harry Nielsen|Connor McInerney|Ben Dunk');
  add('New Zealand','Keeper','Tom Latham|Tim Seifert|Devon Conway|Max Chu|Dane Cleaver|Cam Fletcher|Lachlan Shaw|Mitchell Hay');
  add('South Africa','Keeper','Heinrich Klaasen|Quinton de Kock|Ryan Rickelton|Kyle Verreynne|Donovan Ferreira|Connor Esterhuizen|Sinethemba Qeshile|Matthew Breetzke');
  add('West Indies','Keeper','Nicholas Pooran|Johnson Charles|Andre Fletcher|Shai Hope|Jewel Andrew|Tevin Imlach|Joshua Da Silva|Brandon King');
  add('Sri Lanka','Keeper','Kusal Mendis|Kusal Perera|Dinesh Chandimal|Niroshan Dickwella|Sadeera Samarawickrama|Lahiru Udara|Anjala Bandara|Minod Bhanuka');
  add('Bangladesh','Keeper','Litton Das|Jaker Ali|Nurul Hasan|Akbar Ali|Zakir Hasan|Shahriar Komol|Parvez Hossain Emon');
  add('Afghanistan','Keeper','Rahmanullah Gurbaz|Mohammad Ishaq|Ikram Alikhil|Afsar Zazai|Shahidullah Kamal');
  add('Ireland','Keeper','Lorcan Tucker|Stephen Doheny|Neil Rock|Murray Commins');
  add('USA','Keeper','Monank Patel|Andries Gous|Shayan Jahangir|Saiteja Mukkamalla|Adit Gorawara|Shehan Jayasuriya');
  add('Netherlands','Keeper','Scott Edwards|Max O’Dowd|Michael Levitt|Noah Croes');
  add('Pakistan','All-rounder','Imad Wasim|Faheem Ashraf|Aamer Yamin|Amir Jamal|Arafat Minhas|Iftikhar Ahmed|Salman Ali Agha|Shadab Khan|Mohammad Nawaz|Saim Ayub|Qasim Akram|Mubasir Khan|Amad Butt|Hammad Azam|Hassan Khan|Danish Aziz|Khushdil Shah|Hussain Talat|Musa Khan|Agha Salman|Arafat Minhas|Mehran Mumtaz|Momin Qamar|Abu Zar|Afnan Khan|Ali Shabbir|Fahad Amin|Faham-ul-Haq|Mohammad Taha|Khawaja Arham|Hassan Khan|Ali Usman|Wasim Akram Jr|Dian Forrester|Mohammad Sarwar Afridi|Mohammad Rameez Jr|Ubaid Shah|Maqbool Ahmed');
  add('England','All-rounder','Tom Curran|Liam Dawson|Will Jacks|Liam Livingstone|Moeen Ali|Sam Curran|Rehan Ahmed|Benny Howell|Jordan Thompson|Paul Walter|Dan Mousley|Jacob Bethell|Will Smeed|George Garton|David Willey|Jamie Overton|Jack Wildermuth|Scott Currie|Ben Stokes|Lewis Gregory|Sam Hain|Liam Scott');
  add('Australia','All-rounder','Glenn Maxwell|Marcus Stoinis|Mitchell Marsh|Cameron Green|Will Sutherland|Moises Henriques|Ashton Agar|Aaron Hardie|Jack Wildermuth|Daniel Sams|Beau Webster|Hilton Cartwright|Cooper Connolly|Liam Scott|Ben Manenti|D’Arcy Short|Jason Behrendorff|Will Sutherland');
  add('New Zealand','All-rounder','Michael Bracewell|Jimmy Neesham|Mitchell Santner|Rachin Ravindra|Daryl Mitchell|Glenn Phillips|James Neesham|Cole McConchie|Michael Rippon|Josh Clarkson|Dean Foxcroft|Nathan Smith|Zak Foulkes|Brett Hampton|Doug Bracewell|Logan van Beek|Bas de Leede');
  add('South Africa','All-rounder','Marco Jansen|Wiaan Mulder|George Linde|Aiden Markram|Donovan Ferreira|Dwaine Pretorius|Delano Potgieter|Evan Jones|Jason Smith|Andile Phehlukwayo|Patrick Kruger|Eathan Bosch|Senuran Muthusamy|Dewald Brevis');
  add('West Indies','All-rounder','Andre Russell|Jason Holder|Romario Shepherd|Carlos Brathwaite|Kyle Mayers|Odean Smith|Fabian Allen|Rovman Powell|Roston Chase|Keemo Paul|Dwayne Smith|Sherfane Rutherford|Matthew Forde|Justin Greaves|Akeal Hosein|Kieron Pollard|Shamar Springer|Raymon Reifer');
  add('Sri Lanka','All-rounder','Dasun Shanaka|Wanindu Hasaranga|Dhananjaya de Silva|Kamindu Mendis|Dunith Wellalage|Angelo Mathews|Thisara Perera|Chamika Karunaratne|Dushan Hemantha|Sahan Arachchige|Janith Liyanage|Lahiru Samarakoon');
  add('Bangladesh','All-rounder','Shakib Al Hasan|Mehidy Hasan Miraz|Mahmudullah|Afif Hossain|Mahedi Hasan|Mohammad Saifuddin|Mosaddek Hossain|Soumya Sarkar|Shamim Hossain|Rishad Hossain|Tanzim Hasan Sakib|Hasan Mahmud|Towhid Hridoy');
  add('Afghanistan','All-rounder','Mohammad Nabi|Azmatullah Omarzai|Gulbadin Naib|Rashid Khan|Karim Janat|Sharafuddin Ashraf|Mohammad Saleem|Samiullah Shinwari|Nangyal Kharoti|Ijaz Ahmadzai|Khalil Gurbaz');
  add('Ireland','All-rounder','Curtis Campher|Gareth Delany|George Dockrell|Andy McBrine|Gavin Hoey|Fionn Hand|Barry McCarthy|Mark Adair');
  add('Zimbabwe','All-rounder','Sikandar Raza|Ryan Burl|Sean Williams|Tony Munyonga|Luke Jongwe|Ryan Burl|Wellington Masakadza|Brad Evans|Roy Kaia|Johnathan Campbell');
  add('Nepal','All-rounder','Dipendra Singh Airee|Kushal Malla|Gulshan Jha|Sompal Kami|Karan KC|Pawan Sarraf|Bibek Yadav|Lalit Rajbanshi|Sundeep Jora');
  add('Scotland','All-rounder','Brandon McMullen|Richie Berrington|Chris Greaves|Michael Leask|Jack Jarvis|Mark Watt|George Munsey|Safyaan Sharif');
  add('Netherlands','All-rounder','Bas de Leede|Logan van Beek|Colin Ackermann|Roelof van der Merwe|Saqib Zulfiqar|Tim Pringle|Noah Croes|Zach Lion-Cachet');
  add('UAE','All-rounder','Muhammad Waseem|Basil Hameed|Aayan Afzal Khan|Ali Naseer|Rohan Mustafa|Vriitya Aravind|Aayan Khan|Khalid Shah');
  add('Oman','All-rounder','Aqib Ilyas|Zeeshan Maqsood|Ayaan Khan|Kashyap Prajapati|Naseem Khushi|Shoaib Khan');
  add('Pakistan','Bowler','Shaheen Shah Afridi|Naseem Shah|Haris Rauf|Mohammad Hasnain|Mohammad Amir|Mohammad Wasim Jr|Ihsanullah|Mir Hamza|Shahnawaz Dahani|Rumman Raees|Khurram Shahzad|Ubaid Shah|Hunain Shah|Usama Mir|Zaman Khan|Abrar Ahmed|Faisal Akram|Zahid Mehmood|Asif Afridi|Arif Yaqoob|Sufyan Muqeem|Usman Tariq|Sajid Khan|Noman Ali|Sameen Gul|Arshad Iqbal|Shehzad Gul|Aqib Javed|Niaz Khan|Fawad Ali|Mohammad Azab|Mohammad Junaid|Shahid Aziz|Abdul Subhan|Ahmad Hassan|Ahmed Hussain|Asif Mehmood|Afaq Afridi|Junaid Khan|Mohammad Sarwar Afridi|Mohammad Huzaifa|Mohammad Sayyam|Saqlain Nawaz|Rizwan Mehmood|Taimur Khan|Nisar Ahmed|Razaullah|Ali Majid|Ali Razzaq|Naveed Ahmed|Ali Shabbir|Kaleem Sana|Mirza Mamoon Imtiaz|Mohammad Hamza|Mohammad Adil|Mohammad Akram|Mohammad Amir Khan|Muhammad Rohid Khan|Mir Hamza Sajjad|Rizwanullah|Sirajuddin|Wasim Akram|Aamer Jamal|Mohammad Abbas Afridi|Aqib Ilyas|Muhammad Imran|Shah Raza Naqvi|Abdul Samad|Mohammad Ismail|Mohammad Ammar|Maaz Khan|Syed Tayyab Abbas|Saad Masood|Sufiyan Muqeem|Ali Raza|Zain Abbas|Khuzaima Bin Tanveer|Mohammad Salman Mirza|Aamir Jamal|Salman Irshad|Mohammad Zeeshan');
  add('England','Bowler','Reece Topley|Tymal Mills|Chris Jordan|Richard Gleeson|Saqib Mahmood|Adil Rashid|Jofra Archer|Mark Wood|Josh Tongue|Luke Wood|Olly Stone|David Willey|Tom Helm|George Garton|Brydon Carse|John Turner|Matt Parkinson|Liam Norwell|Nathan Sowter|Sam Cook|Matt Henry|Sonny Baker|Naseem Shah');
  add('Australia','Bowler','Josh Hazlewood|Mitchell Starc|Pat Cummins|Nathan Ellis|Adam Zampa|Tanveer Sangha|Riley Meredith|Billy Stanlake|Peter Hatzoglou|Mark Steketee|Lance Morris|Jhye Richardson|Spencer Johnson|Xavier Bartlett|Kane Richardson|Riley Meredith|Ben Dwarshuis|Jason Behrendorff|Sean Abbott|Andrew Tye|Todd Murphy');
  add('New Zealand','Bowler','Trent Boult|Lockie Ferguson|Tim Southee|Matt Henry|Adam Milne|Ish Sodhi|Ben Sears|Jacob Duffy|Kyle Jamieson|Blair Tickner|William O’Rourke|Fergus O’Neill|Ajaz Patel|Rachin Ravindra|Lizaad Williams|Paul van Meekeren');
  add('South Africa','Bowler','Kagiso Rabada|Anrich Nortje|Lungi Ngidi|Tabraiz Shamsi|Keshav Maharaj|Ottneil Baartman|Lizaad Williams|Gerald Coetzee|Nandre Burger|Bjorn Fortuin|Lutho Sipamla|Dane Paterson|Beuran Hendricks|Nqabayomzi Peter|Eathan Bosch|Daryn Dupavillon|Lutho Sipamla|Junior Dala|Hardus Viljoen');
  add('West Indies','Bowler','Alzarri Joseph|Jayden Seales|Obed McCoy|Gudakesh Motie|Shamar Joseph|Sheldon Cottrell|Akeal Hosein|Oshane Thomas|Ravi Rampaul|Shannon Gabriel|Matthew Forde|Romario Shepherd|Keemo Paul|Hayden Walsh Jr|Jaden Carmichael|Javelle Glen');
  add('Sri Lanka','Bowler','Matheesha Pathirana|Maheesh Theekshana|Dilshan Madushanka|Asitha Fernando|Dushmantha Chameera|Vijayakanth Viyaskanth|Jeffrey Vandersay|Binura Fernando|Nuwan Thushara|Pramod Madushan|Eshan Malinga|Dunith Wellalage|Kasun Rajitha|Lahiru Kumara|Akila Dananjaya|Nuwanidu Fernando');
  add('Bangladesh','Bowler','Taskin Ahmed|Mustafizur Rahman|Shoriful Islam|Hasan Mahmud|Tanzim Hasan Sakib|Nahid Rana|Rishad Hossain|Mehidy Hasan Miraz|Ebadot Hossain|Nasum Ahmed|Taijul Islam|Shakib Al Hasan|Rakibul Hasan|Rejaur Rahman Raja|Mukidul Islam|Ripon Mondol');
  add('Afghanistan','Bowler','Naveen-ul-Haq|Fazalhaq Farooqi|Mujeeb Ur Rahman|Noor Ahmad|Qais Ahmad|Fareed Ahmad Malik|Zahir Khan|Khalil Ahmed|Mohammad Saleem Safi|Bilal Sami|Wafadar Momand|Nangyal Kharoti|Rashid Khan|Azmatullah Omarzai');
  add('Ireland','Bowler','Josh Little|Mark Adair|Barry McCarthy|Graham Hume|Craig Young|Benjamin White|Matthew Humphreys|Fionn Hand|Curtis Campher|Josh Little');
  add('Zimbabwe','Bowler','Blessing Muzarabani|Richard Ngarava|Tendai Chatara|Brad Evans|Wellington Masakadza|Luke Jongwe|Victor Nyauchi|Faraz Akram|Ainsley Ndlovu|Trevor Gwandu|Clive Madande|Brandon Mavuta');
  add('Nepal','Bowler','Sandeep Lamichhane|Karan KC|Sompal Kami|Lalit Rajbanshi|Abinash Bohara|Kushal Malla|Pratis GC|Gulshan Jha|Bhim Sharki');
  add('Scotland','Bowler','Safyaan Sharif|Brad Wheal|Mark Watt|Chris Sole|Charlie Cassell|Brandon McMullen|Jack Jarvis|Michael Leask|Chris Greaves');
  add('Netherlands','Bowler','Paul van Meekeren|Fred Klaassen|Logan van Beek|Timm van der Gugten|Vivian Kingma|Aryan Dutt|Kyle Klein|Brandon Glover|Saqib Zulfiqar');
  add('USA','Bowler','Ali Khan|Saurabh Netravalkar|Jasdeep Singh|Nosthush Kenjige|Harmeet Singh|Jessy Singh|Juanoy Drysdale|Shadley van Schalkwyk|Ehsan Adil');
  add('UAE','Bowler','Junaid Siddique|Zahoor Khan|Karthik Meiyappan|Aayan Afzal Khan|Muhammad Jawadullah|Sanchit Sharma|Saqib Manshad|Raja Akifullah Khan');
  add('Oman','Bowler','Bilal Khan|Kaleemullah|Fayyaz Butt|Aqib Ilyas|Shakeel Ahmed|Samay Shrivastava|Nadeem Khan|Rafiullah');

  // A short set of additional active associate and franchise names keeps the draft pool full.
  add('UAE','Batter','Vriitya Aravind|Kashyap Prajapati|Alishan Sharafu|Muhammad Zohaib|Aryansh Sharma|Mayank Chowdary');
  add('USA','Batter','Aaron Jones|Milind Kumar|Corey Anderson|Nitish Kumar|Shubham Ranjane|Monank Patel');
  add('Oman','Batter','Kashyap Prajapati|Shoaib Khan|Aqib Ilyas|Khalid Kail|Sufyan Mehmood');
  add('Pakistan','Batter','Muhammad Shehzad|Abdul Wahid Bangalzai|Raja Hamza Waheed|Musa Khan|Muhammad Ammar|Shahzaib Khan|Fahad Munir');
  add('England','All-rounder','Liam Scott|Jordan Clark|Rehan Ahmed|Ethan Brookes|Liam Patterson-White|Dan Mousley');
  add('Australia','Bowler','Ben Dwarshuis|Jack Edwards|Tom Rogers|Tom Whitney|Patrick Dooley|Gurinder Sandhu');
  add('South Africa','Bowler','Kwena Maphaka|Nqaba Peter|Codi Yusuf|Mihlali Mpongwana|Tshepo Moreki');
  add('Bangladesh','Bowler','Tanzim Hasan Sakib|Shoriful Islam|Hasan Mahmud|Ebadot Hossain|Rakibul Hasan');
  add('Afghanistan','Batter','Mohammad Ishaq|Wafiullah Tarakhil|Sediqullah Atal|Darwish Rasooli');
  add('Ireland','All-rounder','Gavin Hoey|Fionn Hand|Gareth Delany|Curtis Campher');
  add('Scotland','Batter','Ollie Hairs|Charlie Tear|Finlay McCreath|Tom Bruce');
  add('Netherlands','Batter','Michael Levitt|Zach Lion-Cachet|Noah Croes|Tim van der Gugten');
  add('Nepal','Batter','Dev Khanal|Bhim Sharki|Kushal Bhurtel|Aarif Sheikh');
  add('Zimbabwe','All-rounder','Tony Munyonga|Roy Kaia|Wellington Masakadza|Brad Evans');
  add('West Indies','Bowler','Shamar Springer|Shamar Joseph|Jayden Seales|Naveen Bidaisee');
  add('New Zealand','Bowler','Ben Sears|Fergus O’Neill|Zak Foulkes|William O’Rourke');
  const platinum = new Set('Babar Azam|Mohammad Rizwan|Shaheen Shah Afridi|Shadab Khan|Naseem Shah|Haris Rauf|Fakhar Zaman|Saim Ayub|Salman Ali Agha|Sahibzada Farhan|Mohammad Amir|Andre Russell|Jos Buttler|Liam Livingstone|Rashid Khan|Trent Boult|Mitchell Starc|Josh Hazlewood|Nicholas Pooran|Heinrich Klaasen|Wanindu Hasaranga|David Miller|Glenn Maxwell|Shakib Al Hasan|Kane Williamson|Aiden Markram'.split('|'));
  const diamond = new Set('Imad Wasim|Faheem Ashraf|Iftikhar Ahmed|Mohammad Nawaz|Mohammad Haris|Azam Khan|Abdullah Shafique|Saud Shakeel|Haseebullah Khan|Rilee Rossouw|Colin Munro|Mark Chapman|James Vince|Dawid Malan|Rassie van der Dussen|Kyle Mayers|Jason Holder|Evin Lewis|Brandon King|Dasun Shanaka|Charith Asalanka|Kusal Mendis|Kusal Perera|Litton Das|Mehidy Hasan Miraz|Daniel Sams|Tom Curran|Michael Bracewell|Jimmy Neesham|Daryl Mitchell|Tim David|Marcus Stoinis|Mitchell Marsh|Adam Zampa|Lockie Ferguson|Kagiso Rabada|Anrich Nortje|Mustafizur Rahman|Taskin Ahmed|Naveen-ul-Haq|Fazalhaq Farooqi|Mujeeb Ur Rahman|Josh Little|Paul Stirling|Sikandar Raza|Blessing Muzarabani|Bhanuka Rajapaksa|Avishka Fernando|Reeza Hendricks|Evin Lewis|Rovman Powell|Andre Fletcher|Shakib Al Hasan|Mohammad Nabi|David Willey|Chris Jordan|Reece Topley|Tabraiz Shamsi|Keshav Maharaj|Alzarri Joseph|Jayden Seales|Gudakesh Motie|Matheesha Pathirana|Dushmantha Chameera|Sandeep Lamichhane|Sikandar Raza|Mohammad Wasim Jr|Abrar Ahmed|Ihsanullah|Usama Mir|Zaman Khan'.split('|'));
  const gold = new Set('Shan Masood|Tayyab Tahir|Haider Ali|Omair Bin Yousuf|Kamran Ghulam|Muhammad Haris|Rohail Nazir|Khawaja Mohammad Nafay|Mohammad Hasnain|Mir Hamza|Shahnawaz Dahani|Rumman Raees|Khurram Shahzad|Ubaid Shah|Hunain Shah|Faisal Akram|Zahid Mehmood|Arif Yaqoob|Usman Tariq|Qasim Akram|Mubasir Khan|Aamer Yamin|Amir Jamal|Hussain Talat|Mehran Mumtaz|Muhammad Riazullah|Muhammad Zulkifal|Mohammad Huraira|Mohammad Azam|Kusal Perera|Dinesh Chandimal|Pathum Nissanka|Towhid Hridoy|Parvez Hossain Emon|Najmul Hossain Shanto|Tanzid Hasan Tamim|Rahmanullah Gurbaz|Ibrahim Zadran|Hazratullah Zazai|George Munsey|Harry Tector|Lorcan Tucker|Tom Latham|Devon Conway|Finn Allen|Glenn Phillips|Rachin Ravindra|Dewald Brevis|Tristan Stubbs|Ryan Rickelton|Quinton de Kock|Romario Shepherd|Sherfane Rutherford|Johnson Charles|Shai Hope|Wanindu Hasaranga|Matheesha Pathirana|Dilshan Madushanka|Asitha Fernando|Dunith Wellalage|Maheesh Theekshana|Mustafizur Rahman|Shoriful Islam|Hasan Mahmud|Nahid Rana|Rishad Hossain|Azmatullah Omarzai|Noor Ahmad|Qais Ahmad|Sediqullah Atal|Curtis Campher|Harry Brook|Will Jacks|Sam Curran|Phil Salt|Tom Banton|Rehan Ahmed|Sam Billings|Jake Fraser-McGurk|Josh Philippe|Ben McDermott|Usman Khawaja|Cooper Connolly|Will Sutherland|Marco Jansen|Wiaan Mulder|George Linde|Ottneil Baartman|Richard Ngarava|Ryan Burl|Brian Bennett|Dipendra Singh Airee|Kushal Malla|Bas de Leede|Logan van Beek|Brandon McMullen|Chris Greaves|Monank Patel|Andries Gous|Ali Khan|Saurabh Netravalkar'.split('|'));

  // Distinct eligible names are spread across roles and countries in a 300-player pool.
  const excludedPlayers = new Set(['mohammad nabi','mahmudullah','craig ervine','ravi rampaul','dwayne smith','gyanendra malla','asad shafiq','ben dunk','khurram manzoor','khalid usman','aqib javed','roelof van der merwe','khalil ahmed','sean williams','noman ali']);
  const uniqueSeeds = seeds.filter((p, i, a) => !excludedPlayers.has(p.name.toLowerCase()) && a.findIndex(x => x.name.toLowerCase() === p.name.toLowerCase()) === i);
  function spreadRole(role, quota, localQuota) {
    const countries = new Map();
    uniqueSeeds.filter(p=>p.role===role).forEach(p=>{if(!countries.has(p.country))countries.set(p.country,[]);countries.get(p.country).push(p);});
    const local=countries.get('Pakistan')||[];local.sort(()=>Math.random()-.5);
    const foreign=[...countries.entries()].filter(([name])=>name!=='Pakistan').map(([,list])=>list).flat();
    foreign.sort(()=>Math.random()-.5);
    const result=local.splice(0,localQuota);const buckets=new Map();
    foreign.forEach(p=>{if(!buckets.has(p.country))buckets.set(p.country,[]);buckets.get(p.country).push(p);});
    const overseas=[...buckets.values()];let progressed=true;
    while(result.length<quota&&progressed){progressed=false;for(const list of overseas){if(list.length&&result.length<quota){result.push(list.shift());progressed=true;}}}
    return result;
  }
  const seedPool = [...spreadRole('Batter',75,35),...spreadRole('Keeper',45,12),...spreadRole('All-rounder',80,35),...spreadRole('Bowler',100,42)];
  if(seedPool.length<300){const picked=new Set(seedPool.map(p=>p.name.toLowerCase()));uniqueSeeds.filter(p=>!picked.has(p.name.toLowerCase())).slice(0,300-seedPool.length).forEach(p=>seedPool.push(p));}
  const pool = seedPool.map((p, i) => {
    const tier = platinum.has(p.name) ? 'Platinum' : diamond.has(p.name) ? 'Diamond' : gold.has(p.name) ? 'Gold' : 'Emerging';
    const profile = p.role === 'Batter' ? 'Top-order run maker' : p.role === 'Keeper' ? 'Wicketkeeper-batter' : p.role === 'All-rounder' ? 'Two-skill match winner' : 'Attack leader';
    const nation = countries[p.country] || [p.country,'🌍'];
    const ratingBase = { Platinum:90, Diamond:82, Gold:72, Emerging:60 }[tier];
    const hash = [...p.name].reduce((s,c)=>s+c.charCodeAt(0), i*13);
    return { ...p, id:`p${i+1}`, tier, base:tiers[tier], rating:Math.min(99,ratingBase+(hash%9)), flag:nation[1], profile, style:p.role==='Bowler'?'Pace & spin threat':p.role==='All-rounder'?'Batting · bowling':p.role==='Keeper'?'Gloves · middle order':'Top order · boundary hitter' };
  });

  const $ = id => document.getElementById(id);
  const views = ['landingView','setupView','lobbyView','joinView','auctionView','squadView'];
  let mode = 'solo';
  let selectedTeam = null;
  let currentTeamId = null;
  let hostPeer = null;
  let hostConnections = [];
  let hostConnection = null;
  let roomCode = '';
  let roomName = 'Manager';
  let peerOpened = false;
  let isHost = false;
  let isClient = false;
  let soundOn = true;
  let toastTimer = 0;
  let currentFilter = 'All';
  let queueFilter = 'All';
  let selectedSquadTeam = 'all';
  let timerHandle = 0;
  let lotTimerHandle = 0;
  let aiTurnHandle = 0;
  let autosaveHandle = 0;
  let state = null;
  let modalAction = null;

  const team = id => teams.find(t=>t.id===id);
  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const teamColorStyle = t => `--team:${t.color}`;
  function changeView(id) { views.forEach(v=>$(v).classList.toggle('hidden',v!==id)); window.scrollTo(0,0); }
  function toast(message) { const el=$('toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2300); }
  function beep(freq=660,duration=.07) { if(!soundOn) return; try { const c=new (window.AudioContext||window.webkitAudioContext)(); const o=c.createOscillator(),g=c.createGain(); o.frequency.value=freq;o.type='sine';g.gain.setValueAtTime(.035,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+duration);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+duration); } catch {} }
  function showModal(title,html,eyebrow='AUCTION RULEBOOK') { modalAction=null;$('modalOkay').querySelector('span').textContent='Got it';$('modalTitle').textContent=title;$('modalContent').innerHTML=html;$('modalEyebrow').textContent=eyebrow;$('modalBackdrop').classList.remove('hidden'); }
  function hideModal() { $('modalBackdrop').classList.add('hidden'); }
  function rulesHtml() { return `<div class="rule-line"><span>Team purse</span><b>51 crore maximum</b></div><div class="rule-line"><span>Squad size</span><b>${minSquad} minimum · ${maxSquad} maximum</b></div><div class="rule-line"><span>Overseas players</span><b>8 maximum per franchise</b></div><div class="rule-line"><span>Local players</span><b>Pakistan cricketers</b></div><div class="rule-line"><span>Player pool</span><b>${pool.length} eligible players · no India · under 40</b></div><div class="rule-line"><span>Platinum</span><b>4.5 cr base</b></div><div class="rule-line"><span>Diamond</span><b>2.0 cr base</b></div><div class="rule-line"><span>Gold</span><b>1.0 cr base</b></div><div class="rule-line"><span>Emerging</span><b>0.6 cr base</b></div><div class="rule-line"><span>Opening window</span><b>10 seconds · no bid = unsold</b></div><div class="rule-line"><span>After a bid</span><b>5 seconds · last bidder wins</b></div><p style="margin:14px 0 0">AI franchises take turns, weigh player role and category, and keep their bids within a planned purse. Pass closes the lot immediately for the current highest bidder, or marks it unsold if nobody has bid. Minimum bids rise by 0.2–1.0 cr as the price climbs. Every team keeps at least 0.6 cr per open minimum roster place. If a squad is short after the pool, unsold players return once; any remaining minimum slots are completed at base price. Player ratings and sale prices are mock gameplay values.</p>`; }
  function setupMode(m) {
    mode=m;selectedTeam=null;
    $('setupContinue').classList.remove('hidden');
    $('roomFields').classList.toggle('hidden',m==='solo');$('roomCodeField').classList.toggle('hidden',m!=='join');
    if(m==='solo'){$('setupEyebrow').textContent='QUICK START';$('setupTitle').textContent='Choose your franchise.';$('setupSub').textContent='One team is yours. Seven sharp AI managers are waiting.';}
    if(m==='create'){$('setupEyebrow').textContent='PRIVATE AUCTION';$('setupTitle').textContent='Host your room.';$('setupSub').textContent='Choose your franchise, name the room, and invite your friends.';}
    if(m==='join'){$('setupEyebrow').textContent='ROOM CODE';$('setupTitle').textContent='Pick your franchise.';$('setupSub').textContent='Your code is in. Choose an open franchise to take your seat.';}
    $('setupContinue').disabled=true;$('setupContinue').querySelector('span').textContent=m==='solo'?'Start solo auction':m==='create'?'Create room':'Join room';
    $('teamSelectGrid').innerHTML=teams.map(t=>`<button class="team-option" data-team="${t.id}" style="${teamColorStyle(t)}"><span class="team-emblem">${t.short}</span><span><strong>${t.name}</strong><small>${t.city} · 51.0 CR</small></span></button>`).join('');
    $('teamSelectGrid').querySelectorAll('.team-option').forEach(el=>el.addEventListener('click',()=>{
      selectedTeam=el.dataset.team;$('teamSelectGrid').querySelectorAll('.team-option').forEach(x=>x.classList.toggle('selected',x===el));$('setupContinue').disabled=false;
    }));
    if(m==='join' && $('joinCode').value) $('roomCodeInput').value=$('joinCode').value;
    changeView('setupView');
  }
  function teamCard(t, selected=false) { return `<button class="team-option${selected?' selected':''}" data-team="${t.id}" style="${teamColorStyle(t)}"><span class="team-emblem">${t.short}</span><span><strong>${t.name}</strong><small>${t.city} · 51.0 CR</small></span></button>`; }
  function setMode(m) { setupMode(m); }

  function makeState(userTeam, opts={}) {
    const ordered=[...pool].sort((a,b)=>tierOrder[a.tier]-tierOrder[b.tier] || (Math.random()-.5));
    const participants=opts.participants||{};
    return {
      status:'active', mode:opts.mode||'solo', roomCode:opts.code||'', lot:0, queue:ordered.map(p=>p.id),
      totalLots:ordered.length,unsoldPool:[],reoffer:false,current:null,currentBid:0,highTeam:null,deadlineAt:0,clockRemaining:0,timerMode:'opening',aiPassed:[],aiCursor:0,teams:Object.fromEntries(teams.map(t=>[t.id,{id:t.id,purse:purseLimit,squad:[],manager:participants[t.id]?.name|| (t.id===userTeam?roomName:'AI Manager'),human:!!participants[t.id]||t.id===userTeam,host:t.id===userTeam&&opts.mode!=='room'}])),
      userTeam, feed:[], soldCount:0, unsoldCount:0, lastSale:null, queuePaused:false
    };
  }
  function addFeed(text, highlight='') {
    if(!state) return;
    state.feed.unshift({text,highlight,time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})});
    state.feed=state.feed.slice(0,36); renderFeed();
  }
  function roleNoun(role) { return role==='Keeper'?'WICKETKEEPER':role.toUpperCase(); }
  function getPlayer(id) { return pool.find(p=>p.id===id); }
  function minStep(price) { return price < 5 ? .2 : price < 10 ? .5 : 1; }
  function roundPrice(value) { return Math.round((value+Number.EPSILON)*10)/10; }
  function nextPrice() { return state.highTeam ? roundPrice(state.currentBid+minStep(state.currentBid)) : state.current.base; }
  function localCount(tm) { return tm.squad.filter(p=>p.country==='Pakistan').length; }
  function foreignCount(tm) { return tm.squad.length-localCount(tm); }
  function needReserve(tm, player) { return .6*Math.max(0,minSquad-(tm.squad.length+1)); }
  function teamCanBuy(teamId, price, player) {
    const tm=state?.teams[teamId]; if(!tm||!player||tm.squad.length>=maxSquad) return false;
    if(player.country!=='Pakistan' && foreignCount(tm)>=maxOverseas) return false;
    return tm.purse+1e-8 >= price+needReserve(tm,player);
  }
  function aiCap(player, tm) {
    const premium={Platinum:2.4,Diamond:1.25,Gold:.65,Emerging:.3}[player.tier];
    const roleNeed=Math.max(0,2-tm.squad.filter(p=>p.role===player.role).length)*.28;
    const popularity=Math.max(0,player.rating-75)*.055;
    const reserve=needReserve(tm,player),remainingBudget=Math.max(0,tm.purse-reserve);
    const rosterPlaces=Math.max(1,minSquad-tm.squad.length);
    const sustainableLimit=remainingBudget/rosterPlaces*2.25;
    return Math.min(roundPrice(player.base+premium+roleNeed+popularity),sustainableLimit,remainingBudget);
  }
  function canRunAI() { return !!state&&(isHost||(!isClient&&state.mode==='solo')); }
  function clearLotTimers() { clearTimeout(lotTimerHandle);clearTimeout(aiTurnHandle);lotTimerHandle=0;aiTurnHandle=0; }
  function startLotClock(milliseconds,mode='bidding') {
    clearLotTimers();if(!state)return;
    const duration=Math.max(0,milliseconds);state.timerMode=mode;state.clockRemaining=duration;state.deadlineAt=Date.now()+duration;
    lotTimerHandle=setTimeout(()=>{if(state?.status==='active'&&state.current)closeLot();},duration+25);
  }
  function freezeLotClock() {
    if(!state)return;
    state.clockRemaining=Math.max(0,(state.deadlineAt||Date.now())-Date.now());clearLotTimers();
  }
  function updateAuctionClock() {
    const el=$('bidClock');if(!el)return;
    if(!state?.current||!['active','paused'].includes(state.status)){el.innerHTML='<b>—</b><small>SEC</small>';el.classList.remove('urgent');return;}
    const ms=state.status==='paused'?state.clockRemaining:Math.max(0,state.deadlineAt-Date.now());
    const seconds=Math.ceil(ms/1000);el.innerHTML=`<b>${String(seconds).padStart(2,'0')}</b><small>SEC</small>`;el.classList.toggle('urgent',seconds<=2);
  }
  function nextAITeam() {
    if(!state?.current)return null;
    const start=Number.isInteger(state.aiCursor)?state.aiCursor:teams.findIndex(t=>t.id===state.userTeam);
    for(let offset=1;offset<=teams.length;offset++){
      const index=(start+offset)%teams.length,id=teams[index].id,tm=state.teams[id];
      if(tm.human||id===state.highTeam||state.aiPassed.includes(id))continue;
      return tm;
    }
    return null;
  }
  function aiInterest(player,tm) {
    const base={Platinum:.88,Diamond:.73,Gold:.52,Emerging:.31}[player.tier];
    const roleNeed=Math.max(0,3-tm.squad.filter(p=>p.role===player.role).length);
    const rosterNeed=tm.squad.length<minSquad ? .12 : 0;
    const overseasNeed=player.country!=='Pakistan'&&foreignCount(tm)<3 ? .06 : 0;
    const pursePressure=tm.purse<8 ? .2 : tm.purse<14 ? .1 : 0;
    return Math.max(.08,Math.min(.96,base+Math.min(.12,roleNeed*.035)+rosterNeed+overseasNeed-pursePressure));
  }
  function scheduleAITurn(delay=620) {
    clearTimeout(aiTurnHandle);if(!canRunAI()||state.status!=='active'||!state.current)return;
    if(!nextAITeam())return;
    aiTurnHandle=setTimeout(()=>{
      if(!canRunAI()||state.status!=='active'||!state.current)return;
      if(Date.now()>=state.deadlineAt){closeLot();return;}
      const tm=nextAITeam();if(!tm)return;
      const price=nextPrice();state.aiCursor=teams.findIndex(t=>t.id===tm.id);
      const can=teamCanBuy(tm.id,price,state.current),cap=aiCap(state.current,tm),willBid=can&&price<=cap&&Math.random()<aiInterest(state.current,tm);
      if(willBid){performBid(tm.id,'ai');return;}
      if(!state.aiPassed.includes(tm.id))state.aiPassed.push(tm.id);
      const reason=!can?'cannot meet this lot within its purse or roster limits':price>cap?'holds its budget':'passes this lot';
      addFeed(`<b>${team(tm.id).name}</b> ${reason}.`);persistAndRender();scheduleAITurn(420+Math.random()*260);
    },delay);
  }
  function syncState() {
    if(!isHost) return;
    const packet={type:'state',state};
    hostConnections=hostConnections.filter(c=>c.open);
    hostConnections.forEach(c=>{try{c.send(packet)}catch{}});
  }
  function persistAndRender() {
    renderAuction();
    if(isHost||(!isClient&&state?.mode==='solo')) {
      try { localStorage.setItem('pslAuction:last',JSON.stringify({at:Date.now(),state})); } catch {}
    }
    if(isHost) syncState();
  }
  function startGame(teamId, opts={}) {
    currentTeamId=teamId;roomName=opts.name||roomName||'Manager';
    isHost=!!opts.host;isClient=false;state=makeState(teamId,opts);state.teams[teamId].manager=roomName;state.teams[teamId].human=true;
    if(opts.mode==='room') { Object.entries(opts.participants||{}).forEach(([id,p])=>{state.teams[id].human=true;state.teams[id].manager=p.name;}); }
    addFeed(`<b>${team(teamId).name}</b> has taken their seat. The auction is open.`, '');
    changeView('auctionView');renderAuction();drawNext();
    $('connectionLabel').textContent=isHost?'ROOM HOST · LIVE':isClient?'ROOM PLAYER · LIVE':'SOLO SESSION';
    if(isHost) syncState();
  }
  function drawNext() {
    if(!state||state.status==='paused')return;
    if(state.queue.length===0) {
      const shortTeams=teams.filter(t=>state.teams[t.id].squad.length<minSquad);
      if(shortTeams.length&&!state.reoffer&&state.unsoldPool.length){state.reoffer=true;state.queue=[...state.unsoldPool];state.unsoldPool=[];state.totalLots=state.lot+state.queue.length;addFeed('Minimum squad round · passed players return to the floor.');}
      else if(shortTeams.length&&state.reoffer&&state.unsoldPool.length)fillMinimumRosters();
      else if(shortTeams.length&&!state.reoffer&&state.unsoldPool.length===0)fillMinimumRosters();
      if(state.queue.length===0){finishAuction();return;}
    }
    if(teams.every(t=>state.teams[t.id].squad.length>=maxSquad)){finishAuction();return;}
    const id=state.queue.shift();state.current=getPlayer(id);state.currentBid=state.current.base;state.highTeam=null;state.status='active';state.lastSale=null;state.aiPassed=[];state.aiCursor=teams.findIndex(t=>t.id===state.userTeam);state.lot++;
    addFeed(`Lot ${String(state.lot).padStart(3,'0')} · <b>${state.current.name}</b> opens at ${state.current.base.toFixed(1)} cr.`);
    startLotClock(10000,'opening');persistAndRender();scheduleAITurn(760);
  }
  function performBid(teamId,source='human') {
    if(!state||state.status!=='active'||!state.current)return;
    if(state.deadlineAt&&Date.now()>=state.deadlineAt){closeLot();return;}
    if(state.highTeam===teamId){ if(teamId===currentTeamId)toast('Wait for another team to bid before raising again.'); return; }
    const price=nextPrice();
    if(!teamCanBuy(teamId,price,state.current)){ if(teamId===currentTeamId)toast('Not enough purse or squad room for this bid.'); return; }
    state.currentBid=price;state.highTeam=teamId;state.status='active';state.aiCursor=teams.findIndex(t=>t.id===teamId);
    const t=team(teamId), tm=state.teams[teamId];
    const bidder=source==='ai'?`AI · ${t.name}`:(tm.manager||t.name);
    addFeed(`<b>${escapeHtml(bidder)}</b> bids ${price.toFixed(1)} cr for ${state.current.name}.`,'bid');beep(source==='ai'?520:690,.06);
    startLotClock(5000,'bidding');persistAndRender();scheduleAITurn(560+Math.random()*220);
  }
  function closeLot() {
    if(!state||!state.current||state.status!=='active')return;
    clearLotTimers();
    if(state.highTeam) {
      const buyer=state.teams[state.highTeam], soldPlayer=state.current;
      if(buyer.purse<state.currentBid||buyer.squad.length>=maxSquad||(soldPlayer.country!=='Pakistan'&&foreignCount(buyer)>=maxOverseas)) { state.highTeam=null;state.currentBid=soldPlayer.base;closeLot();return; }
      buyer.purse=roundPrice(buyer.purse-state.currentBid);buyer.squad.push({...soldPlayer,price:state.currentBid});state.soldCount++;state.status='sold';state.lastSale={player:soldPlayer.name,team:buyer.id,price:state.currentBid};
      addFeed(`<b>${soldPlayer.name}</b> SOLD to <b>${team(buyer.id).name}</b> for ${state.currentBid.toFixed(1)} cr.`,'sold');toast(`${soldPlayer.name} SOLD · ${team(buyer.id).short} · ${state.currentBid.toFixed(1)} cr`);beep(820,.12);
    } else {
      state.status='unsold';state.unsoldCount++;if(!state.unsoldPool.includes(state.current.id))state.unsoldPool.push(state.current.id);addFeed(`<b>${state.current.name}</b> gets no opening bid — UNSOLD.`);toast(`${state.current.name} goes unsold`);
    }
    persistAndRender();clearTimeout(timerHandle);timerHandle=setTimeout(()=>{if(state?.status==='sold'||state?.status==='unsold'){state.status='active';drawNext();}},1450);
  }
  function fillMinimumRosters() {
    const available=(state.unsoldPool||[]).map(id=>getPlayer(id)).filter(Boolean).sort((a,b)=>a.base-b.base);
    for(const franchise of teams){
      const tm=state.teams[franchise.id];
      while(tm.squad.length<minSquad){
        const ix=available.findIndex(p=>(p.country==='Pakistan'||foreignCount(tm)<maxOverseas)&&teamCanBuy(franchise.id,p.base,p));
        if(ix<0)break;
        const p=available.splice(ix,1)[0];state.unsoldPool=state.unsoldPool.filter(id=>id!==p.id);tm.purse=roundPrice(tm.purse-p.base);tm.squad.push({...p,price:p.base,autoPick:true});state.soldCount++;
        addFeed(`<b>${p.name}</b> minimum-squad pick · ${team(franchise.id).name} at ${p.base.toFixed(1)} cr.`,'sold');
      }
    }
  }
  function finishAuction() {
    state.status='complete';state.current=null;state.highTeam=null;addFeed('The player pool is complete. The auction is closed.');persistAndRender();
    showModal('Auction complete',`<p>The 300-player pool has run through. Any roster still below 15 was completed at the remaining players’ base prices.</p>${teams.map(t=>{const tm=state.teams[t.id];return `<div class="rule-line"><span>${t.name}</span><b>${tm.squad.length} players · ${tm.purse.toFixed(1)} cr left</b></div>`}).join('')}<p>Open squad view to see every roster by role.</p>`,'FINAL WHISTLE');
  }
  function passAction() {
    if(!state||state.status!=='active')return;
    if(isClient) { if(hostConnection?.open)hostConnection.send({type:'action',action:'pass'}); return; }
    closeLot();
  }
  function bidAction() {
    if(!state||state.status!=='active'||!state.current)return;
    if(isClient) { if(hostConnection?.open)hostConnection.send({type:'action',action:'bid'}); return; }
    performBid(currentTeamId);
  }
  function pauseAuction() {
    if(isClient) { if(hostConnection?.open)hostConnection.send({type:'action',action:'pause'});renderSquads();changeView('squadView');return; }
    if(!state||state.status==='complete')return;
    if(state.status==='sold'||state.status==='unsold'){state.advancePending=true;clearTimeout(timerHandle);}
    else if(state.status==='active')freezeLotClock();
    state.status='paused';state.queuePaused=true;persistAndRender();openSquads();
  }
  function continueAuction() {
    if(!state)return;
    const advance=!!state.advancePending;state.advancePending=false;state.status='active';state.queuePaused=false;changeView('auctionView');
    if(advance){persistAndRender();timerHandle=setTimeout(()=>{if(state?.status==='active')drawNext();},250);}
    else {startLotClock(state.clockRemaining||0,state.timerMode||'bidding');persistAndRender();scheduleAITurn(560);}
  }
  function resumeAuction() {
    if(isClient) { if(hostConnection?.open)hostConnection.send({type:'action',action:'resume'});changeView('auctionView');return; }
    continueAuction();
  }
  function openSquads() {
    if(!state)return;
    if(isClient){if(state.status==='active'&&hostConnection?.open)hostConnection.send({type:'action',action:'pause'});renderSquads();changeView('squadView');return;}
    if(state.status==='sold'||state.status==='unsold'){state.advancePending=true;clearTimeout(timerHandle);}
    else if(state.status==='active')freezeLotClock();
    if(state.status!=='complete'){state.status='paused';state.queuePaused=true;}
    renderSquads();changeView('squadView');if(!isClient)syncState();
  }
  function returnToAuction() {
    if(isClient){changeView('auctionView');return;}
    if(state.status==='paused'){continueAuction();return;}
    changeView('auctionView');persistAndRender();
  }
  function renderAuction() {
    if(!state)return;
    const mine=state.teams[currentTeamId]||state.teams[state.userTeam], t=team(currentTeamId||state.userTeam);
    if(t&&mine){$('yourTeamCard').innerHTML=`<span class="team-emblem" style="${teamColorStyle(t)}">${t.short}</span><span><strong>${t.name}</strong><small>${escapeHtml(mine.manager||'YOUR TEAM')} · ${mine.human?'HUMAN':'AI'}</small></span>`;}
    $('purseValue').textContent=(mine?.purse??51).toFixed(1);$('purseTrack').style.width=`${Math.max(0,Math.min(100,(mine?.purse??51)/51*100))}%`;
    $('yourPlayerCount').textContent=String(mine?.squad.length||0).padStart(2,'0');$('yourLocalCount').textContent=String(mine?localCount(mine):0).padStart(2,'0');$('yourForeignCount').textContent=String(mine?foreignCount(mine):0).padStart(2,'0');
    $('teamTableCount').textContent=`${teams.length} TEAMS`;$('miniTeamList').innerHTML=teams.map(tm=>{const d=state.teams[tm.id];return `<div class="mini-team-row" title="${tm.name} · ${d.squad.length} players"><span class="mini-emblem" style="${teamColorStyle(tm)}">${tm.short}</span><b>${tm.name}</b><small>${d.purse.toFixed(1)}</small></div>`}).join('');
    $('poolCount').textContent=`${state.queue.length} LEFT`;$('queueCount').textContent=`${state.queue.length} LOTS LEFT`;$('roundLabel').textContent=`LOT ${String(state.lot).padStart(3,'0')} / ${state.totalLots}`;$('squadRound').textContent=$('roundLabel').textContent;
    const p=state.current;
    if(p){
      $('stageHeading').textContent=state.status==='sold'?'Lot sold':state.status==='unsold'?'Lot unsold':state.status==='complete'?'Auction complete':'Player on the block';
      $('playerInitials').textContent=p.name.split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase();$('playerRole').textContent=roleNoun(p.role);$('playerCountry').textContent=`${p.flag} ${p.country.toUpperCase()}`;$('playerNameDisplay').textContent=p.name;$('playerProfile').textContent=`${p.style} · ${p.profile}`;$('playerRating').textContent=`★ ${p.rating} scout index`;
      $('playerTags').innerHTML=`<span>${p.country==='Pakistan'?'LOCAL PICK':'OVERSEAS PICK'}</span><span>${p.role.toUpperCase()}</span><span>U40 ELIGIBLE</span>`;
      $('baseValue').textContent=p.base.toFixed(1);$('currentBidValue').textContent=state.currentBid.toFixed(1);$('categoryStamp').className=`category-stamp ${p.tier.toLowerCase()}`;$('categoryStamp').innerHTML=`<span>${p.tier.toUpperCase()}</span><b>${String(state.lot).padStart(2,'0')}</b>`;
      const leader=state.highTeam?team(state.highTeam):null;$('bidLeader').textContent=leader?`Leading · ${state.teams[state.highTeam].manager} (${leader.short})`:'Waiting for the opening bid';
      const next=nextPrice(),upNext=nextAITeam();$('bidButtonValue').textContent=`${next.toFixed(1)} cr`;
      $('bidHelp').textContent=state.highTeam?(state.highTeam===currentTeamId?'Wait for another team to bid before you can raise':'5 sec to raise')+`${upNext?` · ${team(upNext.id).short} up next`:' · last bid wins'}`:`10 sec opening${upNext?` · ${team(upNext.id).short} up first`:' · no AI bids left'}`;
      const can=state.status==='active'&&state.highTeam!==currentTeamId&&teamCanBuy(currentTeamId,next,p);$('bidButton').disabled=!can;$('passButton').disabled=state.status!=='active';
      if(state.status==='paused'){$('feedStatus').innerHTML='<i style="background:#e8c25c"></i> PAUSED';}
      else if(state.status==='sold')$('feedStatus').innerHTML='<i></i> SOLD';else if(state.status==='unsold')$('feedStatus').innerHTML='<i></i> PASSED';else if(state.status==='complete')$('feedStatus').innerHTML='<i></i> COMPLETE';else $('feedStatus').innerHTML='<i></i> LIVE';
    } else {
      $('stageHeading').textContent='Auction complete';$('playerNameDisplay').textContent='That’s a wrap.';$('playerRole').textContent='FINAL WHISTLE';$('playerCountry').textContent='';$('playerProfile').textContent='Every lot has been called.';$('playerRating').textContent='';$('playerInitials').textContent='✦';$('baseValue').textContent='—';$('currentBidValue').textContent='—';$('bidLeader').textContent='The auction has ended';$('bidButton').disabled=true;$('passButton').disabled=true;
    }
    $('connectionLabel').textContent=isHost?'ROOM HOST · LIVE':isClient?'ROOM PLAYER · LIVE':'SOLO SESSION';
    renderPool();renderQueue();renderFeed();updateAuctionClock();
  }
  function renderFeed() {
    if(!state)return;
    $('feedLines').innerHTML=state.feed.map(f=>`<div class="feed-line"><time>${f.time}</time><span class="${f.highlight==='sold'?'feed-highlight':''}">${f.text}</span></div>`).join('');
  }
  function renderPool() {
    const active=state.queue.map(id=>getPlayer(id)).filter(p=>p&&(currentFilter==='All'||p.role===currentFilter)).slice(0,30);
    $('poolPreview').innerHTML=active.map(p=>`<div class="pool-mini-row"><span>${p.name}</span><small>${p.role==='All-rounder'?'AR':p.role==='Keeper'?'WK':p.role==='Batter'?'BAT':'BOWL'} · ${p.tier.toUpperCase()}</small></div>`).join('')||'<div class="pool-mini-row"><span>No players in this role</span></div>';
    $('categoryLegend').innerHTML=['Platinum','Diamond','Gold','Emerging'].map(t=>`<span class="legend-tag ${t.toLowerCase()}">${t.toUpperCase()}</span>`).join('');
  }
  function renderQueue() {
    if(!state)return;
    let upcoming=state.queue.map(id=>getPlayer(id)).filter(Boolean);
    if(queueFilter!=='All') upcoming=upcoming.filter(p=>p.role===queueFilter);
    $('queueFilterButton').innerHTML=`${queueFilter==='All'?'ALL':queueFilter.toUpperCase()} <span>⌄</span>`;
    $('queueNext').innerHTML=upcoming.slice(0,22).map((p,i)=>`<div class="queue-player"><span class="queue-num">${String(state.lot+i+1).padStart(3,'0')}</span><span><b>${p.name}</b><small>${p.country} · ${p.role==='All-rounder'?'ALL-ROUNDER':p.role==='Keeper'?'KEEPER':p.role.toUpperCase()}</small></span><span class="queue-tier ${p.tier.toLowerCase()}">${p.tier.slice(0,3).toUpperCase()}</span></div>`).join('')||'<div class="empty-roster">No more players for this role.</div>';
  }
  function renderSquads() {
    if(!state)return;
    $('squadRound').textContent=`LOT ${String(state.lot).padStart(3,'0')} / ${state.totalLots}`;
    $('squadTeamTabs').innerHTML=`<button class="squad-tab ${selectedSquadTeam==='all'?'active':''}" data-squad="all" style="--team:var(--lime)">ALL FRANCHISES <span>08</span></button>`+teams.map(t=>`<button class="squad-tab ${selectedSquadTeam===t.id?'active':''}" data-squad="${t.id}" style="${teamColorStyle(t)}">${t.name}<span>${state.teams[t.id].squad.length}</span></button>`).join('');
    $('squadTeamTabs').querySelectorAll('.squad-tab').forEach(b=>b.addEventListener('click',()=>{selectedSquadTeam=b.dataset.squad;renderSquads();}));
    const viewTeams=selectedSquadTeam==='all'?teams:teams.filter(t=>t.id===selectedSquadTeam);
    $('squadSummaryGrid').innerHTML=viewTeams.map(t=>{const tm=state.teams[t.id];return `<div class="summary-tile" style="${teamColorStyle(t)}"><small>${t.short} · ${t.name.toUpperCase()}</small><strong>${tm.purse.toFixed(1)}<small>CR LEFT</small></strong><div class="mini-summary-sub">${tm.squad.length} players · ${localCount(tm)} local · ${foreignCount(tm)} overseas</div></div>`}).join('');
    $('squadRosters').innerHTML=viewTeams.map(t=>{
      const tm=state.teams[t.id];
      return ['Batter','Keeper','All-rounder','Bowler'].map(role=>{
        const roster=tm.squad.filter(p=>p.role===role);
        return `<section class="roster-group" style="${teamColorStyle(t)}"><div class="roster-group-head"><span>${t.name.toUpperCase()} · ${role==='Keeper'?'KEEPERS':role==='All-rounder'?'ALL-ROUNDERS':role.toUpperCase()+'S'}</span><span>${String(roster.length).padStart(2,'0')}</span></div>${roster.length?roster.map(p=>`<div class="roster-player"><span class="player-avatar">${p.name.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase()}</span><span><strong>${p.name}</strong><small>${p.country==='Pakistan'?'LOCAL':'OVERSEAS'} · ${p.tier.toUpperCase()}</small></span><span>${p.price.toFixed(1)}</span></div>`).join(''):`<div class="empty-roster">No ${role==='All-rounder'?'all-rounders':role.toLowerCase()+'s'} bought yet.</div>`}</section>`;
      }).join('');
    }).join('');
  }

  function inviteUrl() {
    return location.protocol==='file:' ? '' : `${location.origin}${location.pathname}#join=${roomCode}`;
  }
  function createLobbySeats() {
    const participants=window.roomParticipants||{};
    $('roomCodeDisplay').textContent=roomCode;
    $('inviteLinkDisplay').textContent=inviteUrl()||'Host this page on HTTPS to share a room link.';
    $('lobbySeats').innerHTML=teams.map(t=>{
      const p=participants[t.id];
      return `<div class="lobby-seat ${p?'':'open'}"><span class="team-emblem" style="${teamColorStyle(t)}">${t.short}</span><span><b>${t.name}</b><small>${p?`${escapeHtml(p.name)} · ${p.host?'HOST':'PLAYER'}`:'OPEN · AI MANAGER'}</small></span></div>`;
    }).join('');
    $('seatCount').textContent=`${Object.keys(participants).length} / 8 SEATED`;
  }
  function newCode() { return Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join(''); }
  async function createRoom(teamId) {
    roomCode=newCode();roomName=$('playerName').value.trim()||'Host';isHost=true;isClient=false;window.roomParticipants={[teamId]:{name:roomName,host:true}};
    $('startRoom').disabled=true;$('startRoom').querySelector('span').textContent='Connecting room…';
    try {
      if(!window.Peer)throw new Error('Peer service is unavailable');
      hostPeer=new Peer(`psl${roomCode.toLowerCase()}`);
      await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('Room connection timed out')),7000);hostPeer.on('open',()=>{clearTimeout(timeout);peerOpened=true;resolve();});hostPeer.on('error',err=>{clearTimeout(timeout);reject(err);});});
      hostPeer.on('connection', conn=>{
        hostConnections.push(conn);
        conn.on('data',packet=>handleHostPacket(conn,packet));
        conn.on('open',()=>{});
        conn.on('close',()=>{hostConnections=hostConnections.filter(c=>c!==conn);});
      });
    } catch(err) {
      console.warn('Peer host unavailable; the room can still be played locally.',err);
      isHost=true;peerOpened=false;
    }
    $('startRoom').disabled=false;$('startRoom').querySelector('span').textContent='Start auction';
    $('roomCodeDisplay').textContent=roomCode;$('inviteLinkDisplay').textContent=inviteUrl()||'Host this page on HTTPS to share a room link.';createLobbySeats();changeView('lobbyView');
    $('connectionLabel').textContent=peerOpened?'ROOM HOST · LIVE':'LOCAL HOST';
    if(!peerOpened)toast('Room is set up. Live invites need an active internet connection.');
  }
  function handleHostPacket(conn,packet) {
    if(!packet||typeof packet!=='object')return;
    if(packet.type==='hello') {
      const taken=Object.keys(window.roomParticipants||{});
      const available=teams.find(t=>!taken.includes(t.id));
      if(!available){conn.send({type:'error',message:'This auction already has eight managers.'});return;}
      window.roomParticipants[available.id]={name:String(packet.name||'Manager').slice(0,18),host:false};conn._teamId=available.id;
      if(state){state.teams[available.id].human=true;state.teams[available.id].manager=window.roomParticipants[available.id].name;}
      if(state){state.teams[available.id].human=true;state.teams[available.id].manager=window.roomParticipants[available.id].name;}
      conn.send({type:'joined',teamId:available.id,team:team(available.id),roomCode});
      if(state)conn.send({type:'state',state});
      else conn.send({type:'lobby',participants:window.roomParticipants,roomCode});
      createLobbySeats();addFeed(`<b>${escapeHtml(packet.name||'A manager')}</b> joined and took ${team(available.id).name}.`);if(state)syncState();
      return;
    }
    if(packet.type==='action'&&conn._teamId&&state) {
      const previous=currentTeamId;currentTeamId=conn._teamId;
      if(packet.action==='bid')performBid(conn._teamId);
      if(packet.action==='pass')closeLot();
      if(packet.action==='pause'&&state.status==='active')pauseAuction();
      if(packet.action==='resume'&&state.status==='paused')continueAuction();
      currentTeamId=previous;
    }
  }
  async function joinRoom(code,name) {
    code=code.trim().toUpperCase();
    if(!code){$('joinStatus').textContent='Enter a room code first.';return;}
    if(!window.Peer){$('joinStatus').textContent='Live rooms need an internet connection.';return;}
    $('joinRoomButton').disabled=true;$('joinRoomButton').querySelector('span').textContent='Finding room…';$('joinStatus').textContent='Connecting to the host…';
    const client=new Peer();
    try {
      await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('Could not reach that room. Check the code and try again.')),8000);client.on('open',()=>{clearTimeout(timeout);resolve();});client.on('error',e=>{clearTimeout(timeout);reject(e);});});
      hostConnection=client.connect(`psl${code.toLowerCase()}`,{reliable:true});
      await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('The host did not answer.')),8000);hostConnection.on('open',()=>{clearTimeout(timeout);resolve();});hostConnection.on('error',e=>{clearTimeout(timeout);reject(e);});});
      hostConnection.on('data',packet=>handleClientPacket(packet));hostConnection.send({type:'hello',name:name||'Manager'});roomCode=code;roomName=name||'Manager';isClient=true;isHost=false;
      $('joinStatus').textContent='Room found. Taking a seat…';
    } catch(err) { $('joinStatus').textContent=err.message||'Could not reach the host. Check the code and try again.';if(client&&!client.destroyed)client.destroy();$('joinRoomButton').disabled=false;$('joinRoomButton').querySelector('span').textContent='Find room'; }
  }
  function handleClientPacket(packet) {
    if(!packet)return;
    if(packet.type==='error'){toast(packet.message);$('joinStatus').textContent=packet.message;return;}
    if(packet.type==='joined') {
      currentTeamId=packet.teamId;toast(`${packet.team.name} seat confirmed`);$('connectionLabel').textContent='ROOM PLAYER · LIVE';$('joinStatus').textContent='Joined. Waiting for the host to start…';
    }
    if(packet.type==='lobby') { window.roomParticipants=packet.participants||{};roomCode=packet.roomCode;renderClientLobby(); }
    if(packet.type==='state') { const wasPaused=state?.status==='paused';state=packet.state;isClient=true;if(!currentTeamId)currentTeamId=state.userTeam;renderAuction();if(state.status==='paused'){renderSquads();changeView('squadView');}else if(wasPaused&&!$('squadView').classList.contains('hidden'))changeView('auctionView');else if($('auctionView').classList.contains('hidden')&&$('squadView').classList.contains('hidden'))changeView('auctionView'); }
  }
  function renderClientLobby() {
    $('setupEyebrow').textContent='ROOM CONNECTED';$('setupTitle').textContent='You’re in the room.';$('setupSub').textContent='The host has your seat. Waiting for the auction to begin.';
    $('setupContinue').classList.add('hidden');$('teamSelectGrid').innerHTML=teams.map(t=>{const occupant=window.roomParticipants[t.id];return `<div class="team-option ${occupant?'':'selected'}" style="${teamColorStyle(t)}"><span class="team-emblem">${t.short}</span><span><strong>${t.name}</strong><small>${occupant?`${escapeHtml(occupant.name)} · SEATED`:'OPEN'}</small></span></div>`}).join('');changeView('setupView');
  }
  function startHostRoom() {
    if(!isHost)return;
    const hostTeam=Object.keys(window.roomParticipants||{})[0]||selectedTeam;
    startGame(hostTeam,{mode:'room',host:true,code:roomCode,participants:window.roomParticipants||{},name:roomName});
    if(hostPeer)syncState();
  }
  function copyText(text,label) { if(!text){toast('Host the website on HTTPS to copy a room link.');return;} if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>toast(`${label} copied`)).catch(()=>toast(text));else toast(text); }

  $('soloStart').addEventListener('click',()=>setMode('solo'));
  $('soloCard').addEventListener('click',()=>setMode('solo'));
  $('createCard').addEventListener('click',()=>setMode('create'));
  $('joinCard').addEventListener('click',()=>{changeView('joinView');$('joinStatus').textContent='';});
  $('backHome').addEventListener('click',()=>changeView('landingView'));
  $('lobbyBack').addEventListener('click',()=>{if(hostPeer)hostPeer.destroy();changeView('landingView');});
  $('joinBack').addEventListener('click',()=>changeView('landingView'));
  $('joinRoomButton').addEventListener('click',()=>joinRoom($('joinCode').value,$('joinName').value.trim()));
  $('joinCode').addEventListener('input',e=>e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8));
  $('setupContinue').addEventListener('click',async()=>{
    if(!selectedTeam)return;
    $('setupContinue').disabled=true;
    if(mode==='solo'){roomName=$('playerName').value.trim()||'Manager';startGame(selectedTeam,{mode:'solo',name:roomName});}
    if(mode==='create')await createRoom(selectedTeam);
    if(mode==='join')await joinRoom($('roomCodeInput').value,$('playerName').value.trim()||'Manager');
    $('setupContinue').disabled=false;
  });
  $('startRoom').addEventListener('click',startHostRoom);
  $('cancelRoom').addEventListener('click',()=>{if(hostPeer)hostPeer.destroy();isHost=false;changeView('landingView');});
  $('copyCode').addEventListener('click',()=>copyText(roomCode,'Room code'));
  $('copyLink').addEventListener('click',()=>copyText(inviteUrl(),'Invite link'));
  $('bidButton').addEventListener('click',bidAction);$('passButton').addEventListener('click',passAction);
  $('pauseButton').addEventListener('click',pauseAuction);$('openSquads').addEventListener('click',openSquads);
  $('squadBack').addEventListener('click',returnToAuction);$('resumeAuction').addEventListener('click',resumeAuction);
  $('exitAuction').addEventListener('click',()=>{showModal('Leave this auction?',`<p>This will return to the home screen. The host’s room will close if the host leaves.</p><div class="rule-line"><span>Players sold</span><b>${state?.soldCount||0}</b></div><div class="rule-line"><span>Players passed</span><b>${state?.unsoldCount||0}</b></div>`, 'LEAVE ROOM');$('modalOkay').querySelector('span').textContent='Leave auction';modalAction=()=>{if(hostPeer)hostPeer.destroy();if(hostConnection)hostConnection.close();hostPeer=null;hostConnection=null;state=null;isHost=false;isClient=false;changeView('landingView');};});
  $('poolRoleFilters').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.role;$('poolRoleFilters').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));renderPool();}));
  $('queueFilterButton').addEventListener('click',()=>{const roles=['All','Batter','Keeper','All-rounder','Bowler'];queueFilter=roles[(roles.indexOf(queueFilter)+1)%roles.length];renderQueue();});
  $('rulesOpen').addEventListener('click',()=>showModal('How the auction works',rulesHtml()));$('footerRules').addEventListener('click',()=>showModal('The rules',rulesHtml()));$('rulesAuction').addEventListener('click',()=>showModal('The rules',rulesHtml()));
  $('modalClose').addEventListener('click',hideModal);$('modalOkay').addEventListener('click',()=>{if(modalAction)modalAction();hideModal();});$('modalBackdrop').addEventListener('click',e=>{if(e.target===$('modalBackdrop'))hideModal();});
  $('soundToggle').addEventListener('click',()=>{soundOn=!soundOn;$('soundToggle').textContent=soundOn?'♫':'♪';toast(soundOn?'Auction sounds on':'Auction sounds off');});
  setInterval(updateAuctionClock,200);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')hideModal();
    if(['INPUT','TEXTAREA'].includes(document.activeElement?.tagName))return;
    if(e.key.toLowerCase()==='b'&&!$('auctionView').classList.contains('hidden'))bidAction();
    if(e.key.toLowerCase()==='p'&&!$('auctionView').classList.contains('hidden'))passAction();
  });
  $('brandHome').addEventListener('click',e=>{e.preventDefault();changeView('landingView');});
  const joinMatch=location.hash.match(/join=([a-z0-9]+)/i);
  if(joinMatch){$('joinCode').value=joinMatch[1].toUpperCase();changeView('joinView');}
  // All lots use real player names from the curated pool; the mock keeps squad and purse state in this browser.
})();
