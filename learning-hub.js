(() => {
  "use strict";

  // ==========================================
  // INTRO-VERTED LEARNING HUB
  // Main setup and learning content
  // ==========================================

  const HUB_ID = "ivLearningHub";

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const makeLesson = (
    title,
    explanation,
    example,
    activity,
    answer,
    question,
    choices,
    correct
  ) => ({
    title,
    explanation,
    example,
    activity,
    answer,
    question,
    choices,
    correct
  });

  const makeLanguage = (name, icon, description, lessons) => ({
    name,
    icon,
    description,
    lessons
  });

  const categories = [];

  // ==========================================
  // CODING ACADEMY
  // ==========================================

  const codingLanguages = [

    makeLanguage("C++", "💻",
      "Learn the fundamentals of C++ programming.",
      [
        makeLesson(
          "Getting Started with C++",
          "C++ is a programming language used to create applications, games, and system software. A C++ program commonly starts with the main() function.",
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World!";\n    return 0;\n}',
          "Create a C++ program that displays your name.",
          'cout << "Your Name";',
          "Which function is the usual starting point of a C++ program?",
          ["main()", "start()", "print()"],
          0
        ),

        makeLesson(
          "Variables and Data Types",
          "Variables store information. Common C++ data types include int for whole numbers, double for decimal numbers, char for characters, and string for text.",
          'int age = 18;\ndouble grade = 95.5;\nchar section = \'A\';\nstring name = "Alex";',
          "Create variables for your name, age, and grade.",
          'string name = "Alex";\nint age = 18;\ndouble grade = 95.5;',
          "Which data type stores whole numbers?",
          ["string", "int", "char"],
          1
        ),

        makeLesson(
          "Input and Output",
          "Use cout to display information and cin to receive user input.",
          '#include <iostream>\nusing namespace std;\n\nint main() {\n    string name;\n    cout << "Enter your name: ";\n    cin >> name;\n    cout << "Hello, " << name;\n    return 0;\n}',
          "Create a program that asks the user for their age.",
          "Use cin to receive the age and cout to display it.",
          "Which command receives input in C++?",
          ["cout", "cin", "display"],
          1
        ),

        makeLesson(
          "Conditional Statements",
          "Conditional statements allow a program to make decisions. The if, else if, and else statements are commonly used.",
          'int age = 18;\n\nif (age >= 18) {\n    cout << "Adult";\n} else {\n    cout << "Minor";\n}',
          "Create a program that checks whether a number is positive or negative.",
          "Use an if statement to check whether the number is greater than zero.",
          "Which keyword handles an alternative condition?",
          ["else", "return", "include"],
          0
        ),

        makeLesson(
          "Loops",
          "Loops repeat instructions. C++ commonly uses for, while, and do-while loops.",
          'for (int i = 1; i <= 5; i++) {\n    cout << i << endl;\n}',
          "Display numbers from 1 to 10 using a loop.",
          "Use a for loop with a counter starting at 1 and ending at 10.",
          "Which loop is useful when the number of repetitions is known?",
          ["for", "if", "switch"],
          0
        ),

        makeLesson(
          "Functions",
          "Functions are reusable blocks of code that perform specific tasks. They help organize programs.",
          'void greet() {\n    cout << "Welcome!";\n}\n\nint main() {\n    greet();\n    return 0;\n}',
          "Create a function named welcome that displays a welcome message.",
          'void welcome() {\n    cout << "Welcome!";\n}',
          "What is the purpose of a function?",
          ["Store images", "Reuse a block of code", "Delete variables"],
          1
        ),

        makeLesson(
          "Arrays",
          "An array stores multiple values of the same data type under one variable name.",
          'int numbers[3] = {10, 20, 30};\ncout << numbers[0];',
          "Create an array containing five numbers.",
          "Declare an integer array and place five values inside it.",
          "What is the index of the first array element?",
          ["1", "0", "-1"],
          1
        ),

        makeLesson(
          "Object-Oriented Programming",
          "Object-oriented programming organizes code using classes and objects. A class acts as a blueprint for creating objects.",
          'class Student {\npublic:\n    string name;\n    int age;\n};',
          "Create a Student class with a name and age.",
          "Use a class named Student with public name and age members.",
          "What is a class?",
          ["A blueprint for objects", "A loop", "A data type for decimals"],
          0
        )
      ]
    ),

    makeLanguage("Python", "🐍",
      "Learn Python, a beginner-friendly programming language.",
      [
        makeLesson(
          "Getting Started with Python",
          "Python is a high-level programming language known for readable syntax. It is used in automation, web development, data analysis, and artificial intelligence.",
          'print("Hello, World!")',
          "Write a Python program that displays your name.",
          'print("Your Name")',
          "Which command displays text in Python?",
          ["echo()", "print()", "show()"],
          1
        ),

        makeLesson(
          "Variables and Data Types",
          "Variables store values. Python commonly uses int, float, str, and bool data types.",
          'name = "Alex"\nage = 18\ngrade = 95.5\nis_student = True',
          "Create variables for your name, age, and student status.",
          'name = "Alex"\nage = 18\nis_student = True',
          "Which data type represents True or False?",
          ["str", "bool", "float"],
          1
        ),

        makeLesson(
          "User Input",
          "The input() function allows a Python program to receive information from a user.",
          'name = input("Enter your name: ")\nprint("Hello", name)',
          "Ask the user to enter their favorite subject.",
          'subject = input("Favorite subject: ")\nprint(subject)',
          "Which function receives user input?",
          ["print()", "input()", "type()"],
          1
        ),

        makeLesson(
          "Conditional Statements",
          "Python uses if, elif, and else to make decisions based on conditions.",
          'age = 18\n\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
          "Check whether a number is even or odd.",
          "Use the modulo operator % to check the remainder when dividing by 2.",
          "Which keyword checks another condition?",
          ["elif", "repeat", "define"],
          0
        ),

        makeLesson(
          "Loops",
          "Loops repeat a block of instructions. Python provides for loops and while loops.",
          'for number in range(1, 6):\n    print(number)',
          "Display numbers from 1 to 10.",
          'for number in range(1, 11):\n    print(number)',
          "Which loop iterates through a sequence?",
          ["for", "if", "class"],
          0
        ),

        makeLesson(
          "Functions",
          "Functions are created using the def keyword. They allow code to be reused.",
          'def greet():\n    print("Hello!")\n\ngreet()',
          "Create a function that displays your name.",
          'def show_name():\n    print("Alex")',
          "Which keyword defines a Python function?",
          ["function", "def", "create"],
          1
        ),

        makeLesson(
          "Lists",
          "Lists store multiple items in one variable. Lists can be changed after creation.",
          'fruits = ["apple", "banana", "mango"]\nprint(fruits[0])',
          "Create a list containing three programming languages.",
          'languages = ["Python", "Java", "C++"]',
          "Which symbol is commonly used to create a list?",
          ["{}", "[]", "()"],
          1
        ),

        makeLesson(
          "Dictionaries",
          "A dictionary stores information in key-value pairs.",
          'student = {\n    "name": "Alex",\n    "age": 18\n}\nprint(student["name"])',
          "Create a dictionary containing a student's name and course.",
          'student = {"name": "Alex", "course": "BSIT"}',
          "How is dictionary information stored?",
          ["Key-value pairs", "Only numbers", "Rows and columns only"],
          0
        )
      ]
    ),

    makeLanguage("Java", "☕",
      "Study Java programming and object-oriented concepts.",
      [
        makeLesson(
          "Getting Started with Java",
          "Java is an object-oriented programming language used for desktop, web, and mobile applications.",
          'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World!");\n    }\n}',
          "Create a Java program that displays your name.",
          'System.out.println("Your Name");',
          "Which method is the usual entry point of a Java application?",
          ["start()", "main()", "run()"],
          1
        ),

        makeLesson(
          "Variables and Data Types",
          "Java uses declared data types such as int, double, char, boolean, and String.",
          'int age = 18;\ndouble grade = 95.5;\nchar section = \'A\';\nString name = "Alex";',
          "Create variables for name, age, and grade.",
          'String name = "Alex";\nint age = 18;\ndouble grade = 95.5;',
          "Which type stores text in Java?",
          ["int", "String", "boolean"],
          1
        ),

        makeLesson(
          "Input and Output",
          "Java can use Scanner to receive input and System.out.println() to display information.",
          'import java.util.Scanner;\n\nScanner input = new Scanner(System.in);\nString name = input.nextLine();\nSystem.out.println(name);',
          "Create a program that asks for a student's name.",
          "Use Scanner and nextLine() to receive the name.",
          "Which class is commonly used for keyboard input?",
          ["Scanner", "Printer", "ReaderOnly"],
          0
        ),

        makeLesson(
          "Conditional Statements",
          "Java uses if, else if, and else to execute code based on conditions.",
          'int score = 90;\n\nif (score >= 75) {\n    System.out.println("Passed");\n} else {\n    System.out.println("Failed");\n}',
          "Check whether a student passed or failed.",
          "Use an if statement to check whether the grade is at least 75.",
          "Which keyword handles the alternative result?",
          ["else", "break", "new"],
          0
        ),

        makeLesson(
          "Loops",
          "Java provides for, while, and do-while loops to repeat instructions.",
          'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
          "Display numbers from 1 to 10.",
          "Use a for loop with a counter from 1 through 10.",
          "Which loop checks its condition before each repetition?",
          ["while", "class", "import"],
          0
        ),

        makeLesson(
          "Methods",
          "Methods are reusable blocks of code inside a class. They can receive parameters and return values.",
          'public static void greet() {\n    System.out.println("Hello!");\n}',
          "Create a method named welcome that displays a message.",
          'public static void welcome() {\n    System.out.println("Welcome!");\n}',
          "What is a method used for?",
          ["Organizing reusable code", "Changing the computer screen", "Creating folders only"],
          0
        )
      ]
    )

  ];

  // languages and learning categories

  // ==========================================
  // MORE PROGRAMMING LANGUAGES
  // ==========================================

  codingLanguages.push(

    makeLanguage("HTML & CSS", "🎨",
      "Learn how to build and design websites.",
      [
        makeLesson(
          "Introduction to HTML",
          "HTML stands for HyperText Markup Language. It provides the structure and content of a webpage.",
          '<h1>Hello World!</h1>\n<p>Welcome to my website.</p>',
          "Create a webpage with a heading and paragraph.",
          '<h1>My Website</h1>\n<p>This is my first webpage.</p>',
          "What does HTML provide?",
          ["Website structure", "Database storage", "Computer hardware"],
          0
        ),

        makeLesson(
          "HTML Elements",
          "HTML elements use tags to organize content. Common examples include headings, paragraphs, images, and links.",
          '<h1>My Title</h1>\n<p>My paragraph.</p>\n<a href="#">Visit</a>',
          "Create a heading, paragraph, and link.",
          '<h1>About Me</h1>\n<p>I am a student.</p>\n<a href="#">Learn More</a>',
          "Which tag creates a paragraph?",
          ["<h1>", "<p>", "<img>"],
          1
        ),

        makeLesson(
          "HTML Forms",
          "Forms collect information from users through text fields, buttons, checkboxes, and other input elements.",
          '<form>\n  <label>Name:</label>\n  <input type="text">\n  <button type="submit">Send</button>\n</form>',
          "Create a form that asks for a user's name.",
          '<form>\n  <input type="text" placeholder="Your name">\n  <button>Submit</button>\n</form>',
          "Which element collects user input?",
          ["<input>", "<footer>", "<header>"],
          0
        ),

        makeLesson(
          "Introduction to CSS",
          "CSS stands for Cascading Style Sheets. It controls the appearance and layout of HTML elements.",
          'h1 {\n  color: purple;\n  text-align: center;\n}',
          "Change a heading's text color to blue.",
          'h1 {\n  color: blue;\n}',
          "What does CSS control?",
          ["Website appearance", "Database records", "Computer memory"],
          0
        ),

        makeLesson(
          "CSS Selectors",
          "Selectors identify which HTML elements should receive a particular style. Common selectors include element, class, and ID selectors.",
          'p {\n  color: gray;\n}\n\n.card {\n  padding: 20px;\n}\n\n#header {\n  background: lavender;\n}',
          "Create a class selector named .box.",
          '.box {\n  padding: 15px;\n  border-radius: 10px;\n}',
          "Which symbol identifies a CSS class?",
          ["#", ".", "*"],
          1
        ),

        makeLesson(
          "CSS Layout",
          "CSS Flexbox and Grid help arrange elements on a webpage. They are useful for creating responsive layouts.",
          '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}',
          "Center the items inside a container using Flexbox.",
          "Use display: flex, justify-content: center, and align-items: center.",
          "Which CSS property activates Flexbox?",
          ["display: flex", "position: fixed", "font-size"],
          0
        ),

        makeLesson(
          "Responsive Design",
          "Responsive design makes websites adapt to different screen sizes, including phones, tablets, and computers.",
          '@media (max-width: 600px) {\n  .container {\n    padding: 10px;\n  }\n}',
          "Create a media query for screens smaller than 600 pixels.",
          "Use @media (max-width: 600px) and place mobile styles inside it.",
          "What is responsive design?",
          ["Adapting to screen sizes", "Making text disappear", "Using only desktop layouts"],
          0
        )
      ]
    ),

    makeLanguage("JavaScript", "⚡",
      "Learn how to make websites interactive using JavaScript.",
      [
        makeLesson(
          "Introduction to JavaScript",
          "JavaScript is a programming language used to add interaction and behavior to websites.",
          'console.log("Hello World!");\nalert("Welcome!");',
          "Display a welcome message in the browser console.",
          'console.log("Welcome to my website!");',
          "What is JavaScript commonly used for?",
          ["Website interactivity", "Painting hardware", "Replacing HTML files"],
          0
        ),

        makeLesson(
          "Variables",
          "JavaScript variables can be declared using let, const, and var. Modern code commonly uses let and const.",
          'let name = "Alex";\nconst age = 18;\nconsole.log(name);',
          "Create a variable named course with the value BSIT.",
          'let course = "BSIT";',
          "Which keyword declares a variable that cannot be reassigned?",
          ["let", "const", "var"],
          1
        ),

        makeLesson(
          "Functions",
          "Functions contain reusable instructions. They can be called whenever their task is needed.",
          'function greet() {\n  console.log("Hello!");\n}\n\ngreet();',
          "Create a function named welcome.",
          'function welcome() {\n  console.log("Welcome!");\n}',
          "Which keyword declares a standard JavaScript function?",
          ["function", "method", "repeat"],
          0
        ),

        makeLesson(
          "DOM Manipulation",
          "The Document Object Model allows JavaScript to access and change HTML elements.",
          'document.getElementById("title").textContent = "Hello!";',
          "Change the text of an element with the ID message.",
          'document.getElementById("message").textContent = "Welcome!";',
          "Which method selects an element by its ID?",
          ["getElementById()", "getClass()", "selectText()"],
          0
        ),

        makeLesson(
          "Events",
          "Events are actions such as clicks, typing, and form submissions. JavaScript can respond to these actions.",
          'document.querySelector("button")\n  .addEventListener("click", () => {\n    alert("Button clicked!");\n  });',
          "Make a button display a message when clicked.",
          "Use addEventListener with the click event.",
          "Which event detects a mouse click?",
          ["click", "hovered-only", "printed"],
          0
        ),

        makeLesson(
          "Arrays",
          "Arrays store multiple values in a single variable.",
          'const subjects = ["Math", "Programming", "English"];\nconsole.log(subjects[0]);',
          "Create an array containing three subjects.",
          'const subjects = ["Math", "Programming", "English"];',
          "What is the index of the first array item?",
          ["1", "0", "-1"],
          1
        )
      ]
    ),

    makeLanguage("SQL", "🗄️",
      "Learn how to manage and retrieve information from databases.",
      [
        makeLesson(
          "Introduction to SQL",
          "SQL stands for Structured Query Language. It is used to communicate with relational databases.",
          'SELECT * FROM students;',
          "Write a query that displays all records from a table named employees.",
          'SELECT * FROM employees;',
          "What is SQL used for?",
          ["Managing relational databases", "Designing images", "Editing videos"],
          0
        ),

        makeLesson(
          "SELECT and WHERE",
          "SELECT retrieves information, while WHERE filters records based on a condition.",
          'SELECT * FROM students\nWHERE age >= 18;',
          "Retrieve students whose age is 18 or older.",
          'SELECT * FROM students WHERE age >= 18;',
          "Which keyword filters records?",
          ["ORDER BY", "WHERE", "CREATE"],
          1
        ),

        makeLesson(
          "INSERT INTO",
          "INSERT INTO adds new records to a database table.",
          'INSERT INTO students (name, age)\nVALUES ("Alex", 18);',
          "Add a student named Maria with age 19.",
          'INSERT INTO students (name, age)\nVALUES ("Maria", 19);',
          "Which command adds a new record?",
          ["INSERT INTO", "DELETE", "SELECT"],
          0
        ),

        makeLesson(
          "UPDATE and DELETE",
          "UPDATE changes existing records. DELETE removes records that match a condition. Always check the WHERE condition carefully.",
          'UPDATE students\nSET age = 19\nWHERE name = "Alex";',
          "Change Alex's age to 20.",
          'UPDATE students SET age = 20 WHERE name = "Alex";',
          "Which command modifies existing records?",
          ["UPDATE", "CREATE", "SELECT"],
          0
        ),

        makeLesson(
          "CREATE TABLE",
          "CREATE TABLE defines a new database table and its columns.",
          'CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name VARCHAR(100),\n  age INT\n);',
          "Create a table named subjects with an ID and subject name.",
          'CREATE TABLE subjects (\n  id INT PRIMARY KEY,\n  subject_name VARCHAR(100)\n);',
          "Which SQL command creates a table?",
          ["MAKE TABLE", "CREATE TABLE", "NEW DATABASE"],
          1
        ),

        makeLesson(
          "Database Relationships",
          "Relational databases connect tables using keys. A primary key uniquely identifies a record, while a foreign key references another table.",
          'CREATE TABLE enrollments (\n  id INT PRIMARY KEY,\n  student_id INT,\n  FOREIGN KEY (student_id) REFERENCES students(id)\n);',
          "Explain why a foreign key is useful.",
          "It connects related records between tables and helps maintain referential integrity.",
          "What does a primary key identify?",
          ["A unique record", "A website color", "A programming loop"],
          0
        )
      ]
    ),

    makeLanguage("C#", "🔷",
      "Explore C# programming for applications and software development.",
      [
        makeLesson(
          "Getting Started with C#",
          "C# is a programming language commonly used with the .NET platform.",
          'using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hello World!");\n  }\n}',
          "Display your name using Console.WriteLine().",
          'Console.WriteLine("Your Name");',
          "Which class handles common console input and output?",
          ["Console", "Screen", "Display"],
          0
        ),

        makeLesson(
          "Variables",
          "C# supports types such as int, double, string, char, and bool.",
          'string name = "Alex";\nint age = 18;\nbool enrolled = true;',
          "Create a string variable named course.",
          'string course = "BSIT";',
          "Which type stores true or false?",
          ["int", "bool", "string"],
          1
        ),

        makeLesson(
          "Conditions",
          "Use if, else if, and else to control which instructions are executed.",
          'int grade = 90;\n\nif (grade >= 75) {\n  Console.WriteLine("Passed");\n} else {\n  Console.WriteLine("Failed");\n}',
          "Check if a grade is passing.",
          "Use an if statement to check whether the grade is at least 75.",
          "Which keyword provides an alternative branch?",
          ["else", "using", "class"],
          0
        ),

        makeLesson(
          "Loops",
          "C# uses for, while, and foreach loops to repeat instructions.",
          'for (int i = 1; i <= 5; i++) {\n  Console.WriteLine(i);\n}',
          "Display numbers from 1 to 10.",
          "Use a for loop that starts at 1 and ends at 10.",
          "Which loop is useful for going through a collection?",
          ["foreach", "if", "return"],
          0
        ),

        makeLesson(
          "Methods",
          "Methods organize reusable instructions and can accept parameters or return values.",
          'static void Greet() {\n  Console.WriteLine("Hello!");\n}',
          "Create a method named Welcome.",
          'static void Welcome() {\n  Console.WriteLine("Welcome!");\n}',
          "What is a method?",
          ["Reusable block of code", "A database table", "A CSS selector"],
          0
        )
      ]
    ),

    makeLanguage("PHP", "🐘",
      "Learn PHP for server-side web development.",
      [
        makeLesson(
          "Getting Started with PHP",
          "PHP is a server-side scripting language often used to build dynamic websites.",
          '<?php\necho "Hello World!";\n?>',
          "Display your name using PHP.",
          '<?php\necho "Your Name";\n?>',
          "Which symbol begins a PHP variable name?",
          ["$", "#", "@"],
          0
        ),

        makeLesson(
          "Variables",
          "PHP variables begin with a dollar sign. PHP supports strings, numbers, arrays, and other data types.",
          '<?php\n$name = "Alex";\n$age = 18;\necho $name;\n?>',
          "Create a variable named course with the value BSIT.",
          '$course = "BSIT";',
          "How do PHP variables begin?",
          ["$", "#", "&"],
          0
        ),

        makeLesson(
          "Conditions",
          "PHP uses if, elseif, and else to make decisions.",
          '<?php\n$age = 18;\nif ($age >= 18) {\n  echo "Adult";\n} else {\n  echo "Minor";\n}\n?>',
          "Check whether a number is positive.",
          "Use an if statement to check whether the number is greater than zero.",
          "Which keyword handles an alternative condition?",
          ["else", "echo", "include"],
          0
        ),

        makeLesson(
          "Loops",
          "PHP provides for, while, do-while, and foreach loops.",
          '<?php\nfor ($i = 1; $i <= 5; $i++) {\n  echo $i;\n}\n?>',
          "Display numbers from 1 to 10.",
          "Use a for loop with a counter from 1 to 10.",
          "Which loop is commonly used to process array items?",
          ["foreach", "if", "switch"],
          0
        ),

        makeLesson(
          "Functions",
          "Functions group reusable instructions and can accept parameters.",
          '<?php\nfunction greet() {\n  echo "Hello!";\n}\ngreet();\n?>',
          "Create a function named welcome.",
          'function welcome() {\n  echo "Welcome!";\n}',
          "Which keyword declares a PHP function?",
          ["function", "defineClass", "method"],
          0
        )
      ]
    )

  );

  // Laboratory Companion

  // ==========================================
  // LABORATORY COMPANION
  // ==========================================

  categories.push({
    name: "Laboratory Companion",
    icon: "🧪",
    description: "Guides, activities, experiments, and practical exercises.",
    lessons: [

      makeLesson(
        "Introduction to Computer Laboratory",
        "A computer laboratory is a workspace where students perform practical activities using computers, software, and other equipment.",
        "Before starting: read the instructions, prepare the required files, and check the available equipment.",
        "List five things you should prepare before a computer laboratory activity.",
        "Computer, required software, activity instructions, notebook, and storage for files.",
        "What is the main purpose of a computer laboratory?",
        ["Practical learning and experimentation", "Entertainment only", "Storing food"],
        0
      ),

      makeLesson(
        "Computer Hardware Identification",
        "Hardware refers to the physical parts of a computer. Examples include the monitor, keyboard, mouse, motherboard, CPU, and storage devices.",
        "Input: keyboard and mouse. Output: monitor and printer. Processing: CPU. Storage: SSD or HDD.",
        "Identify five computer hardware components and write their functions.",
        "Example: Monitor displays information; keyboard enters text; mouse controls the pointer; CPU processes instructions; SSD stores files.",
        "Which component displays visual information?",
        ["Monitor", "Keyboard", "CPU"],
        0
      ),

      makeLesson(
        "Software Installation Basics",
        "Software installation prepares an application for use. Always follow the official installation instructions and check system requirements.",
        "General process: check requirements → obtain the official installer → follow setup instructions → open the application → test it.",
        "Write a short checklist for installing a school-required application.",
        "Check compatibility, use the official source, follow installation steps, and test the application.",
        "Why should you check system requirements?",
        ["To confirm compatibility", "To change the computer's color", "To delete all files"],
        0
      ),

      makeLesson(
        "Programming Laboratory",
        "Programming laboratories allow students to write, test, debug, and improve code using an editor or development environment.",
        'Example:\nname = "Student"\nprint("Hello", name)',
        "Write a simple program that displays your name and course.",
        'name = "Student"\ncourse = "BSIT"\nprint(name, course)',
        "What is debugging?",
        ["Finding and fixing errors", "Deleting every program", "Changing a monitor"],
        0
      ),

      makeLesson(
        "Algorithm and Problem Solving",
        "An algorithm is a sequence of clear steps used to solve a problem. It should have an understandable beginning, process, and result.",
        "Example: Start → Enter two numbers → Add the numbers → Display the sum → End.",
        "Create an algorithm for calculating the average of three grades.",
        "Start, enter three grades, add them, divide the sum by three, display the average, and end.",
        "What is an algorithm?",
        ["A step-by-step solution", "A computer component", "A website theme"],
        0
      ),

      makeLesson(
        "Debugging and Testing",
        "Testing checks whether a program works correctly. Debugging helps identify and correct errors.",
        "Common errors include syntax errors, runtime errors, and logical errors.",
        "Explain the difference between a syntax error and a logical error.",
        "A syntax error breaks language rules. A logical error allows a program to run but produces an incorrect result.",
        "Which process helps find and correct programming errors?",
        ["Debugging", "Formatting", "Downloading"],
        0
      ),

      makeLesson(
        "Database Laboratory",
        "Database activities teach students how to create tables, insert records, retrieve information, and maintain data.",
        'CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name VARCHAR(100)\n);\n\nSELECT * FROM students;',
        "Write an SQL query that displays all records in a table named students.",
        "SELECT * FROM students;",
        "Which SQL command retrieves records?",
        ["SELECT", "DELETE", "DROP"],
        0
      ),

      makeLesson(
        "Networking Laboratory",
        "Networking activities introduce how devices communicate and share information through wired or wireless connections.",
        "Common concepts include IP addresses, routers, switches, network cables, and network topologies.",
        "Explain the difference between a router and a switch.",
        "A router connects different networks. A switch connects devices within a local network.",
        "Which device commonly connects different networks?",
        ["Router", "Keyboard", "Monitor"],
        0
      ),

      makeLesson(
        "Electronics and Basic Circuits",
        "Basic electronics introduces electrical components and simple circuit concepts. Follow your instructor's safety procedures during laboratory activities.",
        "Common components include resistors, LEDs, capacitors, switches, and power sources.",
        "Identify three electronic components and describe their general purpose.",
        "Resistor limits current, LED emits light, and switch controls whether a circuit is connected.",
        "Which component emits light?",
        ["LED", "Resistor", "Switch"],
        0
      ),

      makeLesson(
        "Laboratory Report Format",
        "A laboratory report documents the activity, procedure, observations, and results.",
        "Common format:\n1. Title\n2. Objectives\n3. Materials\n4. Procedure\n5. Results\n6. Conclusion",
        "Create a basic outline for a laboratory report.",
        "Include the title, objectives, materials, procedure, results, and conclusion.",
        "Which section explains what you discovered?",
        ["Results", "Title", "Materials"],
        0
      ),

      makeLesson(
        "Screenshots and File Submission",
        "Use clear screenshots, meaningful filenames, and the required file format. Review the submission instructions before uploading.",
        "Example filename: Lastname_Activity1.pdf",
        "Suggest a clear filename for a programming laboratory activity.",
        "Example: Santos_CPlusPlus_LabActivity1.pdf",
        "Why are meaningful filenames useful?",
        ["They help organize and identify files", "They make files invisible", "They automatically fix errors"],
        0
      ),

      makeLesson(
        "Laboratory Practical Examination",
        "A practical examination evaluates your ability to apply concepts through actual tasks. Read instructions carefully and test your work.",
        "Suggested preparation: review lessons, practice examples, understand errors, and organize your files.",
        "Write three things you should do before submitting a practical activity.",
        "Check the requirements, test the program, and verify the correct files are submitted.",
        "What should you do before submitting your work?",
        ["Check and test your output", "Ignore the instructions", "Delete your project"],
        0
      )

    ]
  });

  // Capstone Project Center

  // ==========================================
  // CAPSTONE PROJECT CENTER
  // ==========================================

  categories.push({
    name: "Capstone Project Center",
    icon: "🎓",
    description: "Learn how to plan, develop, document, and present your capstone project.",
    lessons: [

      makeLesson(
        "Introduction to Capstone Project",
        "A capstone project is a major academic project that allows students to apply what they have learned to solve a problem or create a useful system.",
        "Example: Student Attendance Monitoring System.",
        "Think of one problem in your school or community that technology could help solve.",
        "Example: Difficulty tracking student attendance could be addressed by an attendance monitoring system.",
        "What is the main purpose of a capstone project?",
        ["Apply knowledge to solve a problem", "Copy an existing project", "Create random files"],
        0
      ),

      makeLesson(
        "Choosing a Project Title",
        "A good project title should clearly describe the system, its purpose, and sometimes its intended users.",
        "Example: Online Enrollment and Student Information Management System.",
        "Create a possible title for a system that manages library borrowing.",
        "Example: Library Borrowing and Book Management System.",
        "What should a project title communicate?",
        ["The project's main purpose", "The developer's favorite color", "Unrelated information"],
        0
      ),

      makeLesson(
        "Identifying the Problem",
        "Problem identification explains the issue your project intends to address. A project should respond to a real and clearly described need.",
        "Problem: Manual attendance recording takes time and makes record retrieval difficult.",
        "Write three problems that a student information system could solve.",
        "Possible answers: slow record retrieval, duplicated records, and difficulty updating student information.",
        "Why is problem identification important?",
        ["It gives direction to the project", "It replaces project testing", "It removes the need for users"],
        0
      ),

      makeLesson(
        "Project Objectives",
        "Objectives describe what the project intends to achieve. General objectives explain the overall goal, while specific objectives list measurable tasks.",
        "General objective: Develop a student attendance monitoring system.\nSpecific objective: Record attendance and generate reports.",
        "Write one general objective and three specific objectives for a library system.",
        "Example: Develop a library system. Specific objectives include managing books, recording borrowers, and generating borrowing reports.",
        "Which objective describes the overall project goal?",
        ["General objective", "Specific task", "Project appendix"],
        0
      ),

      makeLesson(
        "Scope and Limitations",
        "Scope explains what the project includes. Limitations describe restrictions or features that are outside the project's coverage.",
        "Scope: The system records student attendance and generates reports.\nLimitation: It does not include payroll management.",
        "Write one scope and one limitation for an online library system.",
        "Scope: Manage books and borrowing records. Limitation: Does not support online payment.",
        "What does scope describe?",
        ["What the project covers", "Only the project budget", "The developer's biography"],
        0
      ),

      makeLesson(
        "Review of Related Literature",
        "The Review of Related Literature discusses existing studies, systems, and references connected to your project.",
        "Useful sources include academic journals, books, official documentation, and credible research publications.",
        "Find two credible sources related to your proposed system and summarize their relevance.",
        "Each summary should explain the source's topic and how it supports your project.",
        "What is the purpose of related literature?",
        ["Provide background and supporting information", "Replace the actual system", "List unrelated websites"],
        0
      ),

      makeLesson(
        "Project Methodology",
        "Methodology explains how the project will be planned and developed. Common approaches include Waterfall and Agile.",
        "Example Waterfall stages: Requirements → Design → Development → Testing → Deployment → Maintenance.",
        "Arrange the main Waterfall stages in the correct order.",
        "Requirements, design, development, testing, deployment, and maintenance.",
        "Which stage normally comes after development?",
        ["Testing", "Requirements", "Planning the title"],
        0
      ),

      makeLesson(
        "System Requirements",
        "Requirements describe what a system needs to operate and what it should do. Functional requirements describe features, while non-functional requirements describe quality attributes.",
        "Functional: Users can log in.\nNon-functional: The system should respond quickly and protect user information.",
        "Write two functional and two non-functional requirements for a student portal.",
        "Functional: Login and view grades. Non-functional: Security and usability.",
        "Which requirement describes a system feature?",
        ["Functional requirement", "Non-functional requirement", "Project limitation"],
        0
      ),

      makeLesson(
        "System Design",
        "System design describes the structure and behavior of a proposed application before implementation.",
        "Design materials may include wireframes, use-case diagrams, database diagrams, and architecture diagrams.",
        "Sketch the main screens of a simple student portal.",
        "Possible screens: Login, Dashboard, Student Profile, Grades, and Settings.",
        "What is the purpose of system design?",
        ["Plan the system before development", "Submit the finished project", "Avoid gathering requirements"],
        0
      ),

      makeLesson(
        "Database Planning",
        "Database planning identifies the information the system needs to store and how records are related.",
        "Example tables: students, subjects, instructors, and enrollments.",
        "Identify three possible database tables for a library system.",
        "Example: books, members, and borrow_records.",
        "What is a database table used for?",
        ["Organizing related records", "Designing logos", "Playing audio"],
        0
      ),

      makeLesson(
        "System Development",
        "Development is the process of building the system based on approved requirements and design.",
        "A development plan can divide work into frontend, backend, database, and integration tasks.",
        "Create a simple task list for developing a student portal.",
        "Example: Build login page, create dashboard, design database, connect features, and test the system.",
        "Which part is responsible for the visible interface?",
        ["Frontend", "Database backup", "Power supply"],
        0
      ),

      makeLesson(
        "System Testing",
        "Testing checks whether the system behaves as expected. Test cases describe an action, input, and expected result.",
        "Example: Enter valid login details → Expected result: User reaches the dashboard.",
        "Create one test case for a registration form.",
        "Example: Submit valid information and check whether an account is created successfully.",
        "What is the purpose of a test case?",
        ["Check expected system behavior", "Choose a project title", "Design a logo"],
        0
      ),

      makeLesson(
        "Documentation",
        "Project documentation records the system's purpose, requirements, design, implementation, testing, and user instructions.",
        "Common documentation sections include introduction, methodology, system design, results, conclusion, and references.",
        "Create a list of sections for your project documentation.",
        "Use the required format provided by your instructor or institution.",
        "Why is documentation important?",
        ["It explains the project and its development", "It replaces the working system", "It removes the need for testing"],
        0
      ),

      makeLesson(
        "Project Presentation",
        "A project presentation explains the problem, objectives, solution, features, development process, and results to an audience or panel.",
        "Suggested flow: Introduction → Problem → Objectives → Methodology → Demonstration → Conclusion.",
        "Prepare a short introduction for presenting your proposed system.",
        "Introduce the project title, intended users, and the problem it addresses.",
        "What should a project demonstration show?",
        ["How the system works", "Only the title slide", "Unrelated videos"],
        0
      ),

      makeLesson(
        "Capstone Defense Preparation",
        "A defense allows students to explain and justify their project decisions. Answers should be clear, honest, and supported by the actual project.",
        "Prepare to explain your project objectives, features, technology choices, limitations, and testing results.",
        "Write three possible questions a panel might ask about your project.",
        "Examples: What problem does your system solve? Who are its users? How did you test it?",
        "What should you do if you do not know an answer?",
        ["Be honest and explain what you know", "Invent information", "Ignore the question"],
        0
      )

    ]
  });

  // Database & System Development

  // ==========================================
  // DATABASE & SYSTEM DEVELOPMENT
  // ==========================================

  categories.push({
    name: "Database & System Development",
    icon: "🖥️",
    description: "Learn database management, frontend, backend, and application development.",
    lessons: [

      makeLesson(
        "Introduction to System Development",
        "System development is the process of planning, designing, creating, testing, and maintaining software.",
        "Example: Developing an online student information system.",
        "List five stages of system development.",
        "Planning, requirements, design, development, testing, and maintenance.",
        "Which stage involves creating the actual application?",
        ["Development", "Planning", "Documentation"],
        0
      ),

      makeLesson(
        "Frontend Development",
        "Frontend development focuses on the parts of an application that users see and interact with.",
        "Common technologies include HTML, CSS, and JavaScript.",
        "Identify three frontend features for a student portal.",
        "Example: Navigation bar, login form, and dashboard.",
        "Which language structures webpage content?",
        ["HTML", "SQL", "Python"],
        0
      ),

      makeLesson(
        "Backend Development",
        "Backend development handles application logic, server operations, authentication, and communication with databases.",
        "Example: A login form sends information to a server, which checks the credentials.",
        "Describe what happens after a user submits a login form.",
        "The server receives the information, checks it against stored account data, and returns an appropriate result.",
        "What is the backend responsible for?",
        ["Server-side logic", "Only webpage colors", "Monitor brightness"],
        0
      ),

      makeLesson(
        "Database Fundamentals",
        "A database is an organized collection of information that can be stored, accessed, updated, and managed.",
        "Example: A school database may store student names, courses, subjects, and grades.",
        "Give three examples of information stored in a school database.",
        "Student names, course information, and academic records.",
        "What is a database?",
        ["Organized collection of information", "A programming loop", "A computer display"],
        0
      ),

      makeLesson(
        "Primary and Foreign Keys",
        "A primary key uniquely identifies a record in a table. A foreign key connects a record to another table.",
        "Example: students.id can be the primary key, while enrollments.student_id can reference it.",
        "Explain how a student table and enrollment table can be connected.",
        "The enrollment table can contain a student_id foreign key referencing students.id.",
        "Which key uniquely identifies a record?",
        ["Primary key", "Foreign key", "Temporary key"],
        0
      ),

      makeLesson(
        "CRUD Operations",
        "CRUD means Create, Read, Update, and Delete. These are the four basic operations used to manage stored records.",
        "Create: Add a student. Read: View students. Update: Change a student's details. Delete: Remove a record.",
        "Give one example of each CRUD operation for a library system.",
        "Create a book record, read book information, update its details, and delete an obsolete record.",
        "What does the U in CRUD stand for?",
        ["Upload", "Update", "Undo"],
        1
      ),

      makeLesson(
        "Authentication and Authorization",
        "Authentication verifies who a user is. Authorization determines what an authenticated user is allowed to access.",
        "Example: A student can view grades, while an administrator can manage student records.",
        "Explain the difference between authentication and authorization.",
        "Authentication checks identity; authorization checks permissions.",
        "Which process verifies a user's identity?",
        ["Authentication", "Authorization", "Formatting"],
        0
      ),

      makeLesson(
        "API Fundamentals",
        "An API allows different software applications to communicate through defined rules and endpoints.",
        "Example: A frontend requests student information from a backend API endpoint.",
        "Describe one example of how an API can be used in a school portal.",
        "The frontend can request student profile information from the backend through an API.",
        "What does API stand for?",
        ["Application Programming Interface", "Advanced Program Installation", "Automatic Program Input"],
        0
      ),

      makeLesson(
        "Responsive Web Applications",
        "A responsive application adjusts its layout to fit different screen sizes and devices.",
        "CSS media queries can change the layout for phones and tablets.",
        "Name two things you should check when testing a mobile website.",
        "Check text readability and whether buttons and layouts fit the screen.",
        "Why is responsive design important?",
        ["It improves usability across devices", "It removes all content", "It prevents database access"],
        0
      ),

      makeLesson(
        "Software Maintenance",
        "Software maintenance includes fixing bugs, improving features, updating dependencies, and adapting an application to changing requirements.",
        "Example: Fixing a login error after users report that they cannot access their accounts.",
        "Give two examples of software maintenance.",
        "Fixing bugs and updating outdated dependencies.",
        "What is bug fixing?",
        ["Correcting software errors", "Creating a project title", "Changing a computer's wallpaper"],
        0
      ),

      makeLesson(
        "Version Control with Git",
        "Git tracks changes in source code and helps developers collaborate. A repository stores project files and their history.",
        "Common commands:\ngit status\ngit add .\ngit commit -m \"Update\"\ngit push",
        "Explain why version control is useful in group projects.",
        "It tracks changes, supports collaboration, and helps developers review previous versions.",
        "Which command records a snapshot of changes?",
        ["git commit", "git delete", "git close"],
        0
      ),

      makeLesson(
        "Software Deployment",
        "Deployment makes an application available for users. Websites may be deployed using hosting services or web platforms.",
        "General process: prepare files → configure hosting → deploy → test the published website.",
        "List three things to check after deploying a website.",
        "Check whether the page loads, links work, and features behave correctly.",
        "What does deployment mean?",
        ["Making software available for use", "Deleting the source code", "Writing only comments"],
        0
      )

    ]
  });

  // Human Anatomy

  // ==========================================
  // HUMAN ANATOMY
  // ==========================================

  categories.push({
    name: "Human Anatomy",
    icon: "🫀",
    description: "Study the basic structures and functions of the human body.",
    lessons: [

      makeLesson(
        "Introduction to Human Anatomy",
        "Human anatomy is the study of the structures of the human body. Physiology studies how those structures function.",
        "Examples of body systems include the skeletal, muscular, nervous, circulatory, and respiratory systems.",
        "Name five major systems of the human body.",
        "Skeletal, muscular, nervous, circulatory, and respiratory systems.",
        "What does anatomy study?",
        ["Body structures", "Computer networks", "Chemical equations"],
        0
      ),

      makeLesson(
        "Skeletal System",
        "The skeletal system supports the body, protects internal organs, and works with muscles to enable movement.",
        "The skull protects the brain, while the rib cage protects important organs in the chest.",
        "Identify three functions of the skeletal system.",
        "Support, protection, and movement.",
        "Which structure protects the brain?",
        ["Skull", "Femur", "Rib"],
        0
      ),

      makeLesson(
        "Muscular System",
        "The muscular system allows movement, helps maintain posture, and produces body heat.",
        "Major muscle groups include the biceps, triceps, abdominal muscles, and quadriceps.",
        "Give three examples of muscles and identify their general locations.",
        "Biceps: upper arm; abdominal muscles: abdomen; quadriceps: front of thigh.",
        "What system works with the skeletal system to create movement?",
        ["Muscular system", "Digestive system", "Respiratory system"],
        0
      ),

      makeLesson(
        "Circulatory System",
        "The circulatory system moves blood throughout the body. It includes the heart, blood, and blood vessels.",
        "The heart pumps blood, arteries carry blood away from the heart, and veins return blood toward the heart.",
        "Explain the basic role of the heart.",
        "The heart pumps blood throughout the body.",
        "Which organ pumps blood?",
        ["Heart", "Lungs", "Stomach"],
        0
      ),

      makeLesson(
        "Respiratory System",
        "The respiratory system allows the body to exchange oxygen and carbon dioxide.",
        "Main structures include the nose, trachea, bronchi, and lungs.",
        "List three structures involved in breathing.",
        "Nose, trachea, and lungs.",
        "Which organs are mainly responsible for gas exchange?",
        ["Lungs", "Kidneys", "Liver"],
        0
      ),

      makeLesson(
        "Digestive System",
        "The digestive system breaks down food so nutrients can be absorbed and used by the body.",
        "Main organs include the mouth, esophagus, stomach, small intestine, and large intestine.",
        "Arrange these organs in the order food normally travels: stomach, mouth, esophagus, small intestine.",
        "Mouth → Esophagus → Stomach → Small intestine.",
        "Where does most nutrient absorption take place?",
        ["Small intestine", "Mouth", "Esophagus"],
        0
      ),

      makeLesson(
        "Nervous System",
        "The nervous system receives information, processes it, and coordinates body responses.",
        "The brain and spinal cord form the central nervous system. Nerves connect the central nervous system to other body parts.",
        "Name the two main parts of the central nervous system.",
        "Brain and spinal cord.",
        "Which organ acts as the main control center?",
        ["Brain", "Heart", "Lungs"],
        0
      ),

      makeLesson(
        "Urinary System",
        "The urinary system helps remove waste from the blood and maintain fluid balance.",
        "The kidneys filter blood and produce urine. The ureters carry urine to the bladder.",
        "Name the main organs of the urinary system.",
        "Kidneys, ureters, urinary bladder, and urethra.",
        "Which organs filter the blood to produce urine?",
        ["Kidneys", "Lungs", "Stomach"],
        0
      ),

      makeLesson(
        "Endocrine System",
        "The endocrine system consists of glands that release hormones. Hormones help regulate growth, metabolism, and other body processes.",
        "Examples include the thyroid gland, pituitary gland, adrenal glands, and pancreas.",
        "Explain what hormones do in the body.",
        "Hormones act as chemical messengers that regulate body processes.",
        "What does the endocrine system produce?",
        ["Hormones", "Red blood cells only", "Digestive food"],
        0
      ),

      makeLesson(
        "Immune System",
        "The immune system protects the body against harmful organisms and other threats.",
        "White blood cells are important components of the body's immune defenses.",
        "Explain one way the immune system protects the body.",
        "It recognizes and responds to harmful organisms and helps fight infections.",
        "Which cells help defend the body against infection?",
        ["White blood cells", "Muscle cells", "Bone cells"],
        0
      )

    ]
  });

  // IT Tools & Software

  // ==========================================
  // IT TOOLS & SOFTWARE
  // ==========================================

  categories.push({
    name: "IT Tools & Software",
    icon: "🛠️",
    description: "Learn the tools and applications used by IT students and developers.",
    lessons: [

      makeLesson(
        "Introduction to IT Tools",
        "IT tools are applications and platforms used to create, manage, test, and maintain digital projects.",
        "Examples include Visual Studio Code, GitHub, databases, browsers, and office applications.",
        "List five IT tools and explain their uses.",
        "VS Code: coding; GitHub: version control; browser: testing websites; database software: managing data; office apps: documentation.",
        "Which tool is commonly used to store and manage source code repositories?",
        ["GitHub", "Calculator", "Camera"],
        0
      ),

      makeLesson(
        "Visual Studio Code",
        "Visual Studio Code is a source-code editor that supports many programming languages and extensions.",
        "Common features include syntax highlighting, extensions, terminal access, and debugging tools.",
        "Explain why a code editor is useful for programming.",
        "It helps organize, write, read, and debug source code.",
        "What type of application is VS Code?",
        ["Code editor", "Database server", "Operating system"],
        0
      ),

      makeLesson(
        "GitHub Fundamentals",
        "GitHub is a platform for hosting Git repositories and collaborating on software projects.",
        "Common actions include creating repositories, committing changes, pushing updates, and reviewing code.",
        "Describe how GitHub can help a group complete a school project.",
        "Members can share source code, track changes, and collaborate.",
        "What is a repository?",
        ["A project storage location", "A programming loop", "A computer monitor"],
        0
      ),

      makeLesson(
        "Web Browsers and Developer Tools",
        "Browsers display websites. Developer tools help inspect page elements, check errors, and understand how a website behaves.",
        "The browser console can show JavaScript errors and debugging messages.",
        "Explain two things you can inspect using browser developer tools.",
        "HTML elements and console errors are two examples.",
        "Which browser tool displays JavaScript console messages?",
        ["Console", "Bookmarks", "Downloads"],
        0
      ),

      makeLesson(
        "Microsoft Word and Documentation",
        "Word-processing applications help students create reports, research papers, letters, and project documentation.",
        "Useful features include headings, page numbers, tables, references, and spelling checks.",
        "Create an outline for a laboratory report using headings.",
        "Include Title, Objectives, Materials, Procedure, Results, and Conclusion.",
        "Which feature helps organize document sections?",
        ["Headings", "Wallpaper", "Brightness"],
        0
      ),

      makeLesson(
        "Spreadsheet Applications",
        "Spreadsheet applications organize information in rows and columns and can perform calculations using formulas.",
        "Example formula:\n=SUM(A1:A5)",
        "Write a formula that calculates the average of cells B1 through B5.",
        "=AVERAGE(B1:B5)",
        "Which formula adds a range of numbers?",
        ["SUM", "COUNTIF only", "TEXT"],
        0
      ),

      makeLesson(
        "Presentation Software",
        "Presentation applications help communicate information through slides containing text, images, charts, and diagrams.",
        "A good presentation uses readable text, clear headings, and relevant visuals.",
        "Plan five slides for a presentation about your proposed system.",
        "Example: Title, Problem, Objectives, Features, and Conclusion.",
        "What is one important presentation principle?",
        ["Keep content clear and readable", "Fill every slide with paragraphs", "Use unrelated images"],
        0
      ),

      makeLesson(
        "Figma and UI Design",
        "Figma is a collaborative interface design tool used to create wireframes, mockups, and prototypes.",
        "A wireframe shows the basic structure of a page before detailed visual styling.",
        "Design a simple login screen containing a title, email field, password field, and login button.",
        "Arrange the four elements clearly and keep the layout consistent.",
        "What is a wireframe?",
        ["A basic layout plan", "A database query", "A programming error"],
        0
      ),

      makeLesson(
        "Operating Systems",
        "An operating system manages computer hardware and software resources and provides an environment for applications.",
        "Examples include Windows, Linux, macOS, Android, and iOS.",
        "Give two examples of operating systems and identify their common use.",
        "Windows: desktop computers; Android: mobile devices.",
        "What is a major function of an operating system?",
        ["Manage hardware and software resources", "Create only presentations", "Replace all applications"],
        0
      ),

      makeLesson(
        "Cybersecurity Tools and Practices",
        "Cybersecurity practices help protect devices, accounts, networks, and information from digital threats.",
        "Basic practices include using unique passwords, enabling multi-factor authentication, updating software, and avoiding suspicious links.",
        "List four safe practices for protecting an online account.",
        "Use unique passwords, enable MFA, update software, and avoid suspicious links.",
        "What does MFA add to account security?",
        ["An additional verification step", "A new wallpaper", "A larger screen"],
        0
      ),

      makeLesson(
        "Cloud Storage and Collaboration",
        "Cloud storage allows users to store and access files through online services. Collaboration tools allow multiple users to work on shared documents.",
        "Examples include Google Drive, OneDrive, and Dropbox.",
        "Explain two advantages of cloud storage for school projects.",
        "It supports file access across devices and sharing with group members.",
        "What is one benefit of cloud collaboration?",
        ["Sharing and working on files together", "Removing internet access", "Disabling all backups"],
        0
      )

    ]
  });

  // Diagrams & Documentation

  // ==========================================
  // DIAGRAMS & DOCUMENTATION
  // ==========================================

  categories.push({
    name: "Diagrams & Documentation",
    icon: "📊",
    description: "Learn how to create technical diagrams and professional project documents.",
    lessons: [

      makeLesson(
        "Introduction to Flowcharts",
        "A flowchart visually represents the steps of a process using symbols connected by arrows.",
        "Common symbols:\nOval = Start or End\nRectangle = Process\nDiamond = Decision\nParallelogram = Input or Output",
        "Create a flowchart for checking whether a student passed or failed.",
        "Start → Enter grade → Is grade at least 75? → Yes: Passed / No: Failed → End.",
        "Which shape represents a decision?",
        ["Rectangle", "Diamond", "Oval"],
        1
      ),

      makeLesson(
        "Pseudocode",
        "Pseudocode describes program logic using simple, readable statements without requiring the exact syntax of a programming language.",
        "START\nINPUT age\nIF age >= 18\n  DISPLAY Adult\nELSE\n  DISPLAY Minor\nEND IF\nEND",
        "Write pseudocode for adding two numbers.",
        "START, INPUT A and B, SET SUM = A + B, DISPLAY SUM, END.",
        "Does pseudocode require exact programming syntax?",
        ["Yes, always", "No", "Only in C++"],
        1
      ),

      makeLesson(
        "Use Case Diagrams",
        "A use case diagram shows how users or external systems interact with the functions of an application.",
        "Example: In a library system, a Student actor can search for books and borrow books.",
        "Identify two actors and three possible use cases for an online school portal.",
        "Actors: Student and Administrator. Use cases: Log in, View Grades, Manage Student Records.",
        "What does an actor represent?",
        ["A user or external system", "A database column", "A programming variable"],
        0
      ),

      makeLesson(
        "Activity Diagrams",
        "An activity diagram describes the flow of activities within a process, including decisions and alternative paths.",
        "Example: Start → Enter Login Details → Validate → Success or Error → End.",
        "Describe the activity flow of a user registering an account.",
        "Start → Open Registration → Enter Details → Validate → Create Account → End.",
        "What does an activity diagram show?",
        ["Workflow and activities", "Only database prices", "Hardware specifications"],
        0
      ),

      makeLesson(
        "Class Diagrams",
        "A class diagram represents classes, attributes, methods, and relationships in an object-oriented system.",
        "Example:\nClass: Student\nAttributes: studentID, name\nMethods: enroll(), viewGrades()",
        "Create a simple class description for a Book.",
        "Class: Book. Attributes: bookID, title, author. Method: borrow().",
        "What does an attribute represent?",
        ["A class property or data field", "A network cable", "A website link"],
        0
      ),

      makeLesson(
        "Entity Relationship Diagrams",
        "An Entity Relationship Diagram (ERD) shows database entities, their attributes, and the relationships between them.",
        "Example: One Student can have many Enrollments. Student and Enrollment are entities.",
        "Identify three entities for a school enrollment database.",
        "Example: Student, Subject, and Enrollment.",
        "What does an ERD represent?",
        ["Database structure and relationships", "Website animations", "Computer temperature"],
        0
      ),

      makeLesson(
        "Data Flow Diagrams",
        "A Data Flow Diagram (DFD) shows how information moves through a system, including processes, data stores, and external entities.",
        "Example: Student → Submit Registration → Student Database.",
        "Describe the data flow when a student submits an enrollment form.",
        "Student submits information → System validates details → Database stores the record → System displays confirmation.",
        "What does a DFD focus on?",
        ["Movement of information", "Only visual colors", "Programming language versions"],
        0
      ),

      makeLesson(
        "System Architecture Diagram",
        "A system architecture diagram illustrates the main parts of an application and how they communicate.",
        "Example: User Interface → Backend Server → Database.",
        "Draw or describe a simple three-layer system architecture.",
        "Presentation layer, application or business logic layer, and data layer.",
        "Which layer commonly stores application records?",
        ["Data layer", "Presentation layer", "Navigation layer"],
        0
      ),

      makeLesson(
        "Network Diagrams",
        "A network diagram represents devices and connections within a computer network.",
        "Example: Internet → Router → Switch → Computers.",
        "Describe a small computer laboratory network.",
        "A router connects to a switch, and the switch connects computers and printers.",
        "Which symbol or item might represent a router in a network diagram?",
        ["Network device", "Paragraph", "Database row"],
        0
      ),

      makeLesson(
        "Technical Documentation",
        "Technical documentation explains how a system is structured, developed, configured, and maintained.",
        "Common sections include system overview, requirements, architecture, database design, installation, and troubleshooting.",
        "Create a list of five sections for technical documentation.",
        "System overview, requirements, architecture, installation, and troubleshooting.",
        "Who may use technical documentation?",
        ["Developers and system maintainers", "Only graphic designers", "Only website visitors"],
        0
      ),

      makeLesson(
        "User Manual",
        "A user manual explains how people can operate an application. It should use simple language and clear instructions.",
        "Example: Step 1: Open the application. Step 2: Enter your account details. Step 3: Select Login.",
        "Write three instructions for using a student portal.",
        "Open the portal, sign in, and select the feature you want to access.",
        "What is the main purpose of a user manual?",
        ["Help users operate the system", "Replace the source code", "Store database backups"],
        0
      ),

      makeLesson(
        "Research References and Citations",
        "References identify the sources used in a research paper or project. Citations connect statements in the paper to those sources.",
        "Use the citation style required by your instructor, such as APA. Record the author, date, title, and publication details when available.",
        "List the details you should collect when recording a research source.",
        "Author, publication date, title, publisher or website, and source location.",
        "Why should research sources be cited?",
        ["To acknowledge sources and support claims", "To make the paper longer", "To avoid explaining the topic"],
        0
      )

    ]
  });

  // Learning Hub interface and navigation

  // ==========================================
  // LEARNING HUB INTERFACE
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #${HUB_ID} {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: #f8f5ff;
      color: #34264c;
      font-family: Arial, sans-serif;
      overflow-y: auto;
    }

    #${HUB_ID}.iv-open {
      display: block;
    }

    #${HUB_ID} * {
      box-sizing: border-box;
    }

    #${HUB_ID} .iv-hub-shell {
      max-width: 1100px;
      margin: auto;
      padding: 20px;
    }

    #${HUB_ID} .iv-hub-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 22px;
    }

    #${HUB_ID} .iv-hub-brand {
      font-size: 24px;
      font-weight: 900;
      color: #8055bd;
    }

    #${HUB_ID} .iv-hub-subtitle {
      color: #82758f;
      font-size: 13px;
      margin-top: 4px;
    }

    #${HUB_ID} button {
      cursor: pointer;
      font: inherit;
    }

    #${HUB_ID} .iv-hub-btn {
      border: 0;
      border-radius: 12px;
      padding: 11px 16px;
      background: #8055bd;
      color: white;
      font-weight: 700;
    }

    #${HUB_ID} .iv-hub-btn.secondary {
      background: #eee6fa;
      color: #654397;
    }

    #${HUB_ID} .iv-hub-search {
      width: 100%;
      border: 1px solid #e2d6f1;
      background: white;
      border-radius: 14px;
      padding: 15px;
      outline: none;
      margin: 15px 0 20px;
      color: #34264c;
    }

    #${HUB_ID} .iv-hub-section-title {
      font-size: 21px;
      font-weight: 900;
      margin: 22px 0 14px;
    }

    #${HUB_ID} .iv-hub-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
    }

    #${HUB_ID} .iv-category-card {
      text-align: left;
      background: white;
      color: #34264c;
      border: 1px solid #eadff7;
      border-radius: 18px;
      padding: 19px;
      min-height: 130px;
      box-shadow: 0 5px 18px rgba(85, 55, 120, .06);
      transition: transform .2s, box-shadow .2s;
    }

    #${HUB_ID} .iv-category-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 9px 22px rgba(85, 55, 120, .12);
    }

    #${HUB_ID} .iv-category-icon {
      font-size: 29px;
      display: block;
      margin-bottom: 10px;
    }

    #${HUB_ID} .iv-category-name {
      display: block;
      font-weight: 800;
      font-size: 16px;
    }

    #${HUB_ID} .iv-category-description {
      display: block;
      color: #82758f;
      font-size: 12px;
      line-height: 1.5;
      margin-top: 7px;
    }

    #${HUB_ID} .iv-hub-panel {
      background: white;
      border: 1px solid #eadff7;
      border-radius: 18px;
      padding: 20px;
      margin-top: 18px;
    }

    #${HUB_ID} .iv-hub-breadcrumb {
      color: #8055bd;
      font-size: 13px;
      font-weight: 700;
      margin-bottom: 15px;
    }

    #${HUB_ID} .iv-lesson-list {
      display: grid;
      gap: 10px;
    }

    #${HUB_ID} .iv-lesson-item {
      width: 100%;
      text-align: left;
      padding: 15px;
      border: 1px solid #eee5f7;
      background: #fcfaff;
      color: #34264c;
      border-radius: 13px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    #${HUB_ID} .iv-lesson-item:hover {
      background: #f1e9fc;
    }

    #${HUB_ID} .iv-lesson-item strong {
      font-size: 14px;
    }

    #${HUB_ID} .iv-lesson-item small {
      color: #8b7c9a;
      display: block;
      margin-top: 5px;
    }

    #${HUB_ID} .iv-lesson-content h2 {
      color: #8055bd;
      font-size: 22px;
      margin: 0 0 14px;
    }

    #${HUB_ID} .iv-lesson-content p {
      line-height: 1.7;
      color: #655871;
      font-size: 14px;
    }

    #${HUB_ID} .iv-code-example {
      background: #241d31;
      color: #e8dcff;
      padding: 16px;
      border-radius: 13px;
      overflow-x: auto;
      white-space: pre-wrap;
      font-family: monospace;
      font-size: 13px;
      line-height: 1.6;
    }

    #${HUB_ID} .iv-activity-box {
      background: #f3edfc;
      border-radius: 14px;
      padding: 16px;
      margin: 16px 0;
    }

    #${HUB_ID} .iv-activity-box h3 {
      color: #8055bd;
      margin: 0 0 8px;
    }

    #${HUB_ID} .iv-hub-answer {
      width: 100%;
      min-height: 110px;
      padding: 13px;
      border: 1px solid #dfd2ef;
      border-radius: 12px;
      resize: vertical;
      background: white;
      color: #34264c;
      margin-top: 10px;
      font: inherit;
    }

    #${HUB_ID} .iv-feedback {
      padding: 12px;
      border-radius: 10px;
      margin-top: 12px;
      display: none;
      font-size: 13px;
    }

    #${HUB_ID} .iv-feedback.show {
      display: block;
    }

    #${HUB_ID} .iv-choice {
      display: block;
      width: 100%;
      text-align: left;
      padding: 12px;
      border: 1px solid #e7dcf3;
      background: white;
      color: #34264c;
      border-radius: 11px;
      margin: 8px 0;
    }

    #${HUB_ID} .iv-choice:hover {
      background: #f3edfc;
    }

    #${HUB_ID} .iv-playground {
      width: 100%;
      min-height: 220px;
      background: #241d31;
      color: #e8dcff;
      border: 0;
      border-radius: 12px;
      padding: 14px;
      font-family: monospace;
      resize: vertical;
    }

    #${HUB_ID} .iv-preview {
      width: 100%;
      min-height: 200px;
      border: 1px solid #e4d9ef;
      background: white;
      border-radius: 12px;
      margin-top: 12px;
    }

    #${HUB_ID} .iv-empty {
      padding: 25px;
      text-align: center;
      color: #8b7c9a;
      background: white;
      border-radius: 15px;
    }

    @media (max-width: 600px) {
      #${HUB_ID} .iv-hub-shell {
        padding: 14px;
      }

      #${HUB_ID} .iv-hub-brand {
        font-size: 21px;
      }

      #${HUB_ID} .iv-category-card {
        min-height: 115px;
      }
    }
  `;

  document.head.appendChild(style);

  // ==========================================
  // CREATE HUB ELEMENT
  // ==========================================

  let hub = document.getElementById(HUB_ID);

  if (!hub) {
    hub = document.createElement("section");
    hub.id = HUB_ID;

    hub.innerHTML = `
      <div class="iv-hub-shell">

        <header class="iv-hub-header">
          <div>
            <div class="iv-hub-brand">🌈 INTRO-VERTED</div>
            <div class="iv-hub-subtitle">Your personal Learning Hub</div>
          </div>

          <button class="iv-hub-btn secondary" data-hub-action="close">
            ✕ Close
          </button>
        </header>

        <div id="ivHubHome">
          <div class="iv-hub-section-title">
            Explore Your Learning Journey
          </div>

          <p>
            Learn programming, practice laboratory activities,
            prepare for capstone projects, and explore IT topics.
          </p>

          <input
            class="iv-hub-search"
            id="ivHubSearch"
            type="search"
            placeholder="🔎 Search lessons and categories..."
          >

          <div class="iv-hub-section-title">Learning Categories</div>

          <div class="iv-hub-grid" id="ivHubCategories"></div>

          <div class="iv-hub-section-title">Coding Academy</div>

          <div class="iv-hub-grid" id="ivHubLanguages"></div>
        </div>

        <div id="ivHubContent"></div>

      </div>
    `;

    document.body.appendChild(hub);
  }

  // categories and language navigation

  // ==========================================
  // ADD CODING ACADEMY CATEGORY
  // ==========================================

  categories.unshift({
    name: "Coding Academy",
    icon: "💻",
    description: "Explore programming languages, coding lessons, and examples.",
    languages: codingLanguages,
    lessons: []
  });

  // ==========================================
  // HUB NAVIGATION FUNCTIONS
  // ==========================================

  let currentCategory = null;
  let currentLanguage = null;
  let currentLesson = null;

  const home = document.getElementById("ivHubHome");
  const content = document.getElementById("ivHubContent");
  const categoryContainer = document.getElementById("ivHubCategories");
  const languageContainer = document.getElementById("ivHubLanguages");
  const searchInput = document.getElementById("ivHubSearch");

  function showHome() {
    currentCategory = null;
    currentLanguage = null;
    currentLesson = null;

    home.style.display = "block";
    content.innerHTML = "";

    renderCategories();
    renderLanguages();
  }

  function renderCategories(filter = "") {
    const query = filter.toLowerCase();

    const filtered = categories.filter(category =>
      `${category.name} ${category.description}`
        .toLowerCase()
        .includes(query)
    );

    categoryContainer.innerHTML = filtered.length
      ? filtered.map((category, index) => `
          <button
            class="iv-category-card"
            data-hub-action="category"
            data-category="${categories.indexOf(category)}"
          >
            <span class="iv-category-icon">
              ${escapeHTML(category.icon || "📚")}
            </span>

            <span class="iv-category-name">
              ${escapeHTML(category.name)}
            </span>

            <span class="iv-category-description">
              ${escapeHTML(category.description || "Explore lessons")}
            </span>
          </button>
        `).join("")
      : `<div class="iv-empty">No matching categories found.</div>`;
  }

  function renderLanguages(filter = "") {
    const query = filter.toLowerCase();

    const filtered = codingLanguages.filter(language =>
      `${language.name} ${language.description}`
        .toLowerCase()
        .includes(query)
    );

    languageContainer.innerHTML = filtered.length
      ? filtered.map(language => `
          <button
            class="iv-category-card"
            data-hub-action="language"
            data-language="${codingLanguages.indexOf(language)}"
          >
            <span class="iv-category-icon">
              ${escapeHTML(language.icon || "💻")}
            </span>

            <span class="iv-category-name">
              ${escapeHTML(language.name)}
            </span>

            <span class="iv-category-description">
              ${escapeHTML(language.description || "Start learning")}
            </span>
          </button>
        `).join("")
      : `<div class="iv-empty">No matching languages found.</div>`;
  }

  // ==========================================
  // OPEN A LEARNING CATEGORY
  // ==========================================

  function openCategory(index) {
    const category = categories[index];

    if (!category) return;

    currentCategory = category;
    currentLanguage = null;
    currentLesson = null;

    home.style.display = "none";

    const hasLanguages = Array.isArray(category.languages);
    const lessons = category.lessons || [];

    content.innerHTML = `
      <div class="iv-hub-panel">

        <div class="iv-hub-breadcrumb">
          <button class="iv-hub-btn secondary"
            data-hub-action="home">
            ← All Categories
          </button>
        </div>

        <h2>${escapeHTML(category.icon || "📚")}
          ${escapeHTML(category.name)}
        </h2>

        <p>${escapeHTML(category.description || "")}</p>

        ${
          hasLanguages
            ? `
              <h3>Choose a Programming Language</h3>
              <div class="iv-hub-grid">
                ${category.languages.map(language => `
                  <button
                    class="iv-category-card"
                    data-hub-action="language"
                    data-language="${codingLanguages.indexOf(language)}"
                  >
                    <span class="iv-category-icon">
                      ${escapeHTML(language.icon || "💻")}
                    </span>
                    <span class="iv-category-name">
                      ${escapeHTML(language.name)}
                    </span>
                    <span class="iv-category-description">
                      ${escapeHTML(language.description || "")}
                    </span>
                  </button>
                `).join("")}
              </div>
            `
            : ""
        }

        ${
          lessons.length
            ? `
              <h3>Lessons and Topics</h3>
              <div class="iv-lesson-list">
                ${lessons.map((lesson, index) => `
                  <button
                    class="iv-lesson-item"
                    data-hub-action="lesson"
                    data-lesson="${index}"
                  >
                    <span>
                      <strong>${escapeHTML(lesson.title)}</strong>
                      <small>Open lesson and practice</small>
                    </span>
                    <span>›</span>
                  </button>
                `).join("")}
              </div>
            `
            : ""
        }

      </div>
    `;
  }

  // ==========================================
  // OPEN A PROGRAMMING LANGUAGE
  // ==========================================

  function openLanguage(index) {
    const language = codingLanguages[index];

    if (!language) return;

    currentLanguage = language;
    currentCategory = null;
    currentLesson = null;

    home.style.display = "none";

    content.innerHTML = `
      <div class="iv-hub-panel">

        <div class="iv-hub-breadcrumb">
          <button class="iv-hub-btn secondary"
            data-hub-action="home">
            ← Learning Hub
          </button>
        </div>

        <h2>
          ${escapeHTML(language.icon || "💻")}
          ${escapeHTML(language.name)}
        </h2>

        <p>${escapeHTML(language.description || "")}</p>

        <h3>Lessons and Tutorials</h3>

        <div class="iv-lesson-list">
          ${(language.lessons || []).map((lesson, index) => `
            <button
              class="iv-lesson-item"
              data-hub-action="lesson"
              data-lesson="${index}"
            >
              <span>
                <strong>${escapeHTML(lesson.title)}</strong>
                <small>Read lesson and answer the activity</small>
              </span>
              <span>›</span>
            </button>
          `).join("")}
        </div>

        <div class="iv-activity-box">
          <h3>💡 Coding Reminder</h3>
          <p>
            Read each lesson, study the examples, and try the activities.
            Practice regularly to improve your programming skills.
          </p>
        </div>

      </div>
    `;
  }

  // ==========================================
  // OPEN A LESSON
  // ==========================================

  function openLesson(index) {
    const lessons = currentLanguage
      ? currentLanguage.lessons
      : currentCategory?.lessons;

    const lesson = lessons?.[index];

    if (!lesson) return;

    currentLesson = lesson;

    const parentName = currentLanguage
      ? currentLanguage.name
      : currentCategory.name;

    content.innerHTML = `
      <div class="iv-hub-panel iv-lesson-content">

        <div class="iv-hub-breadcrumb">
          <button class="iv-hub-btn secondary"
            data-hub-action="back">
            ← Back to ${escapeHTML(parentName)}
          </button>
        </div>

        <h2>${escapeHTML(lesson.title)}</h2>

        <p>${escapeHTML(lesson.explanation || "")}</p>

        <h3>📝 Example</h3>

        <pre class="iv-code-example"><code>${escapeHTML(
          lesson.example || "No example available."
        )}</code></pre>

        <div class="iv-activity-box">
          <h3>✍️ Try It Yourself</h3>
          <p>${escapeHTML(lesson.activity || "Review the lesson and write what you learned.")}</p>

          <textarea
            class="iv-hub-answer"
            id="ivHubStudentAnswer"
            placeholder="Write your answer here..."
          ></textarea>

          <button class="iv-hub-btn"
            data-hub-action="show-answer">
            Show Suggested Answer
          </button>

          <div class="iv-feedback" id="ivHubSuggestedAnswer">
            ${escapeHTML(lesson.answer || "Review your answer using the lesson above.")}
          </div>
        </div>

        <div class="iv-activity-box">
          <h3>🧠 Quick Knowledge Check</h3>
          <p>${escapeHTML(lesson.question || "What is the most important thing you learned?")}</p>

          <div id="ivHubChoices">
            ${(lesson.choices || []).map((choice, choiceIndex) => `
              <button
                class="iv-choice"
                data-hub-action="check-answer"
                data-choice="${choiceIndex}"
              >
                ${escapeHTML(choice)}
              </button>
            `).join("")}
          </div>

          <div class="iv-feedback" id="ivHubQuizFeedback"></div>
        </div>

      </div>
    `;
  }

  // connection of buttons and lesson interactions

  // ==========================================
  // BUTTON ACTIONS
  // ==========================================

  hub.addEventListener("click", event => {
    const button = event.target.closest("[data-hub-action]");

    if (!button) return;

    const action = button.dataset.hubAction;

    if (action === "close") {
      hub.classList.remove("iv-open");
      return;
    }

    if (action === "home") {
      showHome();
      return;
    }

    if (action === "category") {
      openCategory(Number(button.dataset.category));
      return;
    }

    if (action === "language") {
      openLanguage(Number(button.dataset.language));
      return;
    }

    if (action === "lesson") {
      openLesson(Number(button.dataset.lesson));
      return;
    }

    if (action === "back") {
      if (currentLanguage) {
        openLanguage(codingLanguages.indexOf(currentLanguage));
      } else if (currentCategory) {
        openCategory(categories.indexOf(currentCategory));
      }
      return;
    }

    if (action === "show-answer") {
      const answerBox = document.getElementById("ivHubSuggestedAnswer");

      if (answerBox) {
        answerBox.classList.toggle("show");
      }
      return;
    }

    if (action === "check-answer") {
      const selected = Number(button.dataset.choice);
      const feedback = document.getElementById("ivHubQuizFeedback");

      if (!feedback || !currentLesson) return;

      if (selected === Number(currentLesson.correct)) {
        feedback.textContent = "Correct! Great job! 🎉";
        feedback.style.background = "#e2f8eb";
        feedback.style.color = "#246b42";
      } else {
        feedback.textContent = "Not quite. Review the lesson and try again!";
        feedback.style.background = "#fff0e7";
        feedback.style.color = "#98502a";
      }

      feedback.classList.add("show");
    }
  });

  // ==========================================
  // SEARCH CATEGORIES AND LANGUAGES
  // ==========================================

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();

    renderCategories(query);
    renderLanguages(query);
  });

  // ==========================================
  // INITIALIZE LEARNING HUB
  // ==========================================

  showHome();

  // ==========================================
  // OPEN HUB FROM DASHBOARD BUTTON
  // ==========================================

  document.addEventListener("click", event => {
    const trigger = event.target.closest('[data-feature="LearningHub"]');

    if (!trigger) return;

    event.preventDefault();
    event.stopPropagation();

    hub.classList.add("iv-open");
    showHome();
  }, true);

  // ==========================================
  // PREVENT BACKGROUND SCROLL WHILE OPEN
  // ==========================================

  const hubObserver = new MutationObserver(() => {
    document.body.style.overflow =
      hub.classList.contains("iv-open") ? "hidden" : "";
  });

  hubObserver.observe(hub, {
    attributes: true,
    attributeFilter: ["class"]
  });

  // ==========================================
  // END OF LEARNING HUB
  // ==========================================


  // ==========================================
  // DIFFICULTY STAGES
  // ==========================================

  const difficultyStages = [
    {
      name: "Beginner",
      icon: "🌱",
      description: "Learn the basics and understand the fundamentals."
    },
    {
      name: "Intermediate",
      icon: "⚡",
      description: "Practice your knowledge and solve more challenges."
    },
    {
      name: "Advanced",
      icon: "🚀",
      description: "Apply what you learned to complex activities."
    }
  ];

  function getStageGroups(lessons) {
    const total = lessons.length;
    const first = Math.ceil(total / 3);
    const second = Math.ceil((total - first) / 2);

    return [
      lessons.slice(0, first),
      lessons.slice(first, first + second),
      lessons.slice(first + second)
    ];
  }

  function showDifficultyStages(type, index) {
    const parent = type === "language"
      ? codingLanguages[index]
      : categories[index];

    if (!parent) return;

    currentCategory = type === "category" ? parent : null;
    currentLanguage = type === "language" ? parent : null;
    currentLesson = null;

    const lessons = parent.lessons || [];
    const groups = getStageGroups(lessons);

    home.style.display = "none";

    content.innerHTML = `
      <div class="iv-hub-panel">
        <button class="iv-hub-btn secondary"
          data-hub-action="back">
          ← Back
        </button>

        <h2>${escapeHTML(parent.icon || "📚")}
          ${escapeHTML(parent.name)}
        </h2>

        <p>Choose your difficulty level.</p>

        <div class="iv-hub-grid">
          ${difficultyStages.map((stage, i) => `
            <button class="iv-category-card"
              data-hub-action="difficulty"
              data-stage="${i}"
              data-type="${type}"
              data-parent="${index}">
              <span class="iv-category-icon">${stage.icon}</span>
              <span class="iv-category-name">${stage.name}</span>
              <span class="iv-category-description">
                ${stage.description}
              </span>
              <small>${groups[i].length} lessons</small>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function showStageLessons(type, parentIndex, stageIndex) {
    const parent = type === "language"
      ? codingLanguages[parentIndex]
      : categories[parentIndex];

    if (!parent) return;

    currentCategory = type === "category" ? parent : null;
    currentLanguage = type === "language" ? parent : null;

    const groups = getStageGroups(parent.lessons || []);
    const lessons = groups[stageIndex] || [];

    content.innerHTML = `
      <div class="iv-hub-panel">
        <button class="iv-hub-btn secondary"
          data-hub-action="stages"
          data-type="${type}"
          data-parent="${parentIndex}">
          ← Difficulty Stages
        </button>

        <h2>${difficultyStages[stageIndex].icon}
          ${difficultyStages[stageIndex].name}
        </h2>

        <p>${escapeHTML(parent.name)} lessons</p>

        <div class="iv-lesson-list">
          ${lessons.map((lesson, i) => `
            <button class="iv-lesson-item"
              data-hub-action="lesson"
              data-lesson="${(parent.lessons || []).indexOf(lesson)}">
              <span>
                <strong>${escapeHTML(lesson.title)}</strong>
                <small>Open lesson and practice</small>
              </span>
              <span>›</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  // Replace category and language opening behavior

  openCategory = function(index) {
    const category = categories[index];
    if (!category) return;

    if (category.languages) {
      currentCategory = category;
      currentLanguage = null;
      home.style.display = "none";

      content.innerHTML = `
        <div class="iv-hub-panel">
          <button class="iv-hub-btn secondary"
            data-hub-action="home">← All Categories</button>
          <h2>💻 Coding Academy</h2>
          <p>Choose a programming language to begin.</p>
          <div class="iv-hub-grid">
            ${category.languages.map(language => `
              <button class="iv-category-card"
                data-hub-action="language"
                data-language="${codingLanguages.indexOf(language)}">
                <span class="iv-category-icon">${escapeHTML(language.icon)}</span>
                <span class="iv-category-name">${escapeHTML(language.name)}</span>
                <span class="iv-category-description">${escapeHTML(language.description)}</span>
              </button>
            `).join("")}
          </div>
        </div>
      `;
      return;
    }

    showDifficultyStages("category", index);
  };

  openLanguage = function(index) {
    showDifficultyStages("language", index);
  };

  // Handle difficulty stage buttons

  hub.addEventListener("click", event => {
    const button = event.target.closest("[data-hub-action]");
    if (!button) return;

    const action = button.dataset.hubAction;

    if (action === "difficulty") {
      showStageLessons(
        button.dataset.type,
        Number(button.dataset.parent),
        Number(button.dataset.stage)
      );
    }

    if (action === "stages") {
      showDifficultyStages(
        button.dataset.type,
        Number(button.dataset.parent)
      );
    }
  });

  // ==========================================
  // LESSON NEXT / PREVIOUS NAVIGATION
  // ==========================================

  let ivCurrentLessonNumber = 0;

  const ivOriginalOpenLesson = openLesson;

  openLesson = function(index) {
    const parent = currentLanguage || currentCategory;
    const lessons = parent?.lessons || [];

    if (!lessons[index]) return;

    ivCurrentLessonNumber = index;
    ivOriginalOpenLesson(index);

    const panel = content.querySelector(".iv-hub-panel");
    if (!panel) return;

    const navigation = document.createElement("div");

    navigation.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:22px;";

    navigation.innerHTML = `
      <button class="iv-hub-btn secondary"
        data-iv-navigation="previous"
        ${index === 0 ? "disabled" : ""}>
        ← Previous
      </button>

      <span style="font-size:13px;color:#82758f">
        Lesson ${index + 1} of ${lessons.length}
      </span>

      <button class="iv-hub-btn"
        data-iv-navigation="next"
        ${index === lessons.length - 1 ? "disabled" : ""}>
        Next →
      </button>
    `;

    panel.appendChild(navigation);
  };

  hub.addEventListener("click", function(event) {
    const button = event.target.closest("[data-iv-navigation]");
    if (!button || button.disabled) return;

    if (button.dataset.ivNavigation === "previous") {
      openLesson(ivCurrentLessonNumber - 1);
    }

    if (button.dataset.ivNavigation === "next") {
      openLesson(ivCurrentLessonNumber + 1);
    }
  });

})();