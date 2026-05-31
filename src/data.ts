export interface Flashcard {
  id: number;
  question: string;
  answer: string;
  pokemonId: number; // For fetching Pokemon image
}

// Randomly assign a pokemon ID (1 to 151, generation 1) to make it fun.
function getPokemonId() {
  return Math.floor(Math.random() * 151) + 1;
}

export const flashcardsData: Flashcard[] = [
  {
    id: 1,
    question: "Name the three types of wired internet connections described in Unit 1.",
    answer: "Dial-up, DSL, and Cable/Fiber-optic connections.",
    pokemonId: 25, // Pikachu
  },
  {
    id: 2,
    question: "What is the primary difference between DSL and a dial-up connection?",
    answer: "DSL allows simultaneous use of the phone and internet, whereas dial-up does not.",
    pokemonId: 1, // Bulbasaur
  },
  {
    id: 3,
    question: "What are the three wireless internet access technologies mentioned in the textbook?",
    answer: "Cellular, satellite, and Wi-Fi connections.",
    pokemonId: 4, // Charmander
  },
  {
    id: 4,
    question: "What does the 'A' in ADSL stand for, and what does it imply about data speeds?",
    answer: "Asymmetric, meaning download speeds are faster than upload speeds.",
    pokemonId: 7, // Squirtle
  },
  {
    id: 5,
    question: "Which switching technology requires a dedicated connection channel to be established before communication starts?",
    answer: "Circuit switching.",
    pokemonId: getPokemonId(),
  },
  {
    id: 6,
    question: "Name the two subtypes of packet switching technologies.",
    answer: "Datagram and Virtual Circuit packet switching.",
    pokemonId: getPokemonId(),
  },
  {
    id: 7,
    question: "List the four layers of the TCP/IP model.",
    answer: "Application, Transport, Internet, and Network Access layers.",
    pokemonId: getPokemonId(),
  },
  {
    id: 8,
    question: "Why is UDP generally faster than TCP?",
    answer: "UDP does not require a connection-establishing 'handshake' or delivery acknowledgments.",
    pokemonId: getPokemonId(),
  },
  {
    id: 9,
    question: "The global system of interconnected computer networks is the _____, while the system of documents accessed via URLs is the _____.",
    answer: "Internet; World Wide Web (WWW).",
    pokemonId: getPokemonId(),
  },
  {
    id: 10,
    question: "What are the three main types of search engines?",
    answer: "Crawler-based, human-powered directories, and meta-search engines.",
    pokemonId: getPokemonId(),
  },
  {
    id: 11,
    question: "List the three steps a crawler-based search engine takes before displaying results.",
    answer: "Crawling, Indexing, and Retrieval (Ranking).",
    pokemonId: getPokemonId(),
  },
  {
    id: 12,
    question: "What makes a meta-search engine unique compared to other search engine types?",
    answer: "It sends a user's query to multiple other search engines and aggregates their results.",
    pokemonId: getPokemonId(),
  },
  {
    id: 13,
    question: "How do human-powered directories differ from crawler-based search engines?",
    answer: "They are created and curated by human editors rather than automated software.",
    pokemonId: getPokemonId(),
  },
  {
    id: 14,
    question: "Name two factors a ranking algorithm might consider to determine search result order.",
    answer: "Keyword density and the number of high-quality backlinks.",
    pokemonId: getPokemonId(),
  },
  {
    id: 15,
    question: "A _____ is a software application used to access the web, while a _____ is a tool used to find specific information on the web.",
    answer: "Web browser; search engine.",
    pokemonId: getPokemonId(),
  },
  {
    id: 16,
    question: "List four alternative search engines to Google mentioned in the text.",
    answer: "DuckDuckGo, Ecosia, Swisscows, and StartPage.",
    pokemonId: getPokemonId(),
  },
  {
    id: 17,
    question: "How are programming languages broadly classified into two main levels?",
    answer: "High-level languages (user-friendly) and low-level languages (machine-oriented).",
    pokemonId: getPokemonId(),
  },
  {
    id: 18,
    question: "What are the three key features of Object-Oriented Programming (OOP)?",
    answer: "Encapsulation, inheritance, and polymorphism.",
    pokemonId: getPokemonId(),
  },
  {
    id: 19,
    question: "Which programming tool translates high-level code into machine code all at once before execution?",
    answer: "A compiler.",
    pokemonId: getPokemonId(),
  },
  {
    id: 20,
    question: "Name the three core tools used in web design and development.",
    answer: "HTML, CSS, and JavaScript.",
    pokemonId: getPokemonId(),
  },
  {
    id: 21,
    question: "Which area of web development focuses on the server-side logic and database interactions?",
    answer: "Backend development.",
    pokemonId: getPokemonId(),
  },
  {
    id: 22,
    question: "What is one major advantage of using a website builder like Wix or Squarespace?",
    answer: "They allow users to create websites without needing to write code.",
    pokemonId: getPokemonId(),
  },
  {
    id: 23,
    question: "What is the primary purpose of Search Engine Optimization (SEO)?",
    answer: "To improve a website's visibility and ranking in search engine results.",
    pokemonId: getPokemonId(),
  },
  {
    id: 24,
    question: "What is the difference between on-page and off-page SEO?",
    answer: "On-page involves optimizing website content, while off-page involves external factors like backlinks.",
    pokemonId: getPokemonId(),
  },
  {
    id: 25,
    question: "In web design, what are 'organic results'?",
    answer: "Search results that appear because of their relevance to search terms rather than being paid advertisements.",
    pokemonId: getPokemonId(),
  },
  {
    id: 26,
    question: "Define 'malware'.",
    answer: "Software specifically designed to disrupt, damage, or gain unauthorized access to a computer system.",
    pokemonId: getPokemonId(),
  },
  {
    id: 27,
    question: "Name the four routines typical of a computer virus.",
    answer: "Misdirection, reproduction, trigger, and payload.",
    pokemonId: getPokemonId(),
  },
  {
    id: 28,
    question: "List three types of cybercrime mentioned in Unit 5.",
    answer: "Phishing, ransomware, and identity theft.",
    pokemonId: getPokemonId(),
  },
  {
    id: 29,
    question: "What is the main functional difference between a virus and a worm?",
    answer: "A virus requires a host file to spread, whereas a worm can spread independently across a network.",
    pokemonId: getPokemonId(),
  },
  {
    id: 30,
    question: "What is the difference between a virus and a Trojan horse?",
    answer: "A virus replicates itself, whereas a Trojan does not replicate and relies on deceiving the user.",
    pokemonId: getPokemonId(),
  },
  {
    id: 31,
    question: "How is a DDoS attack different from a standard DoS attack?",
    answer: "DDoS uses a distributed network of 'zombie' computers (a botnet) to overwhelm a target.",
    pokemonId: getPokemonId(),
  },
  {
    id: 32,
    question: "What are firewall filters typically based on?",
    answer: "IP addresses, domain names, protocols, and port numbers.",
    pokemonId: getPokemonId(),
  },
  {
    id: 33,
    question: "_____ scanning looks for known malware patterns, while _____ scanning looks for suspicious behavior.",
    answer: "Signature-based; heuristic.",
    pokemonId: getPokemonId(),
  },
  {
    id: 34,
    question: "In antivirus software, what is a 'signature'?",
    answer: "A unique string of bits or binary pattern that identifies a specific piece of malware.",
    pokemonId: getPokemonId(),
  },
  {
    id: 35,
    question: "What is the difference between symmetric and asymmetric encryption?",
    answer: "Symmetric uses one secret key for both actions, while asymmetric uses a public key and a private key.",
    pokemonId: getPokemonId(),
  },
  {
    id: 36,
    question: "Name the two primary methods used to break a cipher.",
    answer: "Brute-force attacks and cryptanalysis.",
    pokemonId: getPokemonId(),
  },
  {
    id: 37,
    question: "What is a CAPTCHA and where is it commonly implemented?",
    answer: "A challenge-response test used on login or sign-up pages to distinguish humans from bots.",
    pokemonId: getPokemonId(),
  },
  {
    id: 38,
    question: "Briefly describe the procedure of the Turing Test.",
    answer: "A human judge has a text-based conversation with a machine and a human to see if they can tell which is which.",
    pokemonId: getPokemonId(),
  },
  {
    id: 39,
    question: "In Machine Learning, _____ involves grouping data into predefined categories, while _____ groups data based on inherent similarities.",
    answer: "Classification; clustering.",
    pokemonId: getPokemonId(),
  },
  {
    id: 40,
    question: "What is 'backpropagation' in the context of neural networks?",
    answer: "An algorithm that adjusts weights by working backward from output errors to input nodes.",
    pokemonId: getPokemonId(),
  },
  {
    id: 41,
    question: "What is an Artificial Neural Network (ANN)?",
    answer: "A computing system inspired by the biological neural networks of animal brains.",
    pokemonId: getPokemonId(),
  },
  {
    id: 42,
    question: "Describe the basic structure of an Artificial Neural Network.",
    answer: "It consists of an input layer, one or more hidden layers, and an output layer.",
    pokemonId: getPokemonId(),
  },
  {
    id: 43,
    question: "Why are neural networks sometimes called 'black boxes'?",
    answer: "Because their internal logic and decision-making processes are often too complex for humans to interpret easily.",
    pokemonId: getPokemonId(),
  },
  {
    id: 44,
    question: "What is the 'Internet of Things' (IoT)?",
    answer: "A network of physical objects embedded with sensors and software to exchange data over the internet.",
    pokemonId: getPokemonId(),
  },
  {
    id: 45,
    question: "What is HLAI and what is one potential risk associated with it?",
    answer: "Human-Level Artificial Intelligence; risks include unpredictability and the potential to surpass human control.",
    pokemonId: getPokemonId(),
  },
  {
    id: 46,
    question: "Term: Bandwidth. Definition?",
    answer: "The maximum amount of data transmitted over an internet connection in a given amount of time.",
    pokemonId: getPokemonId(),
  },
  {
    id: 47,
    question: "Term: Backbone. Definition?",
    answer: "The high-speed primary network connection that forms the core of the internet.",
    pokemonId: getPokemonId(),
  },
  {
    id: 48,
    question: "Term: Transceiver. Definition?",
    answer: "A device that can both transmit and receive communications.",
    pokemonId: getPokemonId(),
  },
  {
    id: 49,
    question: "Term: Keylogger. Definition?",
    answer: "Spyware used to record every keystroke made on a keyboard to steal passwords.",
    pokemonId: getPokemonId(),
  },
  {
    id: 50,
    question: "Term: Phishing. Definition?",
    answer: "Sending fake emails to trick users into revealing sensitive data like credit card numbers.",
    pokemonId: getPokemonId(),
  },
  {
    id: 51,
    question: "Term: Pharming. Definition?",
    answer: "A cyberattack that redirects a website's traffic to a fake site even if the user typed the correct URL.",
    pokemonId: getPokemonId(),
  },
  {
    id: 52,
    question: "Term: Ransomware. Definition?",
    answer: "Malware that encrypts a victim's files and demands payment for the decryption key.",
    pokemonId: getPokemonId(),
  },
  {
    id: 53,
    question: "Term: Adware. Definition?",
    answer: "Software that automatically displays or downloads advertising material when a user is online.",
    pokemonId: getPokemonId(),
  },
  {
    id: 54,
    question: "Term: Encryption. Definition?",
    answer: "The process of converting information into a secret code to prevent unauthorized access.",
    pokemonId: getPokemonId(),
  },
  {
    id: 55,
    question: "Term: Ciphertext. Definition?",
    answer: "The encrypted form of a message that is unreadable without a key.",
    pokemonId: getPokemonId(),
  },
  {
    id: 56,
    question: "Term: Brute Force Attack. Definition?",
    answer: "A method of breaking a password by systematically trying every possible combination of characters.",
    pokemonId: getPokemonId(),
  },
  {
    id: 57,
    question: "Term: Multi-Factor Authentication (MFA). Definition?",
    answer: "A security system requiring more than one form of verification to access an account.",
    pokemonId: getPokemonId(),
  },
  {
    id: 58,
    question: "Term: Augmented Reality (AR). Definition?",
    answer: "An enhanced version of the physical world achieved through the use of digital visual elements.",
    pokemonId: getPokemonId(),
  },
  {
    id: 59,
    question: "Term: Virtual Reality (VR). Definition?",
    answer: "A simulated experience that can be similar to or completely different from the real world.",
    pokemonId: getPokemonId(),
  },
  {
    id: 60,
    question: "Term: Biometric Authentication. Definition?",
    answer: "Using unique physical characteristics, like fingerprints or iris patterns, to verify identity.",
    pokemonId: getPokemonId(),
  },
  {
    id: 61,
    question: "Term: Full-stack Developer. Definition?",
    answer: "An IT professional proficient in both frontend and backend development.",
    pokemonId: getPokemonId(),
  },
  {
    id: 62,
    question: "Term: Pen Tester. Definition?",
    answer: "A security specialist who attempts to breach a network to identify and fix vulnerabilities.",
    pokemonId: getPokemonId(),
  },
  {
    id: 63,
    question: "Term: Systems Administrator. Definition?",
    answer: "An individual responsible for the configuration and reliable operation of computer systems.",
    pokemonId: getPokemonId(),
  },
  {
    id: 64,
    question: "What is the role of CSS in web design?",
    answer: "It is responsible for the visual style and layout of a webpage.",
    pokemonId: getPokemonId(),
  },
  {
    id: 65,
    question: "Which programming language is known for 'changing the face of the internet' and adding interactivity to pages?",
    answer: "JavaScript.",
    pokemonId: getPokemonId(),
  },
  {
    id: 66,
    question: "What is 'HTML' short for?",
    answer: "HyperText Markup Language.",
    pokemonId: getPokemonId(),
  },
  {
    id: 67,
    question: "In the context of malware, what is 'defacement'?",
    answer: "Changing the visual appearance of a website by hacking it.",
    pokemonId: getPokemonId(),
  },
  {
    id: 68,
    question: "What is 'salami shaving' in cybercrime?",
    answer: "Stealing very small amounts of money from many accounts over time.",
    pokemonId: getPokemonId(),
  },
  {
    id: 69,
    question: "Define 'Machine Learning'.",
    answer: "A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.",
    pokemonId: getPokemonId(),
  },
  {
    id: 70,
    question: "What are the two major problems associated with the IoT technology mentioned in Unit 7?",
    answer: "Security vulnerabilities and privacy concerns.",
    pokemonId: getPokemonId(),
  },
  {
    id: 71,
    question: "What is a 'botnet'?",
    answer: "A network of private computers infected with malicious software and controlled as a group without the owners' knowledge.",
    pokemonId: getPokemonId(),
  },
  {
    id: 72,
    question: "Which tool acts as a bridge between IoT devices and the cloud?",
    answer: "A gateway.",
    pokemonId: getPokemonId(),
  },
  {
    id: 73,
    question: "What is the function of the 'reproduction routine' in a virus?",
    answer: "It allows the virus to copy itself and attach to other programs or files.",
    pokemonId: getPokemonId(),
  },
  {
    id: 74,
    question: "What does a 'Software Engineer' primarily do?",
    answer: "Designs, develops, and maintains computer software systems.",
    pokemonId: getPokemonId(),
  },
  {
    id: 75,
    question: "What does an 'IT Director' ensure within a company?",
    answer: "That department tasks and technology align with the company's goals and development.",
    pokemonId: getPokemonId(),
  },
  {
    id: 76,
    question: "What is a 'Smart Home'?",
    answer: "A residence that uses internet-connected devices to enable remote monitoring and management of appliances.",
    pokemonId: getPokemonId(),
  },
  {
    id: 77,
    question: "Which protocol is the standard for transferring files between a client and a server?",
    answer: "File Transfer Protocol (FTP).",
    pokemonId: getPokemonId(),
  },
  {
    id: 78,
    question: "What is the main task of a 'Database Administrator'?",
    answer: "To use specialized software to store, organize, and secure data.",
    pokemonId: getPokemonId(),
  },
  {
    id: 79,
    question: "In Unit 2, which search engine is highlighted for its eco-friendly mission to plant trees?",
    answer: "Ecosia.",
    pokemonId: getPokemonId(),
  },
  {
    id: 80,
    question: "What is a 'Uniform Resource Locator' (URL)?",
    answer: "The address of a unique resource on the World Wide Web.",
    pokemonId: getPokemonId(),
  },
  {
    id: 81,
    question: "What does an 'Assembler' do?",
    answer: "It translates low-level assembly language code into machine code.",
    pokemonId: getPokemonId(),
  },
  {
    id: 82,
    question: "What is 'Encapsulation' in OOP?",
    answer: "The bundling of data and the methods that operate on that data into a single unit (class).",
    pokemonId: getPokemonId(),
  },
  {
    id: 83,
    question: "What is 'Polymorphism' in OOP?",
    answer: "The ability of different objects to respond to the same message or method call in different ways.",
    pokemonId: getPokemonId(),
  },
  {
    id: 84,
    question: "Term: IP Address. Definition?",
    answer: "A unique numerical label assigned to each device connected to a computer network.",
    pokemonId: getPokemonId(),
  },
  {
    id: 85,
    question: "What is the primary benefit of fiber-optic technology?",
    answer: "It offers extremely high-speed data transmission over long distances using light pulses.",
    pokemonId: getPokemonId(),
  },
  {
    id: 86,
    question: "What is a 'Miner' (malware)?",
    answer: "A virus that uses a victim's computer power to earn cryptocurrency for the attacker.",
    pokemonId: getPokemonId(),
  },
  {
    id: 87,
    question: "In the TCP/IP model, which layer is responsible for routing data packets across the network?",
    answer: "The Internet layer.",
    pokemonId: getPokemonId(),
  },
  {
    id: 88,
    question: "Which search engine is described as a 'meta-search engine' that respects privacy?",
    answer: "StartPage.",
    pokemonId: getPokemonId(),
  },
  {
    id: 89,
    question: "What is 'SEO' short for?",
    answer: "Search Engine Optimization.",
    pokemonId: getPokemonId(),
  },
  {
    id: 90,
    question: "What is a 'Template' in web design?",
    answer: "A pre-designed pattern used as a guide to create a webpage.",
    pokemonId: 656, // Froakie
  }
];
