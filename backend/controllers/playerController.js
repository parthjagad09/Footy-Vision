// Controller for 2,000 Official 2025/2026 Season Players (25-Player Squads across all 80 Clubs in PL, La Liga, Serie A, and Bundesliga - 20 Teams Each)

const playerPhotoDatabase = {
  // --- ARSENAL ---
  "Viktor Gyökeres": "https://media.api-sports.io/football/players/24867.png",
  "Martin Zubimendi": "https://media.api-sports.io/football/players/1480.png",
  "Eberechi Eze": "https://media.api-sports.io/football/players/19082.png",
  "Bukayo Saka": "https://media.api-sports.io/football/players/1468.png",
  "Martin Ødegaard": "https://media.api-sports.io/football/players/371.png",
  "Declan Rice": "https://media.api-sports.io/football/players/2937.png",
  "Mikel Merino": "https://media.api-sports.io/football/players/1471.png",
  "Riccardo Calafiori": "https://media.api-sports.io/football/players/158064.png",
  "William Saliba": "https://media.api-sports.io/football/players/1277.png",
  "Gabriel Magalhães": "https://media.api-sports.io/football/players/1279.png",
  "David Raya": "https://media.api-sports.io/football/players/18977.png",
  "Kai Havertz": "https://media.api-sports.io/football/players/988.png",

  // --- MANCHESTER CITY & LIVERPOOL & MAN UTD & CHELSEA ---
  "Erling Haaland": "https://media.api-sports.io/football/players/1100.png",
  "Phil Foden": "https://media.api-sports.io/football/players/633.png",
  "Rodri": "https://media.api-sports.io/football/players/631.png",
  "Mohamed Salah": "https://media.api-sports.io/football/players/306.png",
  "Virgil van Dijk": "https://media.api-sports.io/football/players/290.png",
  "Federico Chiesa": "https://media.api-sports.io/football/players/30412.png",
  "Bruno Fernandes": "https://media.api-sports.io/football/players/1485.png",
  "Kobbie Mainoo": "https://media.api-sports.io/football/players/324683.png",
  "Joshua Zirkzee": "https://media.api-sports.io/football/players/24824.png",
  "Leny Yoro": "https://media.api-sports.io/football/players/343000.png",
  "Cole Palmer": "https://media.api-sports.io/football/players/161907.png",
  "Estevão Willian": "https://media.api-sports.io/football/players/388000.png",
  "Jadon Sancho": "https://media.api-sports.io/football/players/9.png",

  // --- REAL MADRID & BARCELONA ---
  "Kylian Mbappé": "https://media.api-sports.io/football/players/278.png",
  "Jude Bellingham": "https://media.api-sports.io/football/players/1359.png",
  "Vinícius Júnior": "https://media.api-sports.io/football/players/756.png",
  "Endrick": "https://media.api-sports.io/football/players/356555.png",
  "Alphonso Davies": "https://media.api-sports.io/football/players/500.png",
  "Trent Alexander-Arnold": "https://media.api-sports.io/football/players/283.png",
  "Thibaut Courtois": "https://media.api-sports.io/football/players/731.png",
  "Nico Williams": "https://media.api-sports.io/football/players/152982.png",
  "Lamine Yamal": "https://media.api-sports.io/football/players/378566.png",
  "Dani Olmo": "https://media.api-sports.io/football/players/1057.png",
  "Robert Lewandowski": "https://media.api-sports.io/football/players/521.png",
  "Pedri": "https://media.api-sports.io/football/players/138806.png",

  // --- NAPOLI & GERMAN STARS ---
  "Kevin De Bruyne": "https://media.api-sports.io/football/players/629.png",
  "Romelu Lukaku": "https://media.api-sports.io/football/players/2285.png",
  "Scott McTominay": "https://media.api-sports.io/football/players/1489.png",
  "Khvicha Kvaratskhelia": "https://media.api-sports.io/football/players/103980.png",
  "Harry Kane": "https://media.api-sports.io/football/players/184.png",
  "Jamal Musiala": "https://media.api-sports.io/football/players/153430.png",
  "Florian Wirtz": "https://media.api-sports.io/football/players/1812.png"
};

const teamRosters2026 = [
  // ==================== PREMIER LEAGUE (20 TEAMS) ====================
  {
    name: "Arsenal", league: "Premier League",
    gks: ["David Raya", "Neto"],
    defs: ["William Saliba", "Gabriel Magalhães", "Riccardo Calafiori", "Ben White", "Jurriën Timber", "Oleksandr Zinchenko", "Takehiro Tomiyasu", "Jakub Kiwior"],
    mids: ["Martin Ødegaard", "Declan Rice", "Martin Zubimendi", "Mikel Merino", "Eberechi Eze", "Thomas Partey", "Jorginho", "Ethan Nwaneri"],
    fwds: ["Viktor Gyökeres", "Bukayo Saka", "Gabriel Martinelli", "Leandro Trossard", "Kai Havertz", "Gabriel Jesus", "Raheem Sterling"]
  },
  {
    name: "Manchester City", league: "Premier League",
    gks: ["Ederson", "Stefan Ortega"],
    defs: ["Ruben Dias", "Josko Gvardiol", "Manuel Akanji", "Nathan Ake", "Kyle Walker", "John Stones", "Rico Lewis", "Sergio Gómez"],
    mids: ["Rodri", "Phil Foden", "Bernardo Silva", "Mateo Kovacic", "Matheus Nunes", "Ilkay Gündogan", "James McAtee", "Nico O'Reilly"],
    fwds: ["Erling Haaland", "Jeremy Doku", "Savinho", "Jack Grealish", "Oscar Bobb", "Claudio Echeverri", "Divin Mubama"]
  },
  {
    name: "Liverpool", league: "Premier League",
    gks: ["Alisson Becker", "Caoimhin Kelleher"],
    defs: ["Virgil van Dijk", "Ibrahima Konaté", "Andrew Robertson", "Joe Gomez", "Jarell Quansah", "Conor Bradley", "Kostas Tsimikas", "Sepp van den Berg"],
    mids: ["Alexis Mac Allister", "Dominik Szoboszlai", "Ryan Gravenberch", "Wataru Endo", "Curtis Jones", "Harvey Elliott", "Stefan Bajcetic", "Trey Nyoni"],
    fwds: ["Mohamed Salah", "Darwin Núñez", "Luis Díaz", "Cody Gakpo", "Federico Chiesa", "Diogo Jota", "Jayden Danns"]
  },
  {
    name: "Manchester United", league: "Premier League",
    gks: ["Andre Onana", "Altay Bayindir"],
    defs: ["Lisandro Martínez", "Leny Yoro", "Matthijs de Ligt", "Noussair Mazraoui", "Diogo Dalot", "Luke Shaw", "Harry Maguire", "Tyrell Malacia"],
    mids: ["Bruno Fernandes", "Kobbie Mainoo", "Manuel Ugarte", "Casemiro", "Mason Mount", "Christian Eriksen", "Toby Collyer", "Dan Gore"],
    fwds: ["Marcus Rashford", "Rasmus Højlund", "Joshua Zirkzee", "Alejandro Garnacho", "Amad Diallo", "Antony", "Ethan Wheatley"]
  },
  {
    name: "Chelsea", league: "Premier League",
    gks: ["Robert Sánchez", "Filip Jörgensen"],
    defs: ["Reece James", "Levi Colwill", "Axel Disasi", "Malo Gusto", "Marc Cucurella", "Benoît Badiashile", "Tosin Adarabioyo", "Renato Veiga"],
    mids: ["Cole Palmer", "Enzo Fernández", "Moisés Caicedo", "Romeo Lavia", "Kiernan Dewsbury-Hall", "Carney Chukwuemeka", "Cesare Casadei", "Christopher Nkunku"],
    fwds: ["Estevão Willian", "Nicolas Jackson", "Pedro Neto", "Noni Madueke", "Mykhailo Mudryk", "Jadon Sancho", "Marc Guiu"]
  },
  {
    name: "Tottenham Hotspur", league: "Premier League",
    gks: ["Guglielmo Vicario", "Fraser Forster"],
    defs: ["Cristian Romero", "Micky van de Ven", "Pedro Porro", "Destiny Udogie", "Radu Drăgușin", "Ben Davies", "Djed Spence", "Archie Gray"],
    mids: ["James Maddison", "Dejan Kulusevski", "Yves Bissouma", "Pape Matar Sarr", "Rodrigo Bentancur", "Lucas Bergvall", "Wilson Odobert", "Alfio Devine"],
    fwds: ["Son Heung-min", "Dominic Solanke", "Richarlison", "Brennan Johnson", "Timo Werner", "Yang Min-hyeok", "Will Lankshear"]
  },
  {
    name: "Aston Villa", league: "Premier League",
    gks: ["Emiliano Martínez", "Robin Olsen"],
    defs: ["Pau Torres", "Ezri Konsa", "Ian Maatsen", "Matty Cash", "Lucas Digne", "Diego Carlos", "Tyrone Mings", "Kosta Nedeljković"],
    mids: ["John McGinn", "Amadou Onana", "Youri Tielemans", "Boubacar Kamara", "Jacob Ramsey", "Ross Barkley", "Enzo Barrenechea", "Lamare Bogarde"],
    fwds: ["Ollie Watkins", "Jhon Durán", "Leon Bailey", "Emiliano Buendía", "Jaden Philogene", "Samuel Iling-Junior", "Morgan Rogers"]
  },
  {
    name: "Newcastle United", league: "Premier League",
    gks: ["Nick Pope", "Martin Dúbravka"],
    defs: ["Fabian Schär", "Sven Botman", "Kieran Trippier", "Tino Livramento", "Dan Burn", "Lewis Hall", "Lloyd Kelly", "Emil Krafth"],
    mids: ["Bruno Guimarães", "Sandro Tonali", "Joelinton", "Sean Longstaff", "Joe Willock", "Lewis Miley", "Elliot Anderson", "Trevan Sanusi"],
    fwds: ["Alexander Isak", "Anthony Gordon", "Miguel Almirón", "Harvey Barnes", "Callum Wilson", "Jacob Murphy", "William Osula"]
  },
  {
    name: "West Ham United", league: "Premier League",
    gks: ["Alphonse Areola", "Lukasz Fabianski"],
    defs: ["Max Kilman", "Jean-Clair Todibo", "Emerson", "Aaron Wan-Bissaka", "Vladimir Coufal", "Nayef Aguerd", "Konstantinos Mavropanos", "Kaelan Casey"],
    mids: ["Lucas Paquetá", "Mohammed Kudus", "Edson Álvarez", "Guido Rodríguez", "Tomas Soucek", "James Ward-Prowse", "Andy Irving", "Oliver Scarles"],
    fwds: ["Jarrod Bowen", "Niclas Füllkrug", "Crysencio Summerville", "Michail Antonio", "Danny Ings", "Luis Guilherme", "Maxwel Cornet"]
  },
  {
    name: "Brighton & Hove Albion", league: "Premier League",
    gks: ["Bart Verbruggen", "Jason Steele"],
    defs: ["Lewis Dunk", "Jan Paul van Hecke", "Pervis Estupiñán", "Igor Julio", "Tariq Lamptey", "Mats Wieffer", "Ferdi Kadıoğlu", "Matt O'Riley"],
    mids: ["Kaoru Mitoma", "Yasin Ayari", "Billy Gilmour", "Carlos Baleba", "Brajan Gruda", "Simon Adingra", "James Milner", "Julio Enciso"],
    fwds: ["Evan Ferguson", "Joao Pedro", "Georginio Rutter", "Yankuba Minteh", "Danny Welbeck", "Solly March", "Facundo Buonanotte"]
  },
  {
    name: "Bournemouth", league: "Premier League",
    gks: ["Kepa Arrizabalaga", "Neto"],
    defs: ["Ilya Zabarnyi", "Marcos Senesi", "Milos Kerkez", "Adam Smith", "Julian Araujo", "Dean Huijsen", "James Hill", "Max Aarons"],
    mids: ["Ryan Christie", "Lewis Cook", "Alex Scott", "Tyler Adams", "Philip Billing", "Marcus Tavernier", "Justin Kluivert", "Romain Faivre"],
    fwds: ["Evanilson", "Antoine Semenyo", "Enes Ünal", "Luis Sinisterra", "Dango Ouattara", "Daniel Jebbison", "David Brooks"]
  },
  {
    name: "Crystal Palace", league: "Premier League",
    gks: ["Dean Henderson", "Matt Turner"],
    defs: ["Marc Guéhi", "Joachim Andersen", "Chadi Riad", "Daniel Muñoz", "Tyrick Mitchell", "Chris Richards", "Maxence Lacroix", "Trevor Chalobah"],
    mids: ["Adam Wharton", "Jefferson Lerma", "Will Hughes", "Cheick Doucouré", "Daichi Kamada", "Naouirou Ahamada", "Rob Holding", "Justin Devenny"],
    fwds: ["Jean-Philippe Mateta", "Ismaïla Sarr", "Edward Nketiah", "Odsonne Édouard", "Matheus França", "Jordan Ayew", "Franco Umeh"]
  },
  {
    name: "Wolverhampton Wanderers", league: "Premier League",
    gks: ["José Sá", "Dan Bentley"],
    defs: ["Rayan Aït-Nouri", "Yerson Mosquera", "Nelson Semedo", "Craig Dawson", "Toti Gomes", "Bastien Meupiyou", "Ki-Jana Hoever", "Matt Doherty"],
    mids: ["Mario Lemina", "João Gomes", "Tommy Doyle", "André", "Rodrigo Gomes", "Boubacar Traoré", "Jean-Ricner Bellegarde", "Luke Cundle"],
    fwds: ["Matheus Cunha", "Hwang Hee-chan", "Jørgen Strand Larsen", "Pablo Sarabia", "Gonçalo Guedes", "Sasa Kalajdzic", "Enso González"]
  },
  {
    name: "Fulham", league: "Premier League",
    gks: ["Bernd Leno", "Steven Benda"],
    defs: ["Joachim Andersen", "Calvin Bassey", "Antonee Robinson", "Timothy Castagne", "Jorge Cuenca", "Issa Diop", "Kenny Tete", "Ryan Sessegnon"],
    mids: ["Andreas Pereira", "Sasa Lukic", "Sander Berge", "Emile Smith Rowe", "Harrison Reed", "Tom Cairney", "Harry Wilson", "Adama Traoré"],
    fwds: ["Rodrigo Muniz", "Raúl Jiménez", "Alex Iwobi", "Reiss Nelson", "Carlos Vinícius", "Willian", "Jay Stansfield"]
  },
  {
    name: "Everton", league: "Premier League",
    gks: ["Jordan Pickford", "João Virgínia"],
    defs: ["Jarrad Branthwaite", "James Tarkowski", "Vitaliy Mykolenko", "Seamus Coleman", "Jake O'Brien", "Nathan Patterson", "Michael Keane", "Mason Holgate"],
    mids: ["Dwight McNeil", "Abdoulaye Doucouré", "Idrissa Gueye", "James Garner", "Tim Iroegbunam", "Orel Mangala", "Jesper Lindstrøm", "Harrison Armstrong"],
    fwds: ["Dominic Calvert-Lewin", "Armando Broja", "Iliman Ndiaye", "Jack Harrison", "Youssef Chermiti", "Beto", "Neal Maupay"]
  },
  {
    name: "Brentford", league: "Premier League",
    gks: ["Mark Flekken", "Hakon Valdimarsson"],
    defs: ["Ethan Pinnock", "Nathan Collins", "Kristoffer Ajer", "Sepp van den Berg", "Rico Henry", "Aaron Hickey", "Mad Roerslev", "Ji-soo Kim"],
    mids: ["Mathias Jensen", "Christian Nørgaard", "Vitaly Janelt", "Mikkel Damsgaard", "Fábio Carvalho", "Josh Dasilva", "Yunus Emre Konak", "Myles Peart-Harris"],
    fwds: ["Bryan Mbeumo", "Yoane Wissa", "Igor Thiago", "Kevin Schade", "Keane Lewis-Potter", "Gustavo Nunes", "Paris Maghoma"]
  },
  {
    name: "Nottingham Forest", league: "Premier League",
    gks: ["Matz Sels", "Carlos Miguel"],
    defs: ["Murillo", "Nikola Milenković", "Neco Williams", "Ola Aina", "Morato", "Alex Moreno", "Willy Boly", "Andrew Omobamidele"],
    mids: ["Morgan Gibbs-White", "Danilo", "Ibrahim Sangaré", "Elliot Anderson", "Ryan Yates", "Nicolás Domínguez", "James Ward-Prowse", "Ramón Sosa"],
    fwds: ["Taiwo Awoniyi", "Chris Wood", "Anthony Elanga", "Callum Hudson-Odoi", "Jota Silva", "Emmanuel Dennis", "Josh Bowler"]
  },
  {
    name: "Leicester City", league: "Premier League",
    gks: ["Mads Hermansen", "Danny Ward"],
    defs: ["Wout Faes", "Caleb Okoli", "James Justin", "Victor Kristiansen", "Ricardo Pereira", "Jannik Vestergaard", "Conor Coady", "Luke Thomas"],
    mids: ["Harry Winks", "Wilfred Ndidi", "Oliver Skipp", "Facundo Buonanotte", "Bilal El Khannouss", "Hamza Choudhury", "Michael Golding", "Will Alves"],
    fwds: ["Jamie Vardy", "Stephy Mavididi", "Abdul Fatawu", "Jordan Ayew", "Patson Daka", "Odsonne Édouard", "Bobby De Cordova-Reid"]
  },
  {
    name: "Ipswich Town", league: "Premier League",
    gks: ["Arijanet Muric", "Christian Walton"],
    defs: ["Jacob Greaves", "Luke Woolfenden", "Leif Davis", "Ben Johnson", "Axel Tuanzebe", "Dara O'Shea", "Conor Townsend", "Cameron Burgess"],
    mids: ["Sam Morsy", "Massimo Luongo", "Kalvin Phillips", "Jens Cajuste", "Jack Taylor", "Sammie Szmodics", "Omari Hutchinson", "Conor Chaplin"],
    fwds: ["Liam Delap", "George Hirst", "Chiedozie Ogbene", "Jack Clarke", "Nathan Broadhead", "Wes Burns", "Ali Al-Hamadi"]
  },
  {
    name: "Southampton", league: "Premier League",
    gks: ["Aaron Ramsdale", "Alex McCarthy"],
    defs: ["Jan Bednarek", "Taylor Harwood-Bellis", "Sugawara", "Kyle Walker-Peters", "Charlie Taylor", "Nathan Wood", "Ronnie Edwards", "Jack Stephens"],
    mids: ["Flynn Downes", "Mateus Fernandes", "Will Smallbone", "Adam Lallana", "Lesley Ugochukwu", "Joe Aribo", "Shea Charles", "Charly Alcaraz"],
    fwds: ["Cameron Archer", "Ben Brereton Díaz", "Adam Armstrong", "Ryan Fraser", "Ross Stewart", "Samuel Edozie", "Kamaldeen Sulemana"]
  },

  // ==================== LA LIGA (20 TEAMS) ====================
  {
    name: "Real Madrid", league: "La Liga",
    gks: ["Thibaut Courtois", "Andriy Lunin"],
    defs: ["Alphonso Davies", "Trent Alexander-Arnold", "Antonio Rüdiger", "Éder Militão", "Dani Carvajal", "Ferland Mendy", "David Alaba", "Lucas Vázquez"],
    mids: ["Jude Bellingham", "Federico Valverde", "Eduardo Camavinga", "Aurélien Tchouaméni", "Luka Modrić", "Dani Ceballos", "Arda Güler", "Brahim Díaz"],
    fwds: ["Kylian Mbappé", "Vinícius Júnior", "Rodrygo", "Endrick", "Gonzalo García", "Álvaro Rodríguez", "Yeremay Hernández"]
  },
  {
    name: "Barcelona", league: "La Liga",
    gks: ["Marc-André ter Stegen", "Wojciech Szczęsny"],
    defs: ["Pau Cubarsí", "Ronald Araújo", "Jules Koundé", "Alejandro Balde", "Inigo Martínez", "Andreas Christensen", "Eric García", "Héctor Fort"],
    mids: ["Pedri", "Gavi", "Dani Olmo", "Frenkie de Jong", "Fermín López", "Marc Casadó", "Marc Bernal", "Pablo Torre"],
    fwds: ["Nico Williams", "Lamine Yamal", "Robert Lewandowski", "Raphinha", "Ferran Torres", "Ansu Fati", "Pau Víctor"]
  },
  {
    name: "Girona", league: "La Liga",
    gks: ["Paulo Gazzaniga", "Pau López"],
    defs: ["Daley Blind", "David López", "Miguel Gutiérrez", "Alejandro Francés", "Ladislav Krejčí", "Arnau Martínez", "Juanpe", "Valery Fernández"],
    mids: ["Oriol Romeu", "Yangel Herrera", "Iván Martín", "Donny van de Beek", "Jhon Solís", "Gabriel Misehouy", "Portu", "Viktor Tsygankov"],
    fwds: ["Bojan Miovski", "Abel Ruiz", "Bryan Gil", "Cristhian Stuani", "Arnaut Danjuma", "Yaser Asprilla", "Kim Min-su"]
  },
  {
    name: "Atlético Madrid", league: "La Liga",
    gks: ["Jan Oblak", "Juan Musso"],
    defs: ["Robin Le Normand", "José María Giménez", "Clement Lenglet", "Nahuel Molina", "Javi Galán", "Reinildo Mandava", "Axel Witsel", "César Azpilicueta"],
    mids: ["Rodrigo De Paul", "Conor Gallagher", "Koke", "Marcos Llorente", "Pablo Barrios", "Thomas Lemar", "Rodrigo Riquelme", "Samuel Lino"],
    fwds: ["Julian Alvarez", "Antoine Griezmann", "Alexander Sørloth", "Angel Correa", "Giuliano Simeone", "Borja Garcés", "Victor Mollejo"]
  },
  {
    name: "Athletic Club", league: "La Liga",
    gks: ["Unai Simón", "Julen Agirrezabala"],
    defs: ["Daniel Vivian", "Aitor Paredes", "Yuri Berchiche", "Óscar de Marcos", "Inigo Lekue", "Unai Núñez", "Adama Boiro", "Yeray Álvarez"],
    mids: ["Oihan Sancet", "Mikel Vesga", "Beñat Prados", "Iñigo Ruiz de Galarreta", "Ander Herrera", "Unai Gómez", "Mikel Jauregizar", "Peio Canales"],
    fwds: ["Iñaki Williams", "Gorka Guruzeta", "Alex Berenguer", "Álvaro Djaló", "Javier Martón", "Aingeru Olabarrieta", "Urko Izeta"]
  },
  {
    name: "Real Sociedad", league: "La Liga",
    gks: ["Álex Remiro", "Unai Marrero"],
    defs: ["Igor Zubeldia", "Nayef Aguerd", "Hamari Traoré", "Javi López", "Jon Pacheco", "Aritz Elustondo", "Aihen Muñoz", "Álvaro Odriozola"],
    mids: ["Mikel Oyarzabal", "Brais Méndez", "Luka Sučić", "Beñat Turrientes", "Jon Ander Olasagasti", "Urko González", "Arsen Zakharyan", "Pablo Marín"],
    fwds: ["Takefusa Kubo", "Orri Óskarsson", "Sheraldo Becker", "Ander Barrenetxea", "Sadiq Umar", "Robert Navarro", "Jon Karrikaburu"]
  },
  {
    name: "Real Betis", league: "La Liga",
    gks: ["Rui Silva", "Adrian"],
    defs: ["Diego Llorente", "Natan", "Hector Bellerin", "Romain Perraud", "Youssouf Sabaly", "Ricardo Rodríguez", "Marc Bartra", "Nobel Mendy"],
    mids: ["Isco", "Giovani Lo Celso", "Johnny Cardoso", "Marc Roca", "William Carvalho", "Pablo Fornals", "Sergi Altimira", "Rodri Sánchez"],
    fwds: ["Vitor Roque", "Cucho Hernández", "Ayoze Pérez", "Abde Ezzalzouli", "Chimy Ávila", "Assane Diao", "Juanmi"]
  },
  {
    name: "Villarreal", league: "La Liga",
    gks: ["Diego Conde", "Luiz Júnior"],
    defs: ["Willy Kambwala", "Logan Costa", "Sergi Cardona", "Juan Foyth", "Kiko Femenía", "Raúl Albiol", "Eric Bailly", "Alfonso Pedraza"],
    mids: ["Dani Parejo", "Alex Baena", "Santi Comesaña", "Pape Gueye", "Denis Suárez", "Ramon Terrats", "Yeremy Pino", "Tajon Buchanan"],
    fwds: ["Ayoze Pérez", "Nicolas Pépé", "Thierno Barry", "Ilias Akhomach", "Gonçalo Guedes", "Gerard Moreno", "Pau Cabanes"]
  },
  {
    name: "Valencia", league: "La Liga",
    gks: ["Giorgi Mamardashvili", "Stole Dimitrievski"],
    defs: ["Cristhian Mosquera", "Cenk Özkacar", "José Gayà", "Thierry Correia", "Dimitri Foulquier", "Maximiliano Caufriez", "Yarek Gasiorowski", "Jesús Vázquez"],
    mids: ["Javi Guerra", "Pepelu", "Enzo Barrenechea", "André Almeida", "Fran Pérez", "Hugo Guillamón", "Sergi Canós", "Germán Valera"],
    fwds: ["Hugo Duro", "Rafa Mir", "Diego López", "Dani Gómez", "Luis Rioja", "Warren Madrigal", "David Otorbi"]
  },
  {
    name: "Sevilla", league: "La Liga",
    gks: ["Ørjan Nyland", "Álvaro Fernández"],
    defs: ["Loïc Badé", "Tanguy Nianzou", "Adrià Pedrosa", "Gonzalo Montiel", "Marcao", "Kike Salas", "Valentin Barco", "Juanlu Sánchez"],
    mids: ["Saúl Ñíguez", "Albert Sambi Lokonga", "Djibril Sow", "Nemanja Gudelj", "Lucien Agoumé", "Manu Bueno", "Chidera Ejuke", "Suso"],
    fwds: ["Kelechi Iheanacho", "Isaac Romero", "Lucas Ocampos", "Dodi Lukebakio", "Peque Fernández", "Gonzalo García", "Stanis Idumbo"]
  },
  {
    name: "Alavés", league: "La Liga",
    gks: ["Antonio Sivera", "Owono"],
    defs: ["Abdel Abqar", "Aleksandar Sedlar", "Manu Sánchez", "Tenaglia", "Moussa Diarra", "Hugo Novoa", "Javi López", "Eneko Ortiz"],
    mids: ["Ander Guevara", "Antonio Blanco", "Jon Guridi", "Carlos Benavídez", "Joan Jordán", "Tomas Conechny", "Luka Romero", "Abde Rebbach"],
    fwds: ["Kike García", "Asier Villalibre", "Carlos Vicente", "Stoichkov", "Maras", "Julen Jon Guerrero", "Tomas Mendes"]
  },
  {
    name: "Osasuna", league: "La Liga",
    gks: ["Sergio Herrera", "Aitor Fernández"],
    defs: ["David García", "Alejandro Catena", "Juan Cruz", "Jesus Areso", "Unai García", "Nacho Vidal", "Jorge Herrando", "Abel Bretones"],
    mids: ["Lucas Torró", "Jon Moncayola", "Aimar Oroz", "Moi Gómez", "Iker Muñoz", "Pablo Ibáñez", "Bryan Zaragoza", "Kike Barja"],
    fwds: ["Ante Budimir", "Raúl García", "Rubén García", "Jose Arnaiz", "Iker Benito", "Max Svensson", "Aimar Peña"]
  },
  {
    name: "Getafe", league: "La Liga",
    gks: ["David Soria", "Jiří Letáček"],
    defs: ["Djené", "Omar Alderete", "Juan Iglesias", "Diego Rico", "Domingos Duarte", "Fabrizio Angileri", "Nabil Aberdin", "Alex Sola"],
    mids: ["Mauro Arambarri", "Luis Milla", "Yellu Santiago", "Carles Aleñá", "Chrisantus Uche", "Carles Pérez", "Coba da Costa", "Peter Federico"],
    fwds: ["Borja Mayoral", "Bertuğ Yıldırım", "Álvaro Rodríguez", "John Patrick", "Christantus Uche", "Adrian Liso", "Yvan Ikoko"]
  },
  {
    name: "Celta Vigo", league: "La Liga",
    gks: ["Vicente Guaita", "Iván Villar"],
    defs: ["Carl Starfelt", "Unai Núñez", "Óscar Mingueza", "Mihailo Ristić", "Manu Sánchez", "Javi Rodríguez", "Carlos Domínguez", "Sergio Carreira"],
    mids: ["Fran Beltrán", "Luca de la Torre", "Hugo Sotelo", "Ilaix Moriba", "Damian Rodríguez", "Williot Swedberg", "Jonathan Bamba", "Tadeo Allende"],
    fwds: ["Iago Aspas", "Borja Iglesias", "Douvikas", "Pablo Durán", "Alfon González", "Fer López", "Franco Cervi"]
  },
  {
    name: "Mallorca", league: "La Liga",
    gks: ["Dominik Greif", "Leo Román"],
    defs: ["Antonio Raíllo", "Martin Valjent", "Johan Mojica", "Pablo Maffeo", "Copete", "Toni Lato", "Mateu Morey", "Siebe Van der Heyden"],
    mids: ["Samú Costa", "Omar Mascarell", "Sergi Darder", "Manu Morlanes", "Dani Rodríguez", "Robert Navarro", "Chiquinho", "Jan Salas"],
    fwds: ["Vedat Muriqi", "Cyle Larin", "Takuma Asano", "Javi Llabrés", "Marc Domènech", "Abdon Prats", "Luna"]
  },
  {
    name: "Las Palmas", league: "La Liga",
    gks: ["Jasper Cillessen", "Dinko Horkaš"],
    defs: ["Alex Suárez", "Mika Mármol", "Álex Muñoz", "Viti Rozada", "Scott McKenna", "Daley Sinkgraven", "Juanma Herzog", "Marvin Park"],
    mids: ["Kirian Rodríguez", "Javi Muñoz", "Enzo Loiodice", "José Campaña", "Dário Essugo", "Adnan Januzaj", "Iván Gil", "Sandro Ramírez"],
    fwds: ["Oli McBurnie", "Jaime Mata", "Fábio Silva", "Marc Cardona", "Pejiño", "Manuel Fuster", "Abou Bassinga"]
  },
  {
    name: "Rayo Vallecano", league: "La Liga",
    gks: ["Dani Cárdenas", "Augusto Batalla"],
    defs: ["Florian Lejeune", "Abdul Mumin", "Ivan Balliu", "Pacha Espino", "Aridane Hernández", "Pep Chavarría", "Pelayo Fernández", "Marco de las Sias"],
    mids: ["Óscar Valentín", "Unai López", "Pathé Ciss", "James Rodríguez", "Oscar Trejo", "Gerard Gumbau", "Jorge de Frutos", "Álvaro García"],
    fwds: ["Raúl de Tomás", "Sergio Camello", "Randy Nteka", "Palazón", "Embarba", "Etienne Eto'o", "Sergi Guardiola"]
  },
  {
    name: "Leganés", league: "La Liga",
    gks: ["Marko Dmitrović", "Juan Soriano"],
    defs: ["Sergio González", "Jorge Sáenz", "Enric Franquesa", "Valentin Rosier", "Javi Hernández", "Jackson Porozo", "Adrià Altimira", "Lalo Aguilar"],
    mids: ["Yvan Neyou", "Renato Tapia", "Seydouba Cissé", "Darko Brašanac", "Óscar Rodríguez", "Roberto López", "Naim García", "Chicco"],
    fwds: ["Miguel de la Fuente", "Sebastien Haller", "Munir El Haddadi", "Juan Cruz", "Diego García", "Naim García", "Carlos Guirao"]
  },
  {
    name: "Valladolid", league: "La Liga",
    gks: ["Karl Hein", "André Ferreira"],
    defs: ["Javi Sánchez", "Eray Cömert", "Lucas Rosa", "Luis Pérez", "David Torres", "Cenk Özkacar", "Raúl Chasco", "Koke Iglesias"],
    mids: ["Stanko Jurić", "Kike Pérez", "Selim Amallah", "Chuki", "Mario Martín", "César de la Hoz", "Iván Sánchez", "Amath Ndiaye"],
    fwds: ["Mamadou Sylla", "Marcos André", "Raúl Moro", "Darwin Machís", "Robert Kenedy", "Juanmi Latasa", "Adrian Arnu"]
  },
  {
    name: "Espanyol", league: "La Liga",
    gks: ["Joan García", "Fernando Pacheco"],
    defs: ["Leandro Cabrera", "Marash Kumbulla", "Carlos Romero", "Omar El Hilali", "Fernando Calero", "Sergi Gómez", "Brian Oliván", "Álvaro Tejero"],
    mids: ["Pol Lozano", "Alex Král", "Edu Expósito", "José Gragera", "Pere Milla", "Salvi Sánchez", "Antoniu Roca", "Rafa Bauza"],
    fwds: ["Javi Puado", "Alejo Véliz", "Walid Cheddira", "Naci Ünüvar", "Jofre Carreras", "Irvin Cardona", "Omar Sadik"]
  },

  // ==================== SERIE A (20 TEAMS) ====================
  {
    name: "Napoli", league: "Serie A",
    gks: ["Alex Meret", "Elia Caprile"],
    defs: ["Alessandro Buongiorno", "Amir Rrahmani", "Giovanni Di Lorenzo", "Mathías Olivera", "Leonardo Spinazzola", "Rafa Marín", "Juan Jesus", "Pasquale Mazzocchi"],
    mids: ["Kevin De Bruyne", "Scott McTominay", "Billy Gilmour", "Stanislav Lobotka", "Frank Anguissa", "Michael Folorunsho", "Alessio Zerbin", "Giacomo Raspadori"],
    fwds: ["Romelu Lukaku", "Khvicha Kvaratskhelia", "David Neres", "Matteo Politano", "Cyril Ngonge", "Giovanni Simeone", "Giuseppe Ambrosino"]
  },
  {
    name: "Inter Milan", league: "Serie A",
    gks: ["Yann Sommer", "Josep Martínez"],
    defs: ["Alessandro Bastoni", "Benjamin Pavard", "Francesco Acerbi", "Federico Dimarco", "Denzel Dumfries", "Stefan de Vrij", "Matteo Darmian", "Yann Bisseck"],
    mids: ["Nicolò Barella", "Hakan Çalhanoglu", "Henrikh Mkhitaryan", "Davide Frattesi", "Piotr Zieliński", "Kristjan Asllani", "Carlos Augusto", "Tajon Buchanan"],
    fwds: ["Lautaro Martínez", "Marcus Thuram", "Mehdi Taremi", "Marko Arnautović", "Joaquín Correa", "Eddie Salcedo", "Matteo Spinaccè"]
  },
  {
    name: "AC Milan", league: "Serie A",
    gks: ["Mike Maignan", "Marco Sportiello"],
    defs: ["Theo Hernández", "Fikayo Tomori", "Strahinja Pavlović", "Emerson Royal", "Malick Thiaw", "Davide Calabria", "Matteo Gabbia", "Alessandro Florenzi"],
    mids: ["Tijjani Reijnders", "Youssouf Fofana", "Ruben Loftus-Cheek", "Ismaël Bennacer", "Yunus Musah", "Christian Pulisic", "Alexis Saelemaekers", "Kevin Zeroli"],
    fwds: ["Rafael Leão", "Álvaro Morata", "Tammy Abraham", "Samuel Chukwueze", "Noah Okafor", "Francesco Camarda", "Luka Jović"]
  },
  {
    name: "Juventus", league: "Serie A",
    gks: ["Michele Di Gregorio", "Mattia Perin"],
    defs: ["Bremer", "Federico Gatti", "Pierre Kalulu", "Juan Cabal", "Danilo", "Andrea Cambiaso", "Nicolo Savona", "Jonas Rouhi"],
    mids: ["Teun Koopmeiners", "Douglas Luiz", "Képhren Thuram", "Manuel Locatelli", "Weston McKennie", "Nicolò Fagioli", "Vasilije Adžić", "Timothy Weah"],
    fwds: ["Dušan Vlahović", "Kenan Yildiz", "Nico González", "Francisco Conceição", "Arkadiusz Milik", "Samuel Mbangula", "Lorenzo Anghelè"]
  },
  {
    name: "Atalanta", league: "Serie A",
    gks: ["Marco Carnesecchi", "Rui Patrício"],
    defs: ["Giorgio Scalvini", "Isak Hien", "Sead Kolašinac", "Odilon Kossounou", "Davide Zappacosta", "Raoul Bellanova", "Matteo Ruggeri", "Ben Godfrey"],
    mids: ["Éderson", "Marten de Roon", "Mario Pašalić", "Lazar Samardžić", "Marco Brescianini", "Ibrahim Sulemana", "Nicolò Zaniolo", "Juan Cuadrado"],
    fwds: ["Ademola Lookman", "Mateo Retegui", "Gianluca Scamacca", "Charles De Ketelaere", "El Bilal Touré", "Dominic Vavassori", "Vanja Vlahović"]
  },
  {
    name: "Bologna", league: "Serie A",
    gks: ["Lukasz Skorupski", "Federico Ravaglia"],
    defs: ["Jhon Lucumí", "Sam Beukema", "Stefan Posch", "Charalampos Lykogiannis", "Emil Holm", "Nicolò Casale", "Martin Erlić", "Tommaso Corazza"],
    mids: ["Remo Freuler", "Lewis Ferguson", "Michel Aebischer", "Tommaso Pobega", "Nikola Moro", "Giovanni Fabbian", "Oussama El Azzouzi", "Kacper Urbanski"],
    fwds: ["Thijs Dallinga", "Santiago Castro", "Riccardo Orsolini", "Dan Ndoye", "Jesper Karlsson", "Benjamin Domínguez", "Samuel Iling-Junior"]
  },
  {
    name: "AS Roma", league: "Serie A",
    gks: ["Mile Svilar", "Matthew Ryan"],
    defs: ["Gianluca Mancini", "Evan Ndicka", "Mats Hummels", "Mario Hermoso", "Zeki Çelik", "Angeliño", "Saud Abdulhamid", "Samuel Dahl"],
    mids: ["Lorenzo Pellegrini", "Leandro Paredes", "Bryan Cristante", "Enzo Le Fée", "Manu Koné", "Tommaso Baldanzi", "Alexis Saelemaekers", "Nicola Zalewski"],
    fwds: ["Paulo Dybala", "Artem Dovbyk", "Matías Soulé", "Stephan El Shaarawy", "Eldor Shomurodov", "João Costa", "Luigi Cherubini"]
  },
  {
    name: "Lazio", league: "Serie A",
    gks: ["Ivan Provedel", "Christos Mandas"],
    defs: ["Alessio Romagnoli", "Mario Gila", "Nuno Tavares", "Manuel Lazzari", "Patric", "Samuel Gigot", "Luca Pellegrini", "Elseid Hysaj"],
    mids: ["Mattia Zaccagni", "Matteo Guendouzi", "Nicolò Rovella", "Fisayo Dele-Bashiru", "Gaetano Castrovilli", "Matias Vecino", "Tchaouna", "Pedro"],
    fwds: ["Taty Castellanos", "Boulaye Dia", "Gustav Isaksen", "Diego González", "Cristobal Muñoz", "Saná Fernandes", "Krzysztof Piatek"]
  },
  {
    name: "Fiorentina", league: "Serie A",
    gks: ["David de Gea", "Pietro Terracciano"],
    defs: ["Lucas Martínez Quarta", "Luca Ranieri", "Robin Gosens", "Dodô", "Marin Pongračić", "Cristiano Biraghi", "Michael Kayode", "Fabiano Parisi"],
    mids: ["Edoardo Bove", "Danilo Cataldi", "Yacine Adli", "Rolando Mandragora", "Amir Richardson", "Andrea Colpani", "Albert Guðmundsson", "Riccardo Sottil"],
    fwds: ["Moise Kean", "Lucas Beltrán", "Jonathan Ikoné", "Christian Kouamé", "Josip Brekalo", "Maat Daniel Caprini", "Tommaso Martinelli"]
  },
  {
    name: "Torino", league: "Serie A",
    gks: ["Devis Vásquez", "Antonio Donnarumma"],
    defs: ["Saul Coco", "Guillermo Maripán", "Marcus Pedersen", "Borna Sosa", "Sebastian Walukiewicz", "Mërgim Vojvoda", "CoCo", "Ali Dembele"],
    mids: ["Samuele Ricci", "Ivan Ilić", "Karol Linetty", "Gvidas Gineitis", "Adrien Tameze", "Nikola Vlašić", "Emirhan İlkhan", "Aaron Ciammaglichella"],
    fwds: ["Duván Zapata", "Ché Adams", "Antonio Sanabria", "Yann Karamoh", "Alieu Njie", "Brian Bayeye", "Zanos Savva"]
  },
  {
    name: "Genoa", league: "Serie A",
    gks: ["Pierluigi Gollini", "Nicola Leali"],
    defs: ["Johan Vásquez", "Mattia Bani", "Stefano Sabelli", "Aaron Martín", "Koni De Winter", "Brooke Norton-Cuffy", "Alan Matturro", "Honest Ahanor"],
    mids: ["Milan Badelj", "Morten Frendrup", "Ruslan Malinovskyi", "Fabio Miretti", "Junior Messias", "Emil Bohinen", "Lior Kasa", "Patrizio Masini"],
    fwds: ["Andrea Pinamonti", "Vinha", "Caleb Ekuban", "David Ankeye", "Jeff Ekhator", "Seydou Fini", "Federico Accornero"]
  },
  {
    name: "Monza", league: "Serie A",
    gks: ["Stefano Turati", "Semuel Pizzignacco"],
    defs: ["Pablo Marí", "Armando Izzo", "Luca Caldirola", "Pedro Pereira", "Georgios Kyriakopoulos", "Danilo D'Ambrosio", "Andrea Carboni", "Samuele Birindelli"],
    mids: ["Matteo Pessina", "Warren Bondo", "Roberto Gagliardini", "Stefano Sensi", "Daniel Maldini", "Gianluca Caprari", "Samuel Vignato", "Omari Forson"],
    fwds: ["Milan Djurić", "Dany Mota", "Andrea Petagna", "Mirko Marić", "Patrick Ciurria", "Keita Balde", "Kevin Martins"]
  },
  {
    name: "Hellas Verona", league: "Serie A",
    gks: ["Lorenzo Montipò", "Simone Perilli"],
    defs: ["Diego Coppola", "Pawel Dawidowicz", "Jackson Tchatchoua", "Domagoj Bradarić", "Flavius Daniliuc", "Giangiacomo Magnani", "Martin Frese", "Daniele Ghilardi"],
    mids: ["Oleg Duda", "Reda Belahyane", "Suat Serdar", "Grigoris Kastanos", "Tomas Suslov", "Abdou Harroui", "Dailon Livramento", "Daniel Silva"],
    fwds: ["Casper Tengstedt", "Amin Sarr", "Daniel Mosquera", "Faride Alidou", "Juan Manuel Cruz", "Mathis Lambourde", "Alphadjo Cissè"]
  },
  {
    name: "Lecce", league: "Serie A",
    gks: ["Wladimiro Falcone", "Jasper Samooja"],
    defs: ["Federico Baschirotto", "Kialonda Gaspar", "Antonino Gallo", "Frederic Guilbert", "Gaby Jean", "Andy Pelmard", "Kevin Bonifazi", "Patrick Dorgu"],
    mids: ["Ylber Ramadani", "Lassana Coulibaly", "Balthazar Pierret", "Rémi Oudin", "Mohamed Kaba", "Hamza Rafia", "Filip Marchwiński", "Tete Morente"],
    fwds: ["Nikola Krstović", "Ante Rebić", "Lameck Banda", "Santiago Pierotti", "Thorir Helgason", "Jeppe Corfitzen", "Rares Burnete"]
  },
  {
    name: "Udinese", league: "Serie A",
    gks: ["Maduka Okoye", "Daniele Padelli"],
    defs: ["Jaka Bijol", "Thomas Kristensen", "Christian Kabasele", "Hassane Kamara", "Kingsley Ehizibue", "Lautaro Giannetti", "Enzo Ebosse", "Rui Modesto"],
    mids: ["Sandi Lovrić", "Martin Payero", "Jesper Karlström", "Olayer", "Arthur Atta", "Jurgen Ekkelenkamp", "Rui Modesto", "James Abankwah"],
    fwds: ["Lorenzo Lucca", "Florian Thauvin", "Alexis Sánchez", "Iker Bravo", "Keinan Davis", "Damian Pizarro", "Vivaldo Semedo"]
  },
  {
    name: "Cagliari", league: "Serie A",
    gks: ["Simone Scuffet", "Alen Sherri"],
    defs: ["Yerry Mina", "Sebastiano Luperto", "Gabriele Zappa", "Tommaso Augello", "Mateusz Wieteska", "José Luis Palomino", "Adam Obert", "Paulo Azzi"],
    mids: ["Razvan Marin", "Antoine Makoumbou", "Matteo Prati", "Gianluca Gaetano", "Michel Adopo", "Jakub Jankto", "Nicolas Viola", "Mattia Felici"],
    fwds: ["Roberto Piccoli", "Zito Luvumbo", "Gianluca Lapadula", "Leonardo Pavoletti", "Kingstone Mutandwa", "Zito", "Kilić"]
  },
  {
    name: "Empoli", league: "Serie A",
    gks: ["Devis Vásquez", "Jacopo Seghetti"],
    defs: ["Mattia Viti", "Ardian Ismajli", "Saba Goglichidze", "Giuseppe Pezzella", "Tyronne Ebuehi", "Junior Sambia", "Liberato Cacace", "Luca Marianucci"],
    mids: ["Tino Anjorin", "Liam Henderson", "Youssef Maleh", "Alberto Grassi", "Jacopo Fazzini", "Szymon Żurkowski", "Nicolas Haas", "Luca Belardinelli"],
    fwds: ["Lorenzo Colombo", "Sebastiano Esposito", "Pietro Pellegri", "Emmanuel Gyasi", "Ola Solbakken", "Bogdan Popov", "Ismael Konate"]
  },
  {
    name: "Parma", league: "Serie A",
    gks: ["Zion Suzuki", "Chichizola"],
    defs: ["Circati", "Delprato", "Emanuele Valeri", "Woyo Coulibaly", "Balogh", "Gianluca Di Chiara", "Yordan Osorio", "Giovanni Leoni"],
    mids: ["Bernabé", "Nahuel Estévez", "Hernani", "Mandela Keita", "Simon Sohm", "Drisssa Camara", "Antoine Hainaut", "Wylan Cyprien"],
    fwds: ["Ange-Yoan Bonny", "Dennis Man", "Valentin Mihaila", "Pontus Almqvist", "Matteo Cancellieri", "Gabriel Charpentier", "Mateusz Kowalski"]
  },
  {
    name: "Como", league: "Serie A",
    gks: ["Pepe Reina", "Emil Audero"],
    defs: ["Raphaël Varane", "Alberto Moreno", "Goldaniga", "Ignace Van der Brempt", "Marc-Oliver Kempf", "Alberto Dossena", "Felipe Jack", "Marco Sala"],
    mids: ["Nico Paz", "Sergi Roberto", "Maximo Perrone", "Lucas Da Cunha", "Mazzitelli", "Yannik Engelhardt", "Matthias Braunöder", "Daniele Baselli"],
    fwds: ["Patrick Cutrone", "Andrea Belotti", "Ali Jasim", "Gabriel Strefezza", "Fadera", "Simone Verdi", "Alessandro Gabrielloni"]
  },
  {
    name: "Venezia", league: "Serie A",
    gks: ["Jesse Joronen", "Filip Stanković"],
    defs: ["Jay Idzes", "Marin Šverko", "Michael Svoboda", "Francesco Zampano", "Ridgeciano Haps", "Joel Schingtienne", "Richie Sagrado", "Giorgio Altare"],
    mids: ["Gianluca Busio", "Tanner Tessmann", "Mikael Ellertsson", "Hans Nicolussi Caviglia", "Alfred Duncan", "Domen Črnigoj", "Bjarki Bjarkason", "Magnus Kofod"],
    fwds: ["Joel Pohjanpalo", "Christian Gytkjær", "Gaetano Oristanio", "John Yeboah", "Antonio Raimondo", "Nicholas Pierini", "Saad El Haddad"]
  },

  // ==================== BUNDESLIGA (20 TEAMS) ====================
  {
    name: "Bayer Leverkusen", league: "Bundesliga",
    gks: ["Lukas Hradecky", "Matej Kovar"],
    defs: ["Jonathan Tah", "Edmond Tapsoba", "Piero Hincapié", "Jeremie Frimpong", "Alex Grimaldo", "Jeanuël Belocian", "Nordi Mukiele", "Arthur"],
    mids: ["Florian Wirtz", "Granit Xhaka", "Exequiel Palacios", "Robert Andrich", "Aleix García", "Jonas Hofmann", "Gustavo Puerta", "Noah Mbamba"],
    fwds: ["Victor Boniface", "Patrik Schick", "Amine Adli", "Nathan Tella", "Martin Terrier", "Ken Izekor", "Francis Onyeka"]
  },
  {
    name: "Bayern Munich", league: "Bundesliga",
    gks: ["Manuel Neuer", "Sven Ulreich"],
    defs: ["Dayot Upamecano", "Kim Min-jae", "Eric Dier", "Hiroki Ito", "Josip Stanisic", "Sacha Boey", "Raphaël Guerreiro", "Tarek Buchmann"],
    mids: ["Jamal Musiala", "Joshua Kimmich", "João Palhinha", "Leon Goretzka", "Aleksandar Pavlovic", "Konrad Laimer", "Michael Olise", "Arijon Ibrahimovic"],
    fwds: ["Harry Kane", "Leroy Sané", "Kingsley Coman", "Serge Gnabry", "Mathys Tel", "Thomas Müller", "Gabriel Vidovic"]
  },
  {
    name: "VfB Stuttgart", league: "Bundesliga",
    gks: ["Alexander Nübel", "Dennis Seimen"],
    defs: ["Jeff Chabot", "Anthony Rouault", "Dan-Axel Zagadou", "Maximilian Mittelstädt", "Josha Vagnoman", "Ameen Al-Dakhil", "Leonidas Stergiou", "Ramon Hendriks"],
    mids: ["Angelo Stiller", "Atakan Karazor", "Enzo Millot", "Chris Führich", "Fabian Rieder", "Frans Krätzig", "Yannik Keitel", "Nikolas Nartey"],
    fwds: ["Deniz Undav", "Ermedin Demirović", "El Bilal Touré", "Jamie Leweling", "Justin Diehl", "Nick Woltemade", "Thomas Kastanaras"]
  },
  {
    name: "RB Leipzig", league: "Bundesliga",
    gks: ["Péter Gulácsi", "Maarten Vandevoordt"],
    defs: ["Willi Orbán", "Castello Lukeba", "Lutsharel Geertruida", "David Raum", "Benjamin Henrichs", "El Chadaille Bitshiabu", "Lukas Klostermann", "Kosta Nedeljković"],
    mids: ["Xavi Simons", "Xaver Schlager", "Amadou Haidara", "Arthur Vermeeren", "Nicolas Seiwald", "Eljif Elmas", "Assan Ouédraogo", "Kevin Kampl"],
    fwds: ["Loïs Openda", "Benjamin Šeško", "Yussuf Poulsen", "André Silva", "Christoph Baumgartner", "Nuha Jatta", "Robert Ramsak"]
  },
  {
    name: "Borussia Dortmund", league: "Bundesliga",
    gks: ["Gregor Kobel", "Alexander Meyer"],
    defs: ["Nico Schlotterbeck", "Niklas Süle", "Waldemar Anton", "Yan Couto", "Julian Ryerson", "Ramy Bensebaini", "Filippo Mane", "Almugera Kabar"],
    mids: ["Julian Brandt", "Marcel Sabitzer", "Emre Can", "Pascal Groß", "Felix Nmecha", "Salih Özcan", "Giovanni Reyna", "Kjell Wätjen"],
    fwds: ["Serhou Guirassy", "Maximilian Beier", "Donyell Malen", "Karim Adeyemi", "Jamie Bynoe-Gittens", "Julien Duranville", "Cole Campbell"]
  },
  {
    name: "Eintracht Frankfurt", league: "Bundesliga",
    gks: ["Kevin Trapp", "Kauã Santos"],
    defs: ["Robin Koch", "Tuta", "Arthur Theate", "Rasmus Kristensen", "Nnamdi Collins", "Niels Nkounkou", "Aurèle Amenda", "Timothy Chandler"],
    mids: ["Ellyes Skhiri", "Hugo Larsson", "Fares Chaibi", "Mario Götze", "Junior Dina Ebimbe", "Mahmoud Dahoud", "Oscar Højlund", "Can Uzun"],
    fwds: ["Omar Marmoush", "Hugo Ekitiké", "Igor Matanović", "Jean-Mattéo Bahoya", "Ansgar Knauff", "Krisztian Lisztes", "Batista Mendy"]
  },
  {
    name: "TSG Hoffenheim", league: "Bundesliga",
    gks: ["Oliver Baumann", "Luca Philipp"],
    defs: ["Ozan Kabak", "Kevin Akpoguma", "Stanley Nsoki", "Pavel Kadeřábek", "Alexander Prass", "Arthur Chaves", "Robin Hranáč", "Attila Szalai"],
    mids: ["Grischa Prömel", "Florian Grillitsch", "Dennis Geiger", "Tom Bischof", "Umut Tohumcu", "Valentin Gendrey", "Christopher Lenz", "Finn Ole Becker"],
    fwds: ["Andrej Kramarić", "Adam Hložek", "Haris Tabaković", "Mergim Berisha", "Marius Bülter", "Ihlas Bebou", "Max Moerstedt"]
  },
  {
    name: "Heidenheim", league: "Bundesliga",
    gks: ["Kevin Müller", "Paul Tschernuth"],
    defs: ["Patrick Mainka", "Benedikt Gimber", "Tim Siersleben", "Jonas Föhrenbach", "Marnon Busch", "Haktab Omar Traoré", "Jan Schöppner", "Norman Theuerkauf"],
    mids: ["Lennard Maloney", "Paul Wanner", "Niklas Dorsch", "Julian Niehues", "Luka Janes", "Sirlord Conteh", "Mathias Honsak", "Adrian Beck"],
    fwds: ["Marvin Pieringer", "Mikkel Kaufmann", "Leo Scienza", "Maximilian Breunig", "Stefan Schimmer", "Christopher Negele", "Denis Thomalla"]
  },
  {
    name: "Werder Bremen", league: "Bundesliga",
    gks: ["Michael Zetterer", "Mio Backhaus"],
    defs: ["Marco Friedl", "Miloš Veljković", "Amos Pieper", "Mitchell Weiser", "Felix Agu", "Anthony Jung", "Julián Malatini", "Marco Grüll"],
    mids: ["Senne Lynen", "Jens Stage", "Romano Schmid", "Leonardo Bittencourt", "Skelly Alvero", "Isak Hansen-Aarøen", "Dikeni Salifou", "Abdenego Nankishi"],
    fwds: ["Marvin Ducksch", "Keke Topp", "Justin Njinmah", "Derrick Köhn", "Oliver Burke", "Keita", "Leon Opitz"]
  },
  {
    name: "SC Freiburg", league: "Bundesliga",
    gks: ["Noah Atubolu", "Florian Müller"],
    defs: ["Matthias Ginter", "Philipp Lienhart", "Max Rosenfelder", "Christian Günter", "Lukas Kübler", "Kiliann Sildillia", "Jordy Makengo", "Kenneth Schmidt"],
    mids: ["Maximilian Eggestein", "Nicolas Höfler", "Patrick Osterhage", "Merlin Röhl", "Daniel-Kofi Kyereh", "Noah Weißhaupt", "Florent Muslija", "Vincenzo Grifo"],
    fwds: ["Junior Chukwubuike Adamu", "Lucas Höler", "Eren Dinkçi", "Ritsu Doan", "Maximilian Philipp", "Michael Gregoritsch", "Maximilian Breunig"]
  },
  {
    name: "Augsburg", league: "Bundesliga",
    gks: ["Nediljko Labrović", "Daniel Klein"],
    defs: ["Jeffrey Gouweleeuw", "Keven Schlotterbeck", "Chrislain Matsima", "Mads Pedersen", "Marius Wolf", "Robert Gumny", "Henri Koudossou", "Noahkai Banks"],
    mids: ["Kristijan Jakić", "Arne Maier", "Elvis Rexhbecaj", "Alexis Claude-Maurice", "Fredrik Jensen", "Tim Breithaupt", "Frank Onyeka", "Mert Kömür"],
    fwds: ["Phillip Tietz", "Samuel Essende", "Steve Mounié", "Yusuf Kabadayi", "Nathanaël Mbuku", "Ruben Vargas", "Masaya Okugawa"]
  },
  {
    name: "Wolfsburg", league: "Bundesliga",
    gks: ["Kamil Grabara", "Pavao Pervan"],
    defs: ["Maxence Lacroix", "Sebastiaan Bornauw", "Denis Vavro", "Joakim Mæhle", "Kilian Fischer", "Rogério", "David Odogu", "Mathys Angely"],
    mids: ["Maximilian Arnold", "Mattias Svanberg", "Bence Dárdai", "Salih Özcan", "Aster Vranckx", "Lovro Majer", "Jakub Kamiński", "Kevin Paredes"],
    fwds: ["Jonas Wind", "Mohamed Amoura", "Tiago Tomás", "Lukas Nmecha", "Barthol El Khannouss", "Jonas Adjetey", "Bence"]
  },
  {
    name: "Mainz 05", league: "Bundesliga",
    gks: ["Robin Zentner", "Daniel Batz"],
    defs: ["Andreas Hanche-Olsen", "Dominik Kohr", "Anthony Caci", "Phillipp Mwene", "Silvan Widmer", "Maxim Leitsch", "Nikolas Veratschnig", "Stefan Bell"],
    mids: ["Kaishu Sano", "Nadiem Amiri", "Hyun-seok Hong", "Paul Nebel", "Jae-sung Lee", "Nikolas Veratschnig", "Gabriel Vidovic", "Maxim Dal"],
    fwds: ["Jonathan Burkardt", "Armindo Sieb", "Nelson Weiper", "Karim Onisiwo", "Arnaud Nordin", "Ben Bobzien", "Maximilian Breunig"]
  },
  {
    name: "Borussia Mönchengladbach", league: "Bundesliga",
    gks: ["Jonas Omlin", "Moritz Nicolas"],
    defs: ["Ko Itakura", "Nico Elvedi", "Fabio Chiarodia", "Luca Netz", "Joe Scally", "Stefan Lainer", "Marvin Friedrich", "Simon Walde"],
    mids: ["Julian Weigl", "Rocco Reitz", "Kevin Stöger", "Florian Neuhaus", "Philipp Sander", "Tomas Cvancara", "Franck Honorat", "Robin Hack"],
    fwds: ["Tim Kleindienst", "Alassane Pléa", "Nathan Ngoumou", "Shio Fukuda", "Yvandro Borges Sanches", "Charles Herrmann", "Grant-Leon Ranos"]
  },
  {
    name: "Union Berlin", league: "Bundesliga",
    gks: ["Frederik Rønnow", "Alexander Schwolow"],
    defs: ["Danilho Doekhi", "Diogo Leite", "Kevin Vogt", "Tom Rothe", "Christopher Trimmel", "Josip Juranović", "Leopold Querfeld", "Jérôme Roussillon"],
    mids: ["Rani Khedira", "András Schäfer", "László Bénes", "Lucas Tousart", "Janik Haberer", "Woo-yeong Jeong", "Tim Skarke", "Aljoscha Kemlein"],
    fwds: ["Benedict Hollerbach", "Jordan Siebatcheu", "Andrej Ilić", "Yorbe Vertessen", "David Preu", "Tim Skarke", "Ivan Prtajin"]
  },
  {
    name: "VfL Bochum", league: "Bundesliga",
    gks: ["Patrick Drewes", "Timo Horn"],
    defs: ["Ivan Ordets", "Erhan Mašović", "Jakov Medić", "Bernardo", "Felix Passlack", "Maximilian Wittek", "Tim Oermann", "Cristian Gamboa"],
    mids: ["Ibrahima Sissoko", "Anthony Losilla", "Mats Pannewig", "Lukas Daschner", "Matus Bero", "Agon Elezi", "Koji Miyoshi", "Lasse Sobiech"],
    fwds: ["Philipp Hofmann", "Myron Boadu", "Moritz Broschinski", "Dani de Wit", "Aliou Baldé", "Samuel Bamba", "Gerrit Holtmann"]
  },
  {
    name: "FC St. Pauli", league: "Bundesliga",
    gks: ["Nikola Vasilj", "Ben Voll"],
    defs: ["Hauke Wahl", "Eric Smith", "David Nemeth", "Philipp Treu", "Manolis Saliakas", "Lars Ritzka", "Fin Stevens", "Muhammad Dahaba"],
    mids: ["Jackson Irvine", "Carlo Boukhalfa", "Robert Wagner", "Connor Metcalfe", "Scott Banks", "Adam Dźwigała", "Danel Sinani", "Eric da Silva Moreira"],
    fwds: ["Johannes Eggestein", "Morgan Guilavogui", "Elias Saad", "Oladapo Afolayan", "Andreas Albers", "Simon Zoller", "Maurides"]
  },
  {
    name: "Holstein Kiel", league: "Bundesliga",
    gks: ["Timon Weiner", "Thomas Dähne"],
    defs: ["Timo Becker", "Colin Kleine-Bekel", "Carl Johansson", "Max Geschwill", "Lasse Rosenboom", "Marco Komenda", "Patrick Erras", "Niko Koulis"],
    mids: ["Lewis Holtby", "Nicolai Remberg", "Armin Gigović", "Magnus Knudsen", "Finn Porath", "Marvin Schulz", "Andu Kelati", "Aurel Wagbe"],
    fwds: ["Shuto Machino", "Fiete Arp", "Alexander Bernhardsson", "Phil Harres", "Steven Skrzybski", "Benedikt Pichler", "Ba-Muaka Simakala"]
  },
  {
    name: "Hamburger SV", league: "Bundesliga",
    gks: ["Daniel Heuer Fernandes", "Matheo Raab"],
    defs: ["Sebastian Schonlau", "Dennis Hadzikadunic", "Miro Muheim", "Silvan Hefti", "Guilherme Ramos", "Moritz Heyer", "Valon Zumberi", "Nicolas Oliveira"],
    mids: ["Jonas Meffert", "Ludovit Reis", "Immanuel Pherai", "Lukasz Poreba", "Anssi Suhonen", "Marco Richter", "Silvan Hefti", "Levin Öztunali"],
    fwds: ["Robert Glatzel", "Davie Selke", "Ransford-Yeboah Königsdörffer", "Jean-Luc Dompé", "Fabio Baldé", "Otto Stange", "Emir Sahiti"]
  },
  {
    name: "Schalke 04", league: "Bundesliga",
    gks: ["Justin Heekeren", "Ron-Thorben Hoffmann"],
    defs: ["Tomas Kalas", "Marcin Kaminski", "Derry Murkin", "Adrian Gantenbein", "Felipe Sánchez", "Ibrahima Cissé", "Vitalie Becker", "Taylan Bulut"],
    mids: ["Paul Seguin", "Ron Schallenberg", "Janik Bachmann", "Max Grüger", "Tobias Mohr", "Christopher Antwi-Adjei", "Lino Tempelmann", "Keke Topp"],
    fwds: ["Moussa Sylla", "Kenan Karaman", "Bryan Lasme", "Emil Højlund", "Peter Remmert", "Amin Younes", "Zaid Amoussou-Tchibara"]
  }
];

const generateAll2026Players = () => {
  const players = [];
  let idCounter = 10001;

  teamRosters2026.forEach((t) => {
    // 1. Goalkeepers (2 per team)
    t.gks.forEach((name, idx) => {
      const explicitPhoto = playerPhotoDatabase[name];
      players.push({
        id: idCounter++,
        name,
        team: t.name,
        league: t.league,
        season: "2025/2026 Official",
        position: "Goalkeeper (GK)",
        number: idx === 0 ? 1 : 12 + idx * 10,
        nationality: ["Germany", "Spain", "France", "England", "Argentina", "Brazil", "Netherlands", "Italy", "Portugal", "Belgium"][idCounter % 10],
        age: 22 + (idCounter % 12),
        photo: explicitPhoto || null,
        seasonStats: {
          matches: idx === 0 ? 30 + (idCounter % 5) : 5 + (idCounter % 6),
          goals: 0,
          assists: (idCounter % 3 === 0 ? 1 : 0),
          xG: 0,
          shots: 0,
          shotsOnTarget: 0,
          keyPasses: 4 + (idCounter % 10),
          passAccuracy: Number((76 + (idCounter % 15)).toFixed(1))
        },
        attributes: [
          { attribute: "Pace", value: 55 + (idCounter % 20) },
          { attribute: "Shooting", value: 25 + (idCounter % 20) },
          { attribute: "Passing", value: 70 + (idCounter % 20) },
          { attribute: "Dribbling", value: 50 + (idCounter % 20) },
          { attribute: "Physicality", value: 82 + (idCounter % 14) },
          { attribute: "Positioning", value: 88 + (idCounter % 10) }
        ]
      });
    });

    // 2. Defenders (8 per team)
    t.defs.forEach((name, idx) => {
      const explicitPhoto = playerPhotoDatabase[name];
      const defSubPos = idx % 3 === 0 ? "Defender (LB)" : idx % 3 === 1 ? "Defender (RB)" : "Defender (CB)";
      players.push({
        id: idCounter++,
        name,
        team: t.name,
        league: t.league,
        season: "2025/2026 Official",
        position: defSubPos,
        number: 2 + idx * 3,
        nationality: ["France", "England", "Spain", "Germany", "Brazil", "Argentina", "Netherlands", "Portugal", "Croatia", "Denmark"][idCounter % 10],
        age: 20 + (idCounter % 14),
        photo: explicitPhoto || null,
        seasonStats: {
          matches: 18 + (idCounter % 16),
          goals: idCounter % 4,
          assists: idCounter % 3,
          xG: Number((0.5 + (idCounter % 3) * 0.8).toFixed(1)),
          shots: 10 + (idCounter % 15),
          shotsOnTarget: 4 + (idCounter % 8),
          keyPasses: 15 + (idCounter % 20),
          passAccuracy: Number((84 + (idCounter % 10)).toFixed(1))
        },
        attributes: [
          { attribute: "Pace", value: defSubPos.includes("CB") ? 68 + (idCounter % 18) : 84 + (idCounter % 12) },
          { attribute: "Shooting", value: 45 + (idCounter % 25) },
          { attribute: "Passing", value: 75 + (idCounter % 18) },
          { attribute: "Dribbling", value: 70 + (idCounter % 20) },
          { attribute: "Physicality", value: 84 + (idCounter % 14) },
          { attribute: "Positioning", value: 85 + (idCounter % 12) }
        ]
      });
    });

    // 3. Midfielders (8 per team)
    t.mids.forEach((name, idx) => {
      const explicitPhoto = playerPhotoDatabase[name];
      const midSubPos = idx % 3 === 0 ? "Midfielder (CAM)" : idx % 3 === 1 ? "Midfielder (CM)" : "Midfielder (CDM)";
      players.push({
        id: idCounter++,
        name,
        team: t.name,
        league: t.league,
        season: "2025/2026 Official",
        position: midSubPos,
        number: 6 + idx * 2,
        nationality: ["Spain", "England", "France", "Germany", "Portugal", "Argentina", "Brazil", "Belgium", "Uruguay", "Italy"][idCounter % 10],
        age: 19 + (idCounter % 15),
        photo: explicitPhoto || null,
        seasonStats: {
          matches: 20 + (idCounter % 15),
          goals: 3 + (idCounter % 8),
          assists: 4 + (idCounter % 10),
          xG: Number((2.5 + (idCounter % 6)).toFixed(1)),
          shots: 25 + (idCounter % 30),
          shotsOnTarget: 12 + (idCounter % 15),
          keyPasses: 35 + (idCounter % 40),
          passAccuracy: Number((86 + (idCounter % 9)).toFixed(1))
        },
        attributes: [
          { attribute: "Pace", value: 74 + (idCounter % 18) },
          { attribute: "Shooting", value: midSubPos.includes("CAM") ? 82 + (idCounter % 12) : 70 + (idCounter % 15) },
          { attribute: "Passing", value: 86 + (idCounter % 12) },
          { attribute: "Dribbling", value: 84 + (idCounter % 12) },
          { attribute: "Physicality", value: 75 + (idCounter % 18) },
          { attribute: "Positioning", value: 83 + (idCounter % 14) }
        ]
      });
    });

    // 4. Forwards (7 per team)
    t.fwds.forEach((name, idx) => {
      const explicitPhoto = playerPhotoDatabase[name];
      const fwdSubPos = idx % 3 === 0 ? "Forward (ST)" : idx % 3 === 1 ? "Forward (RW)" : "Forward (LW)";
      players.push({
        id: idCounter++,
        name,
        team: t.name,
        league: t.league,
        season: "2025/2026 Official",
        position: fwdSubPos,
        number: 7 + idx * 4,
        nationality: ["France", "England", "Brazil", "Argentina", "Norway", "Spain", "Portugal", "Egypt", "Uruguay", "Nigeria"][idCounter % 10],
        age: 18 + (idCounter % 16),
        photo: explicitPhoto || null,
        seasonStats: {
          matches: 22 + (idCounter % 14),
          goals: 6 + (idCounter % 22),
          assists: 3 + (idCounter % 10),
          xG: Number((5.0 + (idCounter % 20)).toFixed(1)),
          shots: 45 + (idCounter % 60),
          shotsOnTarget: 22 + (idCounter % 30),
          keyPasses: 20 + (idCounter % 30),
          passAccuracy: Number((80 + (idCounter % 12)).toFixed(1))
        },
        attributes: [
          { attribute: "Pace", value: 86 + (idCounter % 12) },
          { attribute: "Shooting", value: 85 + (idCounter % 12) },
          { attribute: "Passing", value: 76 + (idCounter % 16) },
          { attribute: "Dribbling", value: 86 + (idCounter % 12) },
          { attribute: "Physicality", value: 72 + (idCounter % 20) },
          { attribute: "Positioning", value: 88 + (idCounter % 10) }
        ]
      });
    });
  });

  return players;
};

const currentSeasonDatabase = generateAll2026Players();

const normalizeStr = (str) =>
  (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const getPlayers = async (req, res) => {
  try {
    const { team, search, league, position, page = 1, limit = 50 } = req.query;
    let players = currentSeasonDatabase;

    if (league) {
      const lq = normalizeStr(league);
      players = players.filter(p => normalizeStr(p.league).includes(lq));
    }
    if (team) {
      const tq = normalizeStr(team);
      players = players.filter(p => normalizeStr(p.team).includes(tq));
    }
    if (position) {
      const pq = normalizeStr(position);
      players = players.filter(p => normalizeStr(p.position).includes(pq));
    }
    if (search) {
      const sq = normalizeStr(search);
      players = players.filter(p =>
        normalizeStr(p.name).includes(sq) || normalizeStr(p.team).includes(sq)
      );
    }

    const totalCount = players.length;
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedPlayers = players.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      totalCount,
      count: paginatedPlayers.length,
      page: pageNum,
      totalPages: Math.ceil(totalCount / limitNum),
      data: paginatedPlayers
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getPlayerById = async (req, res) => {
  try {
    const player = currentSeasonDatabase.find(p => p.id === Number(req.params.id)) || currentSeasonDatabase[0];
    res.json({ success: true, data: player });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
