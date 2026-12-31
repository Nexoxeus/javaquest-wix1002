// JavaQuest: Complete 12-Session Curriculum (WIX1002 docs/ + T-1002-01..06 + Viva 3 Set C)
window.CURRICULUM = [
  // =========================================================================
  // SESSION 1
  // =========================================================================
  {
    id: 1,
    shortTitle: 'Problem Solving & JVM',
    title: 'Session 1: Problem Solving & How Java Works',
    lectureFile: 'WIX1002_01_Chapter1_Problem_Solving.pdf + T-1002-01.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week1/',
    fsktmHighlights: [
      'Matches FSKTM Coders WIX1002 Week 1 (Problem Solving & First Program).',
      'Think through the problem first, express a solution in Java, then verify that the output matches.',
    ],
    icon: '🚀',
    xpReward: 120,
    visualizerId: 'jvm-pipeline',
    lessonCards: [
      {
        title: 'Zero Knowledge Start: What IS a Program?',
        body: 'A computer is fast, obedient, and totally clueless on its own. A program is just a step-by-step recipe split into <strong>IPO</strong>: <strong>I</strong>nput (what goes in) → <strong>P</strong>rocess (the math/logic) → <strong>O</strong>utput (what prints out).',
        code: '// Tutorial 1 Q5: Perimeter of a rectangle (IPO)\n// Input:  length, width\n// Process: perimeter = 2 * (length + width)\n// Output: print perimeter',
      },
      {
        title: 'Inside Java: Why Both javac AND java?',
        body: 'Unlike a human reading English, your CPU only understands 0s and 1s. Java uses a 2-step engine: <code>javac</code> checks your grammar and turns <code>.java</code> into <code>.class</code> bytecode, then the <strong>JVM</strong> (Java Virtual Machine) runs it starting at <code>public static void main(String[] args)</code>.',
        code: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, WIX1002!");\n    }\n}',
      },
      {
        title: 'Golden Rules from Day 1',
        body: '<ul><li>Java is <strong>case-sensitive</strong>: <code>System</code> works, <code>system</code> crashes!</li><li>Every normal line ends with a semicolon <code>;</code>.</li><li>The <code>public class</code> name MUST match the filename (<code>Main</code> → <code>Main.java</code>).</li></ul>',
      },
    ],
    miniGame: {
      type: 'Output Predictor & Concept Blitz',
      timePerQ: 20,
      questions: [
        {
          prompt: 'Which tool compiles Hello.java into Hello.class bytecode?',
          options: ['javac Hello.java', 'java Hello.java', 'jvm Hello', 'run Hello.class'],
          answer: 0,
          explain: 'javac = Java Compiler! It checks syntax and creates the .class bytecode file.',
        },
        {
          prompt: 'Where does the JVM ALWAYS start executing a Java program?',
          options: ['Top line of the file', 'First method declared', 'public static void main(String[] args)', 'The constructor'],
          answer: 2,
          explain: 'The JVM specifically searches for main(String[] args) as the front door.',
        },
        {
          prompt: 'In IPO for "Print the perimeter of a rectangle", what is the PROCESS step?',
          options: ['Ask user for length and width', 'perimeter = 2 * (length + width)', 'Display perimeter', 'Close Scanner'],
          answer: 1,
          explain: 'Input gathers data, Process calculates, Output displays.',
        },
        {
          prompt: 'Why does `system.out.println("Hi");` fail to compile?',
          options: ['Missing Scanner', 'Wrong quotes', 'Java is case-sensitive (System needs capital S)', 'Needs two semicolons'],
          answer: 2,
          explain: 'Java treats `system` and `System` as completely different names!',
        },
      ],
    },
    codingLab: {
      title: 'T-1002-01 Q1 & Q5: IPO in Real Java',
      prompt: 'Read two integers (length and width) from stdin, print their <strong>multiplication (area)</strong> and <strong>rectangle perimeter</strong> exactly as shown:<br><code>Area: 24</code><br><code>Perimeter: 20</code>',
      mainClass: 'RectCalc',
      stdin: '6\n4\n',
      expectedOutput: 'Area: 24\nPerimeter: 20',
      userFiles: [
        {
          name: 'RectCalc.java',
          scaffold: `import java.util.Scanner;\n\npublic class RectCalc {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int length = sc.nextInt();\n        int width = sc.nextInt();\n\n        // TODO 1: compute area = length * width\n        int area = 0;\n        // TODO 2: compute perimeter = 2 * (length + width)\n        int perimeter = 0;\n\n        System.out.println("Area: " + area);\n        System.out.println("Perimeter: " + perimeter);\n        sc.close();\n    }\n}\n`,
          blank: `import java.util.Scanner;\n\npublic class RectCalc {\n    public static void main(String[] args) {\n        // Code from zero!\n    }\n}\n`,
        },
      ],
      harnessFiles: {},
      hints: [
        'Use `int area = length * width;` to multiply the two numbers.',
        'Use parentheses! `int perimeter = 2 * (length + width);` because `*` runs before `+`.',
        'Print `"Area: " + area` on the first line and `"Perimeter: " + perimeter` on the second line.',
      ],
      checks: [
        { id: 'scanner', label: 'Uses Scanner for input', regex: 'Scanner', weight: 1, tip: 'Import and create a Scanner object.' },
        { id: 'mul', label: 'Computes multiplication (*)', regex: '\\*', weight: 1, tip: 'Multiply length * width.' },
        { id: 'perim', label: 'Uses parentheses for perimeter', regex: '2\\s*\\*\\s*\\(', weight: 1, tip: 'Use 2 * (length + width).' },
      ],
    },
    understandingCheck: [
      { q: 'Why can a .class file compiled on Windows also run on macOS or Linux?', options: ['Windows converts it to macOS app', 'The JVM on each OS translates the same bytecode', 'Java files are actually HTML', 'It cannot'], answer: 1 },
      { q: 'What is the difference between a compile-time error and a logic error?', options: ['No difference', 'Compile error stops javac; logic error runs but gives the wrong answer', 'Logic error crashes the CPU', 'Compile errors only happen at runtime'], answer: 1 },
      { q: 'Why is `public class RectCalc` required to be inside `RectCalc.java`?', options: ['For neatness only', 'Java compiler enforces filename == public class name', 'To save RAM', 'Only in NetBeans'], answer: 1 },
    ],
    vivaPrompt: 'In your own words, trace how `RectCalc.java` turns into the text `Area: 24` on screen (mention javac, bytecode, JVM, and main).',
  },

  // =========================================================================
  // SESSION 2
  // =========================================================================
  {
    id: 2,
    shortTitle: 'Java Fundamentals',
    title: 'Session 2: Variables, Types, Casting & printf',
    lectureFile: 'WIX1002_02_Chapter2_Java_Fundamentals.pdf + T-1002-02.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week2/',
    fsktmHighlights: [
      'Matches FSKTM Coders WIX1002 Week 2 (Java Fundamentals & Basic I/O).',
      'Focus on primitive types, expressions, Scanner input, and formatted printing with printf.',
    ],
    icon: '📦',
    xpReward: 140,
    visualizerId: 'ram-boxes',
    lessonCards: [
      {
        title: 'Primitives vs String (Stack vs Heap)',
        body: 'Primitives (<code>int</code>, <code>double</code>, <code>char</code>, <code>boolean</code>, <code>long</code>) live directly in small RAM boxes. <code>String</code> starts with a capital S because it is a <strong>Class</strong> — its text lives in the Heap and the variable stores the memory address arrow.',
        code: 'int age = 20;\nlong pop = 8800000000L; // Needs L for huge numbers!\ndouble pi = Math.PI;\nchar letter = \'U\';       // Single quotes for char!\nboolean flag = false;\nfinal String PRO = "Java"; // Constant = cannot change!',
      },
      {
        title: 'The #1 Beginner Trap: Integer Division & printf',
        body: '<code>5 / 2</code> in Java equals <strong>2</strong> (NOT 2.5!) because both numbers are <code>int</code>. Make at least one a <code>double</code> (e.g., <code>5.0 / 2</code>). For money or decimals in Viva 3, use <code>System.out.printf("%.2f%n", val);</code>!',
        code: 'System.out.println(5 / 2);              // 2\nSystem.out.println(5.0 / 2);            // 2.5\nSystem.out.printf("RM%.2f%n", 120.5);   // RM120.50',
      },
    ],
    miniGame: {
      type: 'Bug Zapper (T-1002-02 Edition)',
      timePerQ: 18,
      questions: [
        { prompt: 'Spot the bug: `final double AMOUNT = "32.5";`', options: ['AMOUNT must be lowercase', 'Double cannot hold a String in quotes', 'Missing import', 'final is illegal'], answer: 1, explain: 'Remove the quotes: `final double AMOUNT = 32.5;`' },
        { prompt: 'Spot the bug: `string chapter = \'Summary\';`', options: ['Needs capital `String` and double quotes `"Summary"`', 'Needs char instead', 'Needs semicolons twice', 'No bug'], answer: 0, explain: 'String is a class (capital S) and uses double quotes.' },
        { prompt: 'What does `System.out.printf("%4.2f", 3000);` do?', options: ['Prints 3000.00', 'Crashes with IllegalFormatConversionException!', 'Prints 3000', 'Rounds to 3000.0'], answer: 1, explain: '%f expects a double/float, NOT an int! Use 3000.0 or %d.' },
        { prompt: 'How do you fix `Scanner kb = new Scanner(System.out);`?', options: ['Change to `System.in`', 'Change to `System.err`', 'Remove `new`', 'Change `kb` to `Scanner`'], answer: 0, explain: 'System.out is for output; System.in reads from the keyboard!' },
      ],
    },
    codingLab: {
      title: 'T-1002-02 Q6: Circle Circumference (3 decimals)',
      prompt: 'Read a circle\'s diameter (<code>double</code>) from stdin. Calculate <code>circumference = Math.PI * diameter</code> and print it to <strong>3 decimal places</strong>:<br><code>Circumference: 31.416</code>',
      mainClass: 'CircleLab',
      stdin: '10\n',
      expectedOutput: 'Circumference: 31.416',
      userFiles: [
        {
          name: 'CircleLab.java',
          scaffold: `import java.util.Scanner;\n\npublic class CircleLab {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double diameter = sc.nextDouble();\n        // TODO: compute circumference using Math.PI and printf with %.3f\n        double circ = 0;\n        System.out.printf("Circumference: %.3f%n", circ);\n        sc.close();\n    }\n}\n`,
          blank: `import java.util.Scanner;\n\npublic class CircleLab {\n    public static void main(String[] args) {\n        // Write from zero!\n    }\n}\n`,
        },
      ],
      harnessFiles: {},
      hints: [
        'Formula: `double circ = Math.PI * diameter;`',
        'Use `System.out.printf("Circumference: %.3f%n", circ);`',
      ],
      checks: [
        { id: 'pi', label: 'Uses Math.PI', regex: 'Math\\.PI', weight: 1, tip: 'Use the built-in constant Math.PI.' },
        { id: 'printf', label: 'Uses printf with %.3f', regex: 'printf.*%\\.3f', weight: 1, tip: 'Format output to 3 decimal places with %.3f.' },
      ],
    },
    understandingCheck: [
      { q: 'Why does `long big = 8800000000;` fail without the `L` suffix?', options: ['Java treats integer literals as 32-bit int by default (max ~2.1 billion)', 'long cannot hold positive numbers', 'Too many zeros', 'Must use double'], answer: 0 },
      { q: 'What does `final` guarantee on a variable like `MAX_BOOKS`?', options: ['It prints faster', 'Its value can never be reassigned after initialization', 'It is shared across classes automatically', 'It is private'], answer: 1 },
      { q: 'What does `%n` do inside `printf`?', options: ['Prints the letter n', 'Prints a newline safely on any OS', 'Prints null', 'Prints a number'], answer: 1 },
    ],
    vivaPrompt: 'Explain why `System.out.printf("RM%.2f%n", 5.0)` prints `RM5.00`, whereas `"RM" + 5.0` prints `RM5.0` (just like Viva 3 Q1!).',
  },

  // =========================================================================
  // SESSION 3
  // =========================================================================
  {
    id: 3,
    shortTitle: 'Selection (if / switch)',
    title: 'Session 3: Flow of Control — Selection',
    lectureFile: 'WIX1002_03_Chapter3_Selection.pdf + T-1002-03.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week3/',
    fsktmHighlights: [
      'Matches FSKTM Coders WIX1002 Week 3 (Flow of Control: Selection).',
      'Always trace boolean conditions branch by branch and use .equals()/.equalsIgnoreCase() for Strings.',
    ],
    icon: '🔀',
    xpReward: 150,
    visualizerId: 'decision-gate',
    lessonCards: [
      {
        title: 'How Java Makes Decisions',
        body: '<code>if / else if / else</code> checks boolean conditions from top to bottom and stops at the FIRST true branch! Always wrap blocks in <code>{ }</code> so you never fall for the "dangling else" trap from Tutorial 3 Q3.',
        code: 'if (mark >= 80) {\n    System.out.println("A");\n} else if (mark >= 40) {\n    System.out.println("Pass");\n} else {\n    System.out.println("Fail");\n}',
      },
      {
        title: 'Critical Rules for Strings & Logic',
        body: '<ul><li>Use <code>==</code> to compare numbers (<code>int</code>, <code>double</code>, <code>char</code>), NEVER <code>=</code> (which assigns!).</li><li>Use <code>.equals()</code> or <code>.equalsIgnoreCase()</code> for <code>String</code>! (Crucial for Viva 3 Q3, Q5, Q6!)</li><li>Chain conditions with <code>&&</code> (AND) and <code>||</code> (OR) — never write <code>x &gt; y &gt; z</code>!</li></ul>',
      },
    ],
    miniGame: {
      type: 'Branch Predictor (T-1002-03 Edition)',
      timePerQ: 20,
      questions: [
        { prompt: 'x=9, y=10:\n`if (x<10) if (y>10) print("*"); else print("#"); print("$");`', options: ['*$', '#$', '$', '#'], answer: 1, explain: 'else pairs with the NEAREST if (y>10). Since y>10 is false, it prints # and then always prints $.' },
        { prompt: 'Spot the error: `if (num1 = num2)`', options: ['Uses assignment `=` instead of comparison `==`', 'Needs quotes', 'Needs semicolon after )', 'No error'], answer: 0, explain: 'Single `=` assigns; double `==` compares equality.' },
        { prompt: 'Best way to check if two Strings match ignoring case?', options: ['s1 == s2', 's1.equals(s2)', 's1.equalsIgnoreCase(s2)', 's1 != s2'], answer: 2, explain: 'equalsIgnoreCase compares characters regardless of UPPER/lowercase.' },
        { prompt: 'Is the year 1900 a leap year?', options: ['Yes, divisible by 4', 'No, divisible by 100 and NOT by 400', 'Yes, divisible by 400', 'No, it is odd'], answer: 1, explain: 'Rule: (y%4==0 && y%100!=0) || (y%400==0).' },
      ],
    },
    codingLab: {
      title: 'T-1002-03 Q5: Leap Year Checker',
      prompt: 'Read a year (<code>int</code>) from stdin. Print <code>Leap year</code> if divisible by 4 and not 100, OR divisible by 400. Otherwise print <code>Not a leap year</code>.',
      mainClass: 'LeapYearLab',
      stdin: '1900\n',
      expectedOutput: 'Not a leap year',
      userFiles: [
        {
          name: 'LeapYearLab.java',
          scaffold: `import java.util.Scanner;\n\npublic class LeapYearLab {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int year = sc.nextInt();\n        // TODO: check leap year rule\n        if (false) {\n            System.out.println("Leap year");\n        } else {\n            System.out.println("Not a leap year");\n        }\n        sc.close();\n    }\n}\n`,
          blank: `import java.util.Scanner;\n\npublic class LeapYearLab {\n    public static void main(String[] args) {\n        // Code from zero!\n    }\n}\n`,
        },
      ],
      harnessFiles: {},
      hints: [
        'Use `%` (remainder): `year % 4 == 0` means divisible by 4.',
        'Full condition: `(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)`',
      ],
      checks: [
        { id: 'mod4', label: 'Checks % 4', regex: '%\\s*4', weight: 1, tip: 'Use remainder operator %.' },
        { id: 'mod100', label: 'Checks % 100', regex: '%\\s*100', weight: 1, tip: 'Remember century years like 1900!' },
        { id: 'mod400', label: 'Checks % 400', regex: '%\\s*400', weight: 1, tip: '2000 is a leap year because of % 400.' },
      ],
    },
    understandingCheck: [
      { q: 'Why does Java refuse to compile `if (x > y > z)`?', options: ['It is too slow', '`x > y` produces a boolean, and you cannot compare `boolean > int`', 'z must be a double', 'Missing else'], answer: 1 },
      { q: 'Why must you check `unpaidFine > FINE_LIMIT` BEFORE `booksBorrowed >= MAX_BOOKS` in Viva 3 Q2?', options: ['Because if-else stops at the first true branch, so rule order determines which message prints', 'It does not matter', 'Java requires double checks first', 'Speed'], answer: 0 },
      { q: 'Which operator is logical OR in Java?', options: ['or', '|', '||', '&&'], answer: 2 },
    ],
    vivaPrompt: 'Explain with a memory diagram why `s1 == s2` can return `false` even when both Strings contain `"KK5 Tigers"`.',
  },

  // =========================================================================
  // SESSION 4
  // =========================================================================
  {
    id: 4,
    shortTitle: 'Repetition I (for / while)',
    title: 'Session 4: Loops Part 1 — Repeating Without Copy-Paste',
    lectureFile: 'WIX1002_04_Chapter4_Repetition.pdf + T-1002-04.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week4/',
    fsktmHighlights: [
      'Matches FSKTM Coders WIX1002 Week 4 (Flow of Control: Repetition).',
      'FSKTM Coders covers while, do-while, for, common loop errors, and interactive loop tracing.',
    ],
    icon: '🔁',
    xpReward: 150,
    visualizerId: 'loop-stepper',
    lessonCards: [
      {
        title: 'Choose the Right Loop',
        body: '<ul><li><code>for</code>: when you KNOW how many times (e.g., 1 to 10, every item in an array).</li><li><code>while</code>: when you repeat UNTIL something changes (e.g., menu <code>while (choice != 4)</code> in Viva 3 Q6!).</li><li><code>do-while</code>: runs at least ONCE before checking.</li></ul>',
        code: 'int n = 1;\nwhile (n * n * n < 2000) {\n    n++;\n}\nSystem.out.println("Largest n: " + (n - 1));',
      },
      {
        title: 'Classic Infinite Loop Trap',
        body: 'Always ask: <em>"Is the variable in my condition changing toward FALSE?"</em> If you write <code>for (int x = 10; x &gt; 0; x++)</code>, x runs UP forever!',
      },
    ],
    miniGame: {
      type: 'Loop Bug Zapper (T-1002-04 Edition)',
      timePerQ: 20,
      questions: [
        { prompt: 'What happens with `for (int x = 10; x > 0; x++) sum += x;`?', options: ['Sums 10 down to 1', 'Infinite loop (until int overflow)!', 'Runs 0 times', 'Prints 10'], answer: 1, explain: 'x starts at 10 and INCREASES, so x > 0 stays true forever!' },
        { prompt: 'What is wrong with `for (int i = 0; i < 5; i++); System.out.println(i);`?', options: ['Stray semicolon `;` ends the loop immediately!', 'Missing brace', 'Needs while', 'No error'], answer: 0, explain: 'That tiny semicolon makes the loop body empty!' },
        { prompt: 'How many times does `for (int i = 0; i < 5; i++)` execute?', options: ['4', '5 (i = 0,1,2,3,4)', '6', '1'], answer: 1, explain: 'Start at 0, stop before 5 → 0,1,2,3,4 (5 iterations).' },
      ],
    },
    codingLab: {
      title: 'T-1002-04 Q3: First 10 Fibonacci Numbers',
      prompt: 'Print the first 10 Fibonacci numbers separated by single spaces (<code>1 1 2 3 5 8 13 21 34 55</code>).',
      mainClass: 'FibLab',
      stdin: '',
      expectedOutput: '1 1 2 3 5 8 13 21 34 55',
      userFiles: [
        {
          name: 'FibLab.java',
          scaffold: `public class FibLab {\n    public static void main(String[] args) {\n        int a = 1, b = 1;\n        // TODO: loop 10 times, print a, then shift a and b forward\n        for (int i = 1; i <= 10; i++) {\n            System.out.print(a + (i < 10 ? " " : ""));\n            // TODO: compute next = a + b; update a and b\n        }\n        System.out.println();\n    }\n}\n`,
          blank: `public class FibLab {\n    public static void main(String[] args) {\n        // Code from zero!\n    }\n}\n`,
        },
      ],
      harnessFiles: {},
      hints: [
        'Save `int next = a + b;` FIRST before changing `a`.',
        'Then shift: `a = b; b = next;`',
      ],
      checks: [
        { id: 'loop', label: 'Uses a loop', regex: '\\b(for|while)\\s*\\(', weight: 1, tip: 'Use a for or while loop.' },
      ],
    },
    understandingCheck: [
      { q: 'Why do we need a `next` temporary variable when updating Fibonacci `a` and `b`?', options: ['So we do not overwrite the old `a` before calculating `a + b`', 'Java forbids adding a+b', 'Faster CPU', 'For printing'], answer: 0 },
      { q: 'Which loop fits Viva 3 Q6 menu `1. Park 2. Leave 3. Show map 4. Exit` best?', options: ['while (choice != 4)', 'for (int i=0; i<4; i++)', 'if (choice != 4)', 'switch only'], answer: 0 },
    ],
    vivaPrompt: 'Trace the first 4 iterations of your Fibonacci loop showing the values of `i`, `a`, `b`, and `next`.',
  },

  // =========================================================================
  // SESSION 5
  // =========================================================================
  {
    id: 5,
    shortTitle: 'Repetition II (Nested & Strings)',
    title: 'Session 5: Loops Part 2 — Nested Loops, break/continue & Strings',
    lectureFile: 'WIX1002_05_Chapter4_Repetition2.pdf + T-1002-04.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week4/',
    fsktmHighlights: [
      'Matches FSKTM Coders WIX1002 Week 4 (Repetition Part 2: break, continue & labels).',
      'Use interactive tracing to predict exactly how many times an inner loop runs before skipping or breaking.',
    ],
    icon: '🧩',
    xpReward: 150,
    visualizerId: 'nested-grid',
    lessonCards: [
      {
        title: 'Nested Loops & break / continue',
        body: 'A loop inside a loop sweeps across rows and columns (used in matrices AND Selection Sort!). <code>break</code> exits the loop completely; <code>continue</code> skips just the current round and jumps to the next iteration (like skipping a bad line in Viva 3 Q5!).',
      },
      {
        title: 'Walking Through a String Backward',
        body: 'Strings are indexed from <code>0</code> to <code>s.length() - 1</code>. Always use <code>s.charAt(i)</code> to grab one character.',
        code: 'String s = "UM";\nfor (int i = s.length() - 1; i >= 0; i--) {\n    System.out.print(s.charAt(i));\n} // prints MU',
      },
    ],
    miniGame: {
      type: 'Output Predictor',
      timePerQ: 20,
      questions: [
        { prompt: 'How many stars print?\n`for(int r=0;r<3;r++) for(int c=0;c<4;c++) print("*");`', options: ['7', '12', '3', '4'], answer: 1, explain: 'Outer runs 3 times × inner runs 4 times = 12 stars.' },
        { prompt: 'What is the LAST valid index of `String s = "Melaka";`?', options: ['6', '5', '4', '0'], answer: 1, explain: 'length() is 6, so indices are 0..5.' },
        { prompt: 'In a file-reading loop, which keyword skips the bad line and moves to the next?', options: ['break', 'continue', 'return', 'exit'], answer: 1, explain: 'continue skips the rest of the current iteration and goes to the next loop cycle.' },
      ],
    },
    codingLab: {
      title: 'T-1002-04 Q4: Reverse a String + Series Sum',
      prompt: 'Read a line of text from stdin and print it reversed. (Sample input: <code>Java2026</code>)',
      mainClass: 'ReverseLab',
      stdin: 'Java2026\n',
      expectedOutput: '6202avaJ',
      userFiles: [
        {
          name: 'ReverseLab.java',
          scaffold: `import java.util.Scanner;\n\npublic class ReverseLab {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String text = sc.nextLine();\n        String reversed = "";\n        // TODO: loop from text.length() - 1 down to 0 and build reversed\n\n        System.out.println(reversed);\n        sc.close();\n    }\n}\n`,
          blank: `import java.util.Scanner;\n\npublic class ReverseLab {\n    public static void main(String[] args) {\n        // Code from zero!\n    }\n}\n`,
        },
      ],
      harnessFiles: {},
      hints: [
        'Start `i = text.length() - 1`, continue while `i >= 0`, step with `i--`.',
        'Inside the loop: `reversed += text.charAt(i);`',
      ],
      checks: [
        { id: 'len', label: 'Uses .length()', regex: '\\.length\\(\\)', weight: 1, tip: 'Use text.length() - 1.' },
        { id: 'charat', label: 'Uses .charAt(', regex: '\\.charAt\\(', weight: 1, tip: 'Grab characters with charAt(i).' },
      ],
    },
    understandingCheck: [
      { q: 'Why does starting a reverse loop at `i = text.length()` crash?', options: ['StringIndexOutOfBoundsException — last character is at length() - 1', 'Strings are private', 'It does not crash', 'Infinite loop'], answer: 0 },
      { q: 'What is the difference between `break` and `continue`?', options: ['No difference', 'break exits the whole loop; continue skips only this iteration', 'continue exits main()', 'break skips one line'], answer: 1 },
    ],
    vivaPrompt: 'Explain how a nested loop executes row 0, then row 1 — which variable changes faster?',
  },

  // =========================================================================
  // SESSION 6
  // =========================================================================
  {
    id: 6,
    shortTitle: 'Arrays, ArrayList & Sort',
    title: 'Session 6: Arrays, ArrayList & Selection Sort',
    lectureFile: 'WIX1002_06_Chapter5_Arrays.pdf + T-1002-05.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week6/',
    fsktmHighlights: [
      'FSKTM Coders Weeks 5 & 6: Declaring & indexing arrays, 2D & ragged arrays, and 3D arrays.',
      'Algorithms highlighted: Bubble Sort, Linear Search variants, and Binary Search (predict each step before revealing!).',
      'Bonus practice from Week 5: Scanner input types, date handling, and palindrome checking.',
    ],
    icon: '📊',
    xpReward: 180,
    visualizerId: 'array-sort',
    lessonCards: [
      {
        title: 'Fixed Array vs Dynamic ArrayList',
        body: '<ul><li><strong>Array</strong> (<code>String[] slots = new String[5];</code>): fixed size, uses <code>slots[i]</code> and <code>slots.length</code> (no parentheses!). Empty object slots start as <code>null</code>! (Viva 3 Q6!)</li><li><strong>ArrayList</strong> (<code>ArrayList&lt;Team&gt; teams = new ArrayList&lt;&gt;();</code>): grows automatically, uses <code>.add()</code>, <code>.get(i)</code>, <code>.set(i, x)</code>, <code>.remove(i)</code>, and <code>.size()</code>! (Viva 3 Q3, Q4, Q5!)</li></ul>',
      },
      {
        title: 'Manual Selection Sort (Required in Viva 3 Q3!)',
        body: 'Never use <code>Collections.sort()</code> when the prompt forbids it! Selection Sort picks the best remaining index <code>bestIdx</code> and swaps it into position <code>i</code>:',
        code: 'for (int i = 0; i < arr.length - 1; i++) {\n    int best = i;\n    for (int j = i + 1; j < arr.length; j++) {\n        if (arr[j] > arr[best]) best = j;\n    }\n    int tmp = arr[i]; arr[i] = arr[best]; arr[best] = tmp;\n}',
      },
    ],
    miniGame: {
      type: 'Array Trace & Bug Zapper (T-1002-05)',
      timePerQ: 20,
      questions: [
        { prompt: 'Spot the error: `for (int k = 0; k <= num.length(); k++)`', options: ['Both `<=` (off-by-one!) AND `.length()` (arrays use `.length` no parens!)', 'No error', 'Must start at 1', 'Use .size()'], answer: 0, explain: 'Arrays use `k < num.length` — NO parentheses and strictly `<`!' },
        { prompt: 'In `String[] slots = new String[5];`, what is inside `slots[0]` before parking any car?', options: ['""', '"empty"', 'null', '0'], answer: 2, explain: 'Object array elements default to `null` until assigned.' },
        { prompt: 'How do you swap elements `i` and `best` in an ArrayList?', options: ['list[i] = list[best]', 'Save tmp = list.get(i); list.set(i, list.get(best)); list.set(best, tmp);', 'list.swap(i, best)', 'list.remove(i)'], answer: 1, explain: 'ArrayLists use .get() and .set(), never square brackets.' },
      ],
    },
    codingLab: {
      title: 'Selection Sort Descending (Viva 3 Q3 Prep!)',
      prompt: 'Sort the given array <code>{4, 0, 3, 5, 1}</code> from <strong>highest to lowest</strong> using manual Selection Sort loops (NO <code>Arrays.sort</code> / <code>Collections.sort</code>), then print space-separated:<br><code>5 4 3 1 0</code>',
      mainClass: 'SortLab',
      stdin: '',
      expectedOutput: '5 4 3 1 0',
      userFiles: [
        {
          name: 'SortLab.java',
          scaffold: `public class SortLab {\n    public static void main(String[] args) {\n        int[] scores = {4, 0, 3, 5, 1};\n\n        // TODO: Write Selection Sort (highest first) with two nested for-loops\n\n\n        for (int i = 0; i < scores.length; i++) {\n            System.out.print(scores[i] + (i < scores.length - 1 ? " " : ""));\n        }\n        System.out.println();\n    }\n}\n`,
          blank: `public class SortLab {\n    public static void main(String[] args) {\n        int[] scores = {4, 0, 3, 5, 1};\n        // Sort highest first and print!\n    }\n}\n`,
        },
      ],
      harnessFiles: {},
      hints: [
        'Outer loop: `for (int i = 0; i < scores.length - 1; i++)` and set `int best = i;`.',
        'Inner loop: `for (int j = i + 1; j < scores.length; j++) if (scores[j] > scores[best]) best = j;`',
        'Swap `scores[i]` and `scores[best]` using `int temp = scores[i];`.',
      ],
      checks: [
        { id: 'no-sort', label: 'No built-in sort used', regex: '(Arrays|Collections)\\.sort', mustMatch: false, weight: 2, tip: 'Write selection sort yourself with loops!' },
        { id: 'nested', label: 'Uses nested loops', regex: 'for\\s*\\([\\s\\S]*for\\s*\\(', weight: 1, tip: 'Use an outer loop (i) and inner loop (j).' },
      ],
    },
    understandingCheck: [
      { q: 'Why do we check `if (slots[i] != null && slots[i].equalsIgnoreCase(plate))` in that exact order?', options: ['Short-circuit `&&` stops if slot is null, preventing NullPointerException!', 'No difference', 'Faster CPU', 'Required by compiler'], answer: 0 },
      { q: 'What is the difference between `.length`, `.length()`, and `.size()`?', options: ['All identical', 'array.length, String.length(), ArrayList.size()', 'array.size(), String.length', 'List.length()'], answer: 1 },
    ],
    vivaPrompt: 'Explain how removing items from an ArrayList while looping forward can accidentally skip elements — and how to avoid it (Viva 3 Q4!).',
  },

  // =========================================================================
  // SESSION 7
  // =========================================================================
  {
    id: 7,
    shortTitle: 'Methods & Call Stack',
    title: 'Session 7: Methods, Parameters & Return Values',
    lectureFile: 'WIX1002_07_Chapter6_Methods.pdf + T-1002-06.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week7/',
    fsktmHighlights: [
      'FSKTM Coders Week 7: Defining & calling methods, call-stack and pass-by-value steppers, and static methods.',
      'Command-line entry: understand `main(String[] args)` and how `args` receives external arguments.',
      'Design contracts: think in preconditions (what must be true before calling) and postconditions (what the method guarantees after returning).',
    ],
    icon: '⚙️',
    xpReward: 160,
    visualizerId: 'call-stack',
    lessonCards: [
      {
        title: 'Methods Are Reusable Mini-Machines',
        body: 'Give a method inputs (<strong>parameters</strong>), it runs logic in its own Call Stack frame, and sends back a result with <code>return</code> (or returns nothing if marked <code>void</code>).',
        code: 'public static double calculateFine(int daysLate) {\n    if (daysLate <= 0) return 0.0;\n    if (daysLate <= 7) return daysLate * 0.20;\n    return 7 * 0.20 + (daysLate - 7) * 0.50;\n}',
      },
      {
        title: 'Pass-by-Value in Java',
        body: 'When you pass an <code>int</code> to a method, Java hands over a <strong>copy</strong>. When you pass an object or array, Java hands over a copy of the <strong>arrow (reference)</strong>, so changing array elements or calling setters DOES modify the original object! (That is why Tutorial 6 Q1f works AND why <code>vanA.transferTo(vanB)</code> works in Viva 3 Q4!)',
      },
    ],
    miniGame: {
      type: 'Return Value Blitz',
      timePerQ: 20,
      questions: [
        { prompt: 'Using Viva 3 Q2 fine rule (RM0.20 first 7 days, RM0.50 extra), what is `calculateFine(10)`?', options: ['RM2.00', 'RM2.90', 'RM5.00', 'RM1.40'], answer: 1, explain: '7 * 0.20 (1.40) + 3 * 0.50 (1.50) = RM2.90!' },
        { prompt: 'What happens if a method promises `public static int max(...)` but one `else` branch has no `return`?', options: ['Returns 0 automatically', 'Compile error: missing return statement', 'Returns null', 'Prints warning'], answer: 1, explain: 'Every path through a non-void method must return a value.' },
        { prompt: 'Why can `LibraryMember.calculateFine(10)` be called with NO member object?', options: ['It is `public`', 'It is `static` (belongs to the class!)', 'It is `void`', 'It is in main'], answer: 1, explain: 'static methods belong to the class blueprint itself.' },
      ],
    },
    codingLab: {
      title: 'T-1002-06 Q1a + Viva 3 Q2 Warm-Up: maxOfThree & calculateFine',
      prompt: 'Complete both static methods: <code>maxOfThree(int a, int b, int c)</code> and <code>calculateFine(int daysLate)</code>.',
      mainClass: 'MethodLabTest',
      stdin: '',
      expectedOutput: 'Max: 9\nFine(0): RM0.00\nFine(7): RM1.40\nFine(10): RM2.90',
      userFiles: [
        {
          name: 'MethodLab.java',
          scaffold: `public class MethodLab {\n    public static int maxOfThree(int a, int b, int c) {\n        // TODO: return the largest of a, b, c\n        return 0;\n    }\n\n    public static double calculateFine(int daysLate) {\n        // TODO: <=0 -> 0.0; <=7 -> daysLate*0.20; >7 -> 7*0.20 + (daysLate-7)*0.50\n        return 0.0;\n    }\n}\n`,
          blank: `public class MethodLab {\n    // Write static maxOfThree(int,int,int) and calculateFine(int)\n}\n`,
        },
      ],
      harnessFiles: {
        'MethodLabTest.java': `public class MethodLabTest {\n    public static void main(String[] args) {\n        System.out.println("Max: " + MethodLab.maxOfThree(4, 9, 2));\n        System.out.printf("Fine(0): RM%.2f%n", MethodLab.calculateFine(0));\n        System.out.printf("Fine(7): RM%.2f%n", MethodLab.calculateFine(7));\n        System.out.printf("Fine(10): RM%.2f%n", MethodLab.calculateFine(10));\n    }\n}\n`,
      },
      hints: [
        'In `maxOfThree`: start `int max = a;`, compare with `b`, compare with `c`, return `max`.',
        'In `calculateFine`: handle `daysLate <= 0`, then `daysLate <= 7`, then `daysLate > 7`.',
      ],
      checks: [
        { id: 'static', label: 'Defines static methods', regex: 'public\\s+static\\s+double\\s+calculateFine', weight: 1, tip: 'Declare calculateFine as public static double.' },
      ],
    },
    understandingCheck: [
      { q: 'Why do local variables inside a method disappear when the method finishes?', options: ['Garbage collector deletes them immediately', 'Their Call Stack frame is popped off the stack on return', 'Java overwrites them with 0', 'They stay forever'], answer: 1 },
      { q: 'When should a method be marked `static`?', options: ['Whenever it is short', 'When it belongs to the whole class and does not need a specific object\'s instance fields', 'Never', 'Only in Tester classes'], answer: 1 },
    ],
    vivaPrompt: 'Walk through the Call Stack when `main()` calls `LibraryMember.calculateFine(14)`. What frames exist at the peak?',
  },

  // =========================================================================
  // SESSION 8
  // =========================================================================
  {
    id: 8,
    shortTitle: 'File I/O & Exceptions',
    title: 'Session 8: Reading Files & Surviving Bad Data (try-catch)',
    lectureFile: 'WIX1002_09_Chapter7_FileIO.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week9/',
    fsktmHighlights: [
      'FSKTM Coders Week 9 (File I/O): Text vs binary files, streams, writing with PrintWriter, reading with Scanner vs BufferedReader, the File class, ObjectOutputStream & EOFException.',
      'FSKTM Coders Week 13 (Exception Handling): Checked vs unchecked exceptions, exception hierarchy, multiple & nested catch blocks, throw/getMessage, throws propagation, finally, try-with-resources, and custom exception classes.',
      'Tip: Check Week 13 notes at fsktmcoders.github.io/wix1002/lectures/week13/ for the full which-catch checker!',
    ],
    icon: '📂',
    xpReward: 180,
    visualizerId: 'file-pipeline',
    lessonCards: [
      {
        title: 'BufferedReader + FileReader Pattern (Viva 3 Q5!)',
        body: 'Files live on disk, so reading line-by-line uses a <code>BufferedReader</code> wrapping a <code>FileReader</code>. Always wrap it in <strong>try-with-resources</strong> so Java automatically closes the file!',
        code: 'try (BufferedReader br = new BufferedReader(new FileReader(fileName))) {\n    String line = br.readLine(); // skip header!\n    while ((line = br.readLine()) != null) {\n        String[] parts = line.split(",");\n        // inner try-catch for Double.parseDouble!\n    }\n} catch (IOException e) {\n    System.out.println("Cannot read file: " + fileName);\n}',
      },
      {
        title: 'Outer vs Inner try-catch!',
        body: '<ul><li><strong>Outer</strong> <code>catch (IOException e)</code>: handles a missing file so the program prints <code>Cannot read file: ...</code> instead of crashing.</li><li><strong>Inner</strong> <code>catch (NumberFormatException e)</code>: skips ONE bad line (like `"error"`) and keeps reading the rest of the file!</li></ul>',
      },
    ],
    miniGame: {
      type: 'Exception Survival Quiz',
      timePerQ: 20,
      questions: [
        { prompt: 'What does `br.readLine()` return when the end of the file is reached?', options: ['"" (empty string)', 'EOF', 'null', '-1'], answer: 2, explain: 'Always loop `while ((line = br.readLine()) != null)`!' },
        { prompt: 'Which exception is thrown by `Double.parseDouble("error")`?', options: ['IOException', 'NumberFormatException', 'NullPointerException', 'ArithmeticException'], answer: 1, explain: 'Catch NumberFormatException inside the loop to skip bad CSV lines.' },
        { prompt: 'What happens if you put the `try-catch(NumberFormatException)` OUTSIDE the while loop?', options: ['Works identically', 'One bad line stops reading ALL remaining lines!', 'Skips header automatically', 'Runs faster'], answer: 1, explain: 'Putting try-catch INSIDE the while loop lets Java skip only the bad line and keep looping.' },
      ],
    },
    codingLab: {
      title: 'Safe CSV Reader (Viva 3 Q5 Warm-Up)',
      prompt: 'Read <code>sample.csv</code> using <code>BufferedReader</code> + <code>FileReader</code>, skip the header line, parse each line\'s number, skip bad lines printing <code>Skipped: &lt;line&gt;</code>, and print the sum to 1 decimal place.<br>If the file is missing, print <code>Cannot read file: &lt;name&gt;</code>.',
      mainClass: 'CsvLabTest',
      stdin: '',
      expectedOutput: 'Skipped: Bad,xyz\nLoaded: 2 | Sum: 30.5\nCannot read file: nope.csv',
      supportFiles: {
        'sample.csv': 'Name,Value\nAlpha,12.5\nBad,xyz\nBeta,18.0\n',
      },
      userFiles: [
        {
          name: 'CsvLab.java',
          scaffold: `import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\n\npublic class CsvLab {\n    public static void readAndSum(String fileName) {\n        int count = 0;\n        double sum = 0.0;\n        // TODO: try-with-resources BufferedReader + FileReader\n        // Skip header, loop while readLine() != null\n        // Split by ",", parseDouble(parts[1]) inside inner try-catch\n    }\n}\n`,
          blank: `import java.io.*;\n\npublic class CsvLab {\n    public static void readAndSum(String fileName) {\n        // Code from zero!\n    }\n}\n`,
        },
      ],
      harnessFiles: {
        'CsvLabTest.java': `public class CsvLabTest {\n    public static void main(String[] args) {\n        CsvLab.readAndSum("sample.csv");\n        CsvLab.readAndSum("nope.csv");\n    }\n}\n`,
      },
      hints: [
        'Use `try (BufferedReader br = new BufferedReader(new FileReader(fileName)))`',
        'Call `br.readLine();` once before the `while` loop to skip the header row.',
        'Wrap `Double.parseDouble(parts[1])` inside `try { ... } catch (NumberFormatException e) { System.out.println("Skipped: " + line); }`.',
      ],
      checks: [
        { id: 'br', label: 'Uses BufferedReader & FileReader', regex: 'BufferedReader[\\s\\S]*FileReader', weight: 2, tip: 'Wrap FileReader inside BufferedReader.' },
        { id: 'catch', label: 'Catches NumberFormatException', regex: 'NumberFormatException', weight: 1, tip: 'Catch bad numbers per line inside the loop.' },
      ],
    },
    understandingCheck: [
      { q: 'Why does `new FileReader(...)` require try-catch or `throws IOException`?', options: ['It is a checked exception — Java forces you to plan for missing files', 'Files are private', 'Only for .csv files', 'Optional warning'], answer: 0 },
      { q: 'What is the advantage of `try (BufferedReader br = ...)` (try-with-resources)?', options: ['It parses CSV automatically', 'Java automatically closes the file stream even if an error happens', 'Faster math', 'Skips header automatically'], answer: 1 },
    ],
    vivaPrompt: 'Explain the difference between catching `IOException` outside the loop vs catching `NumberFormatException` inside the loop.',
  },

  // =========================================================================
  // SESSION 9
  // =========================================================================
  {
    id: 9,
    shortTitle: 'Classes & OOP Core',
    title: 'Session 9: Classes, Encapsulation, static & Validation',
    lectureFile: 'WIX1002_10_Chapter8_Class.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week10/',
    fsktmHighlights: [
      'FSKTM Coders Week 10 (Classes & Objects): Copy vs alias trap (two variables pointing to the SAME heap object!), constructor steppers, accessors (getters) & mutators (setters).',
      'Core methods & tools: overriding equals() and toString(), method/constructor overloading, Wrapper classes (Integer, Double, Boolean), and organising classes into packages.',
    ],
    icon: '🏗️',
    xpReward: 200,
    visualizerId: 'oop-heap',
    lessonCards: [
      {
        title: 'Class = Blueprint, Object = House Built with `new`',
        body: 'In OOP, we protect data with <strong>private</strong> attributes so outside code cannot save invalid values (like 0 nights!). Outside code reads via <strong>getters</strong> and changes safely via <strong>setters</strong> that throw <code>IllegalArgumentException</code>.',
        code: 'public void setNights(int nights) {\n    if (nights < 1 || nights > 14) {\n        throw new IllegalArgumentException("Nights must be between 1 and 14.");\n    }\n    this.nights = nights; // only runs if valid!\n}',
      },
      {
        title: '`this`, `static`, and `toString()`',
        body: '<ul><li><code>this.name = name;</code> distinguishes the object\'s field from the parameter.</li><li><code>static</code> belongs to the WHOLE class (like <code>totalMembers</code> counter in Viva 3 Q2!).</li><li><code>public String toString()</code> controls what prints when you run <code>System.out.println(myObj);</code>!</li></ul>',
      },
    ],
    miniGame: {
      type: 'OOP Detective',
      timePerQ: 20,
      questions: [
        { prompt: 'If `setNights(0)` throws `IllegalArgumentException` BEFORE `this.nights = nights;`, what happens to the old value?', options: ['Becomes 0', 'Becomes -1', 'Stays completely unchanged!', 'Becomes null'], answer: 2, explain: 'Throwing before assigning guarantees bad data NEVER corrupts the object!' },
        { prompt: 'How do you generate `"LM001"`, `"LM002"` from an int counter `totalMembers`?', options: ['String.format("LM%03d", totalMembers)', '"LM" + totalMembers', 'totalMembers.toString()', 'LM00 + totalMembers'], answer: 0, explain: '`%03d` pads the integer with leading zeros to 3 digits!' },
        { prompt: 'Why should `roomCode` have NO setter in Viva 3 Q1?', options: ['Strings cannot have setters', 'So it can only be set once in the constructor and never changed afterward', 'To save memory', 'Private rule'], answer: 1, explain: 'No setter + private field = read-only after construction!' },
      ],
    },
    codingLab: {
      title: 'OOP Builder: StudentCard (Encapsulation + static ID)',
      prompt: 'Build <code>StudentCard</code> with private <code>id</code> (auto <code>UM001</code>, <code>UM002</code> via static counter), private <code>name</code>, private <code>credits</code> (1–22), validating <code>setCredits</code> throwing <code>IllegalArgumentException("Credits must be 1 to 22.")</code>, and <code>toString()</code> returning <code>id + " | " + name + " | " + credits + " cr"</code>.',
      mainClass: 'StudentCardTest',
      stdin: '',
      expectedOutput: 'UM001 | Ali | 18 cr\nUM002 | Mei | 15 cr\nError: Credits must be 1 to 22.\nUM001 | Ali | 18 cr\nTotal: 2',
      userFiles: [
        {
          name: 'StudentCard.java',
          scaffold: `public class StudentCard {\n    private static int count = 0;\n    private String id;\n    private String name;\n    private int credits;\n\n    public StudentCard(String name, int credits) {\n        count++;\n        this.id = String.format("UM%03d", count);\n        this.name = name;\n        setCredits(credits);\n    }\n\n    public static int getCount() { return count; }\n\n    public void setCredits(int credits) {\n        // TODO: throw IllegalArgumentException if credits < 1 || credits > 22\n        this.credits = credits;\n    }\n\n    public String toString() {\n        return id + " | " + name + " | " + credits + " cr";\n    }\n}\n`,
          blank: `public class StudentCard {\n    // Code from zero!\n}\n`,
        },
      ],
      harnessFiles: {
        'StudentCardTest.java': `public class StudentCardTest {\n    public static void main(String[] args) {\n        StudentCard s1 = new StudentCard("Ali", 18);\n        StudentCard s2 = new StudentCard("Mei", 15);\n        System.out.println(s1);\n        System.out.println(s2);\n        try { s1.setCredits(0); } catch (IllegalArgumentException e) { System.out.println("Error: " + e.getMessage()); }\n        System.out.println(s1);\n        System.out.println("Total: " + StudentCard.getCount());\n    }\n}\n`,
      },
      hints: [
        'In `setCredits`: `if (credits < 1 || credits > 22) throw new IllegalArgumentException("Credits must be 1 to 22.");`',
        'Put `this.credits = credits;` AFTER the if-check so invalid values leave it untouched.',
      ],
      checks: [
        { id: 'priv', label: 'Uses private fields', regex: 'private\\s+String', weight: 1, tip: 'Make attributes private for encapsulation.' },
        { id: 'static', label: 'Uses static counter', regex: 'static\\s+int', weight: 1, tip: 'Use a static int counter shared across objects.' },
        { id: 'throw', label: 'Throws IllegalArgumentException', regex: 'throw\\s+new\\s+IllegalArgumentException', weight: 2, tip: 'Validate and throw IllegalArgumentException.' },
      ],
    },
    understandingCheck: [
      { q: 'What is the purpose of calling `setNights(nights)` inside the constructor instead of `this.nights = nights`?', options: ['It reuses the exact same validation logic (no duplicate code!)', 'Constructors cannot assign ints', 'Faster runtime', 'Creates a static field'], answer: 0 },
      { q: 'If `count` were NOT static, what ID would every new StudentCard get?', options: ['UM001 every single time!', 'UM001, UM002, ...', 'UM000', 'Compile error'], answer: 0 },
    ],
    vivaPrompt: 'Explain encapsulation to a non-programmer using `HomestayBooking` — what stops someone from saving `-50` as a rate?',
  },

  // =========================================================================
  // SESSION 10
  // =========================================================================
  {
    id: 10,
    shortTitle: 'Inheritance (extends)',
    title: 'Session 10: Inheritance, super() & @Override',
    lectureFile: 'WIX1002_11_Chapter9_Inheritance.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week11/',
    fsktmHighlights: [
      'FSKTM Coders Week 11 (Inheritance): What IS and IS NOT inherited (private members & constructors are not inherited directly; use super()).',
      'Access modifiers: protected and package-private access, Object root class, instanceof checks, overriding rules, upcasting/downcasting, and Lab 9 (Shape, PersonProfile, Dice games).',
    ],
    icon: '🧬',
    xpReward: 160,
    visualizerId: 'inheritance-chain',
    lessonCards: [
      {
        title: 'IS-A Relationships with `extends`',
        body: 'Inheritance lets a child class reuse a parent class\'s fields and methods. Call <code>super(...)</code> on the FIRST line of the child constructor to initialize the parent part!',
        code: 'public class Rectangle extends Shape {\n    private double w, h;\n    public Rectangle(double w, double h) {\n        super("Rectangle");\n        this.w = w; this.h = h;\n    }\n    @Override\n    public double getArea() { return w * h; }\n}',
      },
    ],
    miniGame: {
      type: 'Inheritance Blitz',
      timePerQ: 20,
      questions: [
        { prompt: 'Where must `super(...)` appear inside a child constructor?', options: ['Last line', 'First line!', 'Anywhere', 'Inside main()'], answer: 1, explain: 'Java must build the Parent half before initializing Child fields.' },
        { prompt: 'What does `@Override` tell the compiler?', options: ['Make this method static', 'Double-check I am truly overriding a parent method signature', 'Hide the method', 'Delete parent'], answer: 1, explain: '@Override catches typos in method names at compile time!' },
        { prompt: 'Which keyword creates a subclass in Java?', options: ['implements', 'inherits', 'extends', 'super'], answer: 2, explain: 'Classes use `extends`; interfaces use `implements`.' },
      ],
    },
    codingLab: {
      title: 'Shape → Rectangle Inheritance Lab',
      prompt: 'Extend <code>Shape</code> in <code>Rectangle.java</code>, call <code>super("Rectangle")</code>, and override <code>getArea()</code>.',
      mainClass: 'ShapeTest',
      stdin: '',
      expectedOutput: 'Rectangle area: 20.00',
      userFiles: [
        {
          name: 'Rectangle.java',
          scaffold: `public class Rectangle extends Shape {\n    private double w, h;\n    public Rectangle(double w, double h) {\n        super("Rectangle");\n        this.w = w;\n        this.h = h;\n    }\n    // TODO: override getArea() to return w * h\n}\n`,
          blank: `public class Rectangle extends Shape {\n    // Code from zero!\n}\n`,
        },
      ],
      harnessFiles: {
        'Shape.java': `public class Shape {\n    private String name;\n    public Shape(String name) { this.name = name; }\n    public String getName() { return name; }\n    public double getArea() { return 0.0; }\n}\n`,
        'ShapeTest.java': `public class ShapeTest {\n    public static void main(String[] args) {\n        Rectangle r = new Rectangle(4, 5);\n        System.out.printf("%s area: %.2f%n", r.getName(), r.getArea());\n    }\n}\n`,
      },
      hints: ['Add `@Override public double getArea() { return w * h; }`'],
      checks: [
        { id: 'ext', label: 'Uses extends Shape', regex: 'extends\\s+Shape', weight: 1, tip: 'Extend the Shape parent class.' },
        { id: 'ovr', label: 'Uses @Override', regex: '@Override', weight: 1, tip: 'Annotate getArea() with @Override.' },
      ],
    },
    understandingCheck: [
      { q: 'Does a child class directly access a parent\'s `private` fields?', options: ['No — it uses the parent\'s public/protected getters or methods', 'Yes always', 'Only in main', 'Only static fields'], answer: 0 },
      { q: 'Why do we call `super(...)` in a child constructor?', options: ['To initialize the inherited parent part of the object first', 'To delete parent fields', 'To print output', 'To make it static'], answer: 0 },
    ],
    vivaPrompt: 'Explain the difference between Inheritance ("IS-A") and Composition ("HAS-A" like `Van` has `ArrayList<Parcel>` in Viva 3 Q4).',
  },

  // =========================================================================
  // SESSION 11
  // =========================================================================
  {
    id: 11,
    shortTitle: 'Polymorphism & Interfaces',
    title: 'Session 11: Polymorphism, Abstract Classes & Interfaces',
    lectureFile: 'WIX1002_12_Chapter10_Polymorphism.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/lectures/week12/',
    fsktmHighlights: [
      'FSKTM Coders Week 12 (Polymorphism): Late binding (dynamic dispatch for instance methods) vs early binding (static/private/final).',
      'Safe downcasting with instanceof, clone & copy constructors, abstract classes, interfaces, Comparable for sorting, and inner / static nested / local / anonymous classes.',
      'Practice tie-in: Tutorial 10 (DiscountPolicy, Interest accounts, Comparable) & Lab 10 (Employee salaries, MessageEncoder ciphers, Searchable appointments).',
    ],
    icon: '🎭',
    xpReward: 170,
    visualizerId: 'polymorphism-dispatch',
    lessonCards: [
      {
        title: 'One Interface, Many Forms',
        body: 'An <strong>interface</strong> is a contract (e.g., <code>Payable</code> says "every implementer MUST have <code>double calculatePay()</code>"). You can store different classes in one <code>Payable[]</code> array and Java automatically calls each object\'s own version at runtime!',
        code: 'Payable[] team = { new Staff(3500), new Contractor(80, 30) };\nfor (Payable p : team) {\n    System.out.printf("RM%.2f%n", p.calculatePay());\n}',
      },
    ],
    miniGame: {
      type: 'Polymorphism Dispatch Quiz',
      timePerQ: 20,
      questions: [
        { prompt: 'Which keyword does a class use to promise it fulfills an `interface`?', options: ['extends', 'implements', 'uses', 'overrides'], answer: 1, explain: 'Classes `implements` interfaces and `extends` parent classes.' },
        { prompt: 'Can you run `new Payable()` directly if `Payable` is an interface?', options: ['Yes', 'No — you must instantiate a concrete class implementing it', 'Only with static', 'Only inside try-catch'], answer: 1, explain: 'Interfaces are contracts without complete implementations.' },
        { prompt: 'When `Payable p = new Staff(3500); p.calculatePay();` runs, which method executes?', options: ['Interface default', 'Staff\'s calculatePay() (dynamic dispatch!)', 'None', 'Compile error'], answer: 1, explain: 'Java checks the ACTUAL object in the Heap at runtime.' },
      ],
    },
    codingLab: {
      title: 'Payable Interface Lab',
      prompt: 'Implement <code>Payable</code> in <code>Contractor.java</code> so <code>calculatePay()</code> returns <code>hours * rate</code>.',
      mainClass: 'PayTest',
      stdin: '',
      expectedOutput: 'Staff: RM3500.00\nContractor: RM2400.00',
      userFiles: [
        {
          name: 'Contractor.java',
          scaffold: `public class Contractor implements Payable {\n    private int hours;\n    private double rate;\n    public Contractor(int hours, double rate) {\n        this.hours = hours;\n        this.rate = rate;\n    }\n    // TODO: implement calculatePay()\n}\n`,
          blank: `public class Contractor implements Payable {\n    // Code from zero!\n}\n`,
        },
      ],
      harnessFiles: {
        'Payable.java': `public interface Payable {\n    double calculatePay();\n}\n`,
        'Staff.java': `public class Staff implements Payable {\n    private double salary;\n    public Staff(double salary) { this.salary = salary; }\n    public double calculatePay() { return salary; }\n}\n`,
        'PayTest.java': `public class PayTest {\n    public static void main(String[] args) {\n        Payable[] list = { new Staff(3500), new Contractor(80, 30) };\n        System.out.printf("Staff: RM%.2f%n", list[0].calculatePay());\n        System.out.printf("Contractor: RM%.2f%n", list[1].calculatePay());\n    }\n}\n`,
      },
      hints: ['Add `@Override public double calculatePay() { return hours * rate; }`'],
      checks: [
        { id: 'impl', label: 'Implements Payable', regex: 'implements\\s+Payable', weight: 1, tip: 'Declare implements Payable.' },
      ],
    },
    understandingCheck: [
      { q: 'Why is polymorphism useful when adding a new employee type later?', options: ['Existing loops over `Payable[]` work without changing a single line!', 'It makes arrays shorter', 'Removes need for constructors', 'Avoids semicolons'], answer: 0 },
      { q: 'Which one can a Java class do multiple of: `extends` or `implements`?', options: ['implements (many interfaces!)', 'extends (many parent classes)', 'Both', 'Neither'], answer: 0 },
    ],
    vivaPrompt: 'Explain dynamic dispatch: how does Java decide which `calculatePay()` to run inside `for (Payable p : list)`?',
  },

  // =========================================================================
  // SESSION 12: VIVA 3 SET C BOSS ARENA (ALL 6 REAL QUESTIONS!)
  // =========================================================================
  {
    id: 12,
    shortTitle: 'Viva 3 Set C Boss Arena',
    title: 'Session 12: Viva 3 — Set C Boss Arena (6/6 Real Challenges)',
    lectureFile: 'Viva3_Set_C.pdf',
    fsktmUrl: 'https://fsktmcoders.github.io/wix1002/',
    fsktmHighlights: [
      'Cross-reference with FSKTM Coders WIX1002 Weeks 9–13: File I/O, Classes & Objects, Exception Handling (try-with-resources & IllegalArgumentException), and Lab/Tutorial GitHub repos.',
      'Official FSKTM Coders approach: trace your code, check edge cases first, and explain every class and method out loud for your viva defense.',
    ],
    icon: '🏆',
    xpReward: 600,
    visualizerId: 'viva3-blueprint',
    isBossArena: true,
    lessonCards: [
      {
        title: 'You Are Ready for Viva 3 Set C!',
        body: 'Every single Boss Challenge below uses the <strong>exact official test program and exact sample output</strong> from <code>Viva3_Set_C.pdf</code>. Switch between Q1–Q6 in the <strong>Code Lab</strong> tab! Clear all 6 with a real Java compile & run to unlock the <strong>Viva 3 Grandmaster</strong> crown.',
      },
      {
        title: 'Top 3 Viva 3 Pitfalls to Watch Out For',
        body: '<ul><li><strong>Q1:</strong> Throw <code>IllegalArgumentException</code> BEFORE assigning so invalid setters keep old values.</li><li><strong>Q3:</strong> Check duplicate team name (case-insensitive) BEFORE checking if league is full, and write Selection Sort yourself (no <code>Collections.sort</code>).</li><li><strong>Q4:</strong> When moving parcels from <code>this.parcels</code> to <code>other</code>, collect kept parcels OR remove carefully (never mutate a list inside a for-each loop!).</li></ul>',
      },
    ],
    miniGame: {
      type: 'Viva 3 Examiner Rapid-Fire',
      timePerQ: 22,
      questions: [
        { prompt: 'Q1 HomestayBooking: What should `getFreeNights()` return for 14 nights?', options: ['1', '2 (14 / 7 = 2)', '0', '3'], answer: 1, explain: 'Integer division: `nights / 7` gives 1 for 7–13 nights and 2 for 14 nights!' },
        { prompt: 'Q2 LibraryMember: What must `borrowBook()` check FIRST?', options: ['Loan limit (MAX_BOOKS)', 'Unpaid fine > FINE_LIMIT', 'Member name', 'Member ID'], answer: 1, explain: 'PDF rule: Check unpaid fine > FINE_LIMIT BEFORE the loan limit.' },
        { prompt: 'Q3 FutsalLeague: When sorting two teams with equal points, who comes first?', options: ['Alphabetical name', 'Higher goal difference (GD)', 'More matches played', 'Random'], answer: 1, explain: 'Primary key: points (desc). Tie-breaker: goalDiff (desc).' },
        { prompt: 'Q4 Parcel Delivery: During `vanA.transferTo(vanB)`, if parcel 2 is too heavy, what happens to parcel 3?', options: ['Stop transferring immediately', 'Keep parcel 2 in vanA, and STILL try parcel 3!', 'Delete parcel 2', 'Put parcel 2 in both vans'], answer: 1, explain: 'Try every parcel in order; skip ones that do not fit.' },
        { prompt: 'Q6 ParkingLot: When a car leaves, what check comes FIRST?', options: ['Hours >= 1', 'Whether the plate is actually parked here', 'Fee calculation', 'Free slots'], answer: 1, explain: 'Check `findSlot(plate) == -1` BEFORE checking `hours < 1`.' },
      ],
    },
    bosses: [
      {
        id: 'q1',
        label: 'Q1: Homestay',
        title: "Q1: Mak Teh's Homestay (HomestayBooking)",
        prompt: 'Design <code>HomestayBooking</code> with private attributes (<code>roomCode</code>, <code>guestName</code>, <code>nights</code>, <code>ratePerNight</code>). Throw <code>IllegalArgumentException</code> with the exact messages on bad input, leaving old values unchanged. <code>roomCode</code> must be 4 chars starting with <code>H</code> (no setter!). 1 free night per full 7 nights.',
        mainClass: 'HomestayTest',
        stdin: '',
        flexibleSpaces: false,
        expectedOutput: `=== Mak Teh's Homestay ===
[H101] Farah | 3 night(s) x RM120.00 | Free: 0 | Total: RM360.00
[H205] Kumar | 7 night(s) x RM95.50 | Free: 1 | Total: RM573.00

Farah extends her stay to 14 nights.
[H101] Farah | 14 night(s) x RM120.00 | Free: 2 | Total: RM1440.00

Mak Teh changes the rate for room H205.
New rate: RM110.0
[H205] Kumar | 7 night(s) x RM110.00 | Free: 1 | Total: RM660.00

=== Testing invalid values ===
Error: Nights must be between 1 and 14.
Error: Rate per night must be positive.
Error: Guest name cannot be empty.
Error: Invalid room code: A101

Final bookings (unchanged after errors):
[H101] Farah | 14 night(s) x RM120.00 | Free: 2 | Total: RM1440.00
[H205] Kumar | 7 night(s) x RM110.00 | Free: 1 | Total: RM660.00`,
        userFiles: [
          {
            name: 'HomestayBooking.java',
            scaffold: `public class HomestayBooking {\n    private String roomCode;\n    private String guestName;\n    private int nights;\n    private double ratePerNight;\n\n    public HomestayBooking(String roomCode, String guestName, int nights, double ratePerNight) {\n        if (roomCode == null || roomCode.length() != 4 || roomCode.charAt(0) != 'H') {\n            throw new IllegalArgumentException("Invalid room code: " + roomCode);\n        }\n        this.roomCode = roomCode;\n        setGuestName(guestName);\n        setNights(nights);\n        setRatePerNight(ratePerNight);\n    }\n\n    public String getRoomCode() { return roomCode; }\n    public String getGuestName() { return guestName; }\n    public int getNights() { return nights; }\n    public double getRatePerNight() { return ratePerNight; }\n\n    public void setGuestName(String guestName) {\n        // TODO: null or blank -> throw "Guest name cannot be empty."\n        this.guestName = guestName;\n    }\n\n    public void setNights(int nights) {\n        // TODO: <1 or >14 -> throw "Nights must be between 1 and 14."\n        this.nights = nights;\n    }\n\n    public void setRatePerNight(double ratePerNight) {\n        // TODO: <=0 -> throw "Rate per night must be positive."\n        this.ratePerNight = ratePerNight;\n    }\n\n    public int getFreeNights() {\n        // TODO: 1 for every full 7 nights\n        return 0;\n    }\n\n    public double getTotalCost() {\n        // TODO: paid nights * ratePerNight\n        return 0.0;\n    }\n\n    @Override\n    public String toString() {\n        return String.format("[%s] %s | %d night(s) x RM%.2f | Free: %d | Total: RM%.2f",\n                roomCode, guestName, nights, ratePerNight, getFreeNights(), getTotalCost());\n    }\n}\n`,
            blank: `public class HomestayBooking {\n    // Write the entire HomestayBooking class from zero!\n}\n`,
          },
        ],
        harnessFiles: {
          'HomestayTest.java': `public class HomestayTest {\n    public static void main(String[] args) {\n        System.out.println("=== Mak Teh's Homestay ===");\n        HomestayBooking h1 = new HomestayBooking("H101", "Farah", 3, 120.00);\n        HomestayBooking h2 = new HomestayBooking("H205", "Kumar", 7, 95.50);\n        System.out.println(h1);\n        System.out.println(h2);\n        System.out.println("\\nFarah extends her stay to 14 nights.");\n        h1.setNights(14);\n        System.out.println(h1);\n        System.out.println("\\nMak Teh changes the rate for room H205.");\n        h2.setRatePerNight(110.00);\n        System.out.println("New rate: RM" + h2.getRatePerNight());\n        System.out.println(h2);\n        System.out.println("\\n=== Testing invalid values ===");\n        try {\n            h1.setNights(0);\n        } catch (IllegalArgumentException e) {\n            System.out.println("Error: " + e.getMessage());\n        }\n        try {\n            h2.setRatePerNight(-50);\n        } catch (IllegalArgumentException e) {\n            System.out.println("Error: " + e.getMessage());\n        }\n        try {\n            h2.setGuestName(" ");\n        } catch (IllegalArgumentException e) {\n            System.out.println("Error: " + e.getMessage());\n        }\n        try {\n            HomestayBooking h3 = new HomestayBooking("A101", "Li Ting", 2, 80.00);\n            System.out.println(h3);\n        } catch (IllegalArgumentException e) {\n            System.out.println("Error: " + e.getMessage());\n        }\n        System.out.println("\\nFinal bookings (unchanged after errors):");\n        System.out.println(h1);\n        System.out.println(h2);\n    }\n}\n`,
        },
        hints: [
          'Check blank name with `if (guestName == null || guestName.trim().isEmpty())` (or `.isBlank()`).',
          '`getFreeNights()` is simply `return nights / 7;` and `getTotalCost()` is `return (nights - getFreeNights()) * ratePerNight;`.',
          'Never leave a `setRoomCode` method — roomCode is read-only after construction!',
        ],
        checks: [
          { id: 'priv', label: 'Uses private fields', regex: 'private\\s+String\\s+roomCode', weight: 1, tip: 'Declare attributes private.' },
          { id: 'throw', label: 'Throws IllegalArgumentException', regex: 'throw\\s+new\\s+IllegalArgumentException', weight: 2, tip: 'Throw IllegalArgumentException on bad values.' },
          { id: 'no-set-room', label: 'No setRoomCode setter', regex: 'setRoomCode\\s*\\(', mustMatch: false, weight: 1, tip: 'roomCode must NOT have a setter.' },
        ],
      },
      {
        id: 'q2',
        label: 'Q2: Library',
        title: 'Q2: Campus Library Membership (LibraryMember)',
        prompt: 'Implement <code>LibraryMember</code> with <code>public static final int MAX_BOOKS = 3</code>, <code>FINE_LIMIT = 5.00</code>, <code>private static int totalMembers</code>, auto IDs <code>LM001</code>, <code>LM002</code>, static <code>calculateFine(int daysLate)</code>, <code>borrowBook()</code>, <code>returnBook(int)</code>, <code>payFine(double)</code>, and <code>toString()</code>.',
        mainClass: 'LibraryTest',
        stdin: '',
        flexibleSpaces: false,
        expectedOutput: `Members so far: 0
Maximum books per member: 3

=== Fine table (static method, no member needed) ===
0 day(s) late: RM0.00
1 day(s) late: RM0.20
7 day(s) late: RM1.40
8 day(s) late: RM1.90
14 day(s) late: RM4.90

=== Registering members ===
Members so far: 2

=== Borrowing ===
LM001: Book borrowed. Books on loan: 1
LM001: Book borrowed. Books on loan: 2
LM001: Book borrowed. Books on loan: 3
LM001: Cannot borrow. Limit of 3 books reached.
LM002: Book borrowed. Books on loan: 1

=== Returning ===
LM001: Book returned. Fine RM2.90. Unpaid fine: RM2.90
LM001: Book returned. Fine RM4.90. Unpaid fine: RM7.80
LM002: Book returned. Fine RM0.00. Unpaid fine: RM0.00
LM002: No book to return.

=== Fines ===
LM001: Cannot borrow. Unpaid fine is RM7.80.
LM001: Payment must be positive.
LM001: Payment rejected. Unpaid fine is only RM7.80.
LM001: Paid RM3.00. Unpaid fine: RM4.80
LM001: Book borrowed. Books on loan: 2

=== End of day summary ===
LM001 (Amir) - Books: 2, Fine: RM4.80
LM002 (Siew Ling) - Books: 0, Fine: RM0.00
Total members: 2`,
        userFiles: [
          {
            name: 'LibraryMember.java',
            scaffold: `public class LibraryMember {\n    public static final int MAX_BOOKS = 3;\n    public static final double FINE_LIMIT = 5.00;\n    private static int totalMembers = 0;\n\n    private String memberId;\n    private String name;\n    private int booksBorrowed;\n    private double unpaidFine;\n\n    public LibraryMember(String name) {\n        totalMembers++;\n        this.memberId = String.format("LM%03d", totalMembers);\n        this.name = name;\n        this.booksBorrowed = 0;\n        this.unpaidFine = 0.0;\n    }\n\n    public static int getTotalMembers() { return totalMembers; }\n\n    public static double calculateFine(int daysLate) {\n        // TODO: <=0 -> 0.0; <=7 -> daysLate*0.20; else 7*0.20 + (daysLate-7)*0.50\n        return 0.0;\n    }\n\n    public String getMemberId() { return memberId; }\n    public String getName() { return name; }\n    public int getBooksBorrowed() { return booksBorrowed; }\n    public double getUnpaidFine() { return unpaidFine; }\n\n    public void borrowBook() {\n        // TODO: check unpaidFine > FINE_LIMIT FIRST, then booksBorrowed >= MAX_BOOKS\n    }\n\n    public void returnBook(int daysLate) {\n        // TODO: if booksBorrowed == 0 print "<id>: No book to return."\n        // else decrement, add fine, printf status\n    }\n\n    public void payFine(double amount) {\n        // TODO: <=0 -> Payment must be positive.\n        // > unpaidFine -> Payment rejected. Unpaid fine is only RM...\n        // else reduce and print Paid RM...\n    }\n\n    @Override\n    public String toString() {\n        return String.format("%s (%s) - Books: %d, Fine: RM%.2f", memberId, name, booksBorrowed, unpaidFine);\n    }\n}\n`,
            blank: `public class LibraryMember {\n    // Write LibraryMember from zero!\n}\n`,
          },
        ],
        harnessFiles: {
          'LibraryTest.java': `public class LibraryTest {\n    public static void main(String[] args) {\n        System.out.println("Members so far: " + LibraryMember.getTotalMembers());\n        System.out.println("Maximum books per member: " + LibraryMember.MAX_BOOKS);\n        System.out.println("\\n=== Fine table (static method, no member needed) ===");\n        int[] days = {0, 1, 7, 8, 14};\n        for (int d : days) {\n            System.out.printf("%d day(s) late: RM%.2f%n", d, LibraryMember.calculateFine(d));\n        }\n        System.out.println("\\n=== Registering members ===");\n        LibraryMember amir = new LibraryMember("Amir");\n        LibraryMember siewLing = new LibraryMember("Siew Ling");\n        System.out.println("Members so far: " + LibraryMember.getTotalMembers());\n        System.out.println("\\n=== Borrowing ===");\n        amir.borrowBook();\n        amir.borrowBook();\n        amir.borrowBook();\n        amir.borrowBook();\n        siewLing.borrowBook();\n        System.out.println("\\n=== Returning ===");\n        amir.returnBook(10);\n        amir.returnBook(14);\n        siewLing.returnBook(0);\n        siewLing.returnBook(3);\n        System.out.println("\\n=== Fines ===");\n        amir.borrowBook();\n        amir.payFine(-2.00);\n        amir.payFine(20.00);\n        amir.payFine(3.00);\n        amir.borrowBook();\n        System.out.println("\\n=== End of day summary ===");\n        System.out.println(amir);\n        System.out.println(siewLing);\n        System.out.println("Total members: " + LibraryMember.getTotalMembers());\n    }\n}\n`,
        },
        hints: [
          'Check `if (unpaidFine > FINE_LIMIT)` FIRST in `borrowBook()`.',
          'Exact return message: `System.out.printf("%s: Book returned. Fine RM%.2f. Unpaid fine: RM%.2f%n", memberId, fine, unpaidFine);`',
          'Exact pay messages: `Payment must be positive.`, `Payment rejected. Unpaid fine is only RM%.2f.`, `Paid RM%.2f. Unpaid fine: RM%.2f`.',
        ],
        checks: [
          { id: 'const', label: 'Defines MAX_BOOKS & FINE_LIMIT constants', regex: 'public\\s+static\\s+final', weight: 1, tip: 'Use public static final for MAX_BOOKS and FINE_LIMIT.' },
          { id: 'counter', label: 'Uses private static totalMembers', regex: 'private\\s+static\\s+int\\s+totalMembers', weight: 1, tip: 'Keep totalMembers private static int.' },
        ],
      },
      {
        id: 'q3',
        label: 'Q3: Futsal',
        title: 'Q3: Campus Futsal League (Team + FutsalLeague)',
        prompt: 'Build <code>Team</code> and <code>FutsalLeague</code> (using <code>ArrayList&lt;Team&gt;</code>). Check duplicate team name (case-insensitive) BEFORE league full. Reject missing teams or self-matches. Sort by points (desc), then goalDiff (desc) using <strong>manual Selection Sort loops</strong> (NO <code>Collections.sort</code>!).',
        mainClass: 'LeagueTest',
        stdin: '',
        flexibleSpaces: true,
        expectedOutput: `=== Registration ===
KK5 Tigers registered.
FSKTM United registered.
Engine Rovers registered.
kk5 tigers is already registered.
Medic City registered.
League is full. Law Lions cannot join.

=== Match results ===
KK5 Tigers 2 - 2 FSKTM United
Engine Rovers 1 - 4 Medic City
FSKTM United 5 - 0 Engine Rovers
Medic City 1 - 3 KK5 Tigers
Match rejected: Law Lions not found.
Match rejected: a team cannot play itself.

=== Searching ===
Found: Medic City with 3 points
Law Lions is not in this league.

=== Before sorting ===
--- Campus Futsal League (4/4 teams) ---
Team Played GD Points
KK5 Tigers 2 2 4
FSKTM United 2 5 4
Engine Rovers 2 -8 0
Medic City 2 1 3

=== After sorting ===
--- Campus Futsal League (4/4 teams) ---
Team Played GD Points
FSKTM United 2 5 4
KK5 Tigers 2 2 4
Medic City 2 1 3
Engine Rovers 2 -8 0`,
        userFiles: [
          {
            name: 'Team.java',
            scaffold: `public class Team {\n    private String name;\n    private int played;\n    private int points;\n    private int goalDiff;\n\n    public Team(String name) {\n        this.name = name;\n        this.played = 0;\n        this.points = 0;\n        this.goalDiff = 0;\n    }\n\n    public String getName() { return name; }\n    public int getPlayed() { return played; }\n    public int getPoints() { return points; }\n    public int getGoalDiff() { return goalDiff; }\n\n    public void addResult(int scored, int conceded) {\n        played++;\n        goalDiff += (scored - conceded);\n        if (scored > conceded) points += 3;\n        else if (scored == conceded) points += 1;\n    }\n\n    @Override\n    public String toString() {\n        return String.format("%-16s %6d %6d %6d", name, played, goalDiff, points);\n    }\n}\n`,
            blank: `public class Team {\n    // Write Team from zero!\n}\n`,
          },
          {
            name: 'FutsalLeague.java',
            scaffold: `import java.util.ArrayList;\n\npublic class FutsalLeague {\n    private String leagueName;\n    private int maxTeams;\n    private ArrayList<Team> teams;\n\n    public FutsalLeague(String leagueName, int maxTeams) {\n        this.leagueName = leagueName;\n        this.maxTeams = maxTeams;\n        this.teams = new ArrayList<>();\n    }\n\n    public Team findTeam(String name) {\n        for (Team t : teams) {\n            if (t.getName().equalsIgnoreCase(name)) return t;\n        }\n        return null;\n    }\n\n    public void addTeam(Team t) {\n        // TODO: check duplicate FIRST, then teams.size() >= maxTeams\n    }\n\n    public boolean recordMatch(String teamA, int goalsA, String teamB, int goalsB) {\n        // TODO: check teamA not found, teamB not found, teamA.equalsIgnoreCase(teamB)\n        // update both teams, print result, return true\n        return false;\n    }\n\n    public void sortTable() {\n        // TODO: write manual Selection Sort (NO Collections.sort!)\n    }\n\n    public void displayTable() {\n        System.out.printf("--- %s (%d/%d teams) ---%n", leagueName, teams.size(), maxTeams);\n        System.out.printf("%-16s %6s %6s %6s%n", "Team", "Played", "GD", "Points");\n        for (Team t : teams) System.out.println(t);\n    }\n}\n`,
            blank: `import java.util.ArrayList;\n\npublic class FutsalLeague {\n    // Write FutsalLeague from zero!\n}\n`,
          },
        ],
        harnessFiles: {
          'LeagueTest.java': `public class LeagueTest {\n    public static void main(String[] args) {\n        FutsalLeague league = new FutsalLeague("Campus Futsal League", 4);\n        System.out.println("=== Registration ===");\n        league.addTeam(new Team("KK5 Tigers"));\n        league.addTeam(new Team("FSKTM United"));\n        league.addTeam(new Team("Engine Rovers"));\n        league.addTeam(new Team("kk5 tigers"));\n        league.addTeam(new Team("Medic City"));\n        league.addTeam(new Team("Law Lions"));\n        System.out.println("\\n=== Match results ===");\n        league.recordMatch("KK5 Tigers", 2, "FSKTM United", 2);\n        league.recordMatch("Engine Rovers", 1, "Medic City", 4);\n        league.recordMatch("FSKTM United", 5, "Engine Rovers", 0);\n        league.recordMatch("Medic City", 1, "KK5 Tigers", 3);\n        league.recordMatch("Law Lions", 2, "Medic City", 0);\n        league.recordMatch("Medic City", 1, "Medic City", 1);\n        System.out.println("\\n=== Searching ===");\n        Team found = league.findTeam("medic city");\n        if (found != null) {\n            System.out.println("Found: " + found.getName() + " with " + found.getPoints() + " points");\n        }\n        if (league.findTeam("Law Lions") == null) {\n            System.out.println("Law Lions is not in this league.");\n        }\n        System.out.println("\\n=== Before sorting ===");\n        league.displayTable();\n        System.out.println("\\n=== After sorting ===");\n        league.sortTable();\n        league.displayTable();\n    }\n}\n`,
        },
        hints: [
          'In `sortTable()`: `if (tj.getPoints() > tb.getPoints() || (tj.getPoints() == tb.getPoints() && tj.getGoalDiff() > tb.getGoalDiff())) best = j;`',
          'Remember `findTeam` prints NOTHING — it just returns the `Team` or `null`.',
        ],
        checks: [
          { id: 'no-csort', label: 'Does NOT use Collections.sort', regex: 'Collections\\.sort', mustMatch: false, weight: 2, tip: 'Write selection sort yourself with loops!' },
          { id: 'arraylist', label: 'Uses ArrayList<Team>', regex: 'ArrayList<Team>', weight: 1, tip: 'Store teams in ArrayList<Team>.' },
        ],
      },
      {
        id: 'q4',
        label: 'Q4: Delivery',
        title: 'Q4: Parcel Delivery Vans (Receiver + Parcel + Van)',
        prompt: 'Model 3 collaborating classes: <code>Receiver</code>, <code>Parcel</code> (has a Receiver), and <code>Van</code> (has <code>ArrayList&lt;Parcel&gt;</code>). During <code>transferTo(Van other)</code>, try parcels in order: move each parcel that fits using <code>other.loadParcel(p)</code>, keep ones that do not fit, and never duplicate a parcel in both vans!',
        mainClass: 'DeliveryTest',
        stdin: '',
        flexibleSpaces: true,
        expectedOutput: `=== Loading the vans ===
VAN-A: MY101 loaded.
VAN-A: MY102 loaded.
VAN-A: no space for MY104.
VAN-A: MY105 loaded.
VAN-B: MY103 loaded.
VAN-B: MY104 loaded.

--- VAN-A ---
MY101 Hana Bangsar 12.5 kg
MY102 Jason Petaling Jaya 30.0 kg
MY105 Jason Petaling Jaya 5.5 kg
Load: 48.0 / 50.0 kg
--- VAN-B ---
MY103 Devi Shah Alam 8.0 kg
MY104 Hana Bangsar 25.0 kg
Load: 33.0 / 60.0 kg

=== VAN-A breaks down, move its parcels to VAN-B ===
VAN-B: MY101 loaded.
VAN-B: no space for MY102.
VAN-B: MY105 loaded.
2 parcel(s) moved from VAN-A to VAN-B.
Parcels still in VAN-A: 1

--- VAN-A ---
MY102 Jason Petaling Jaya 30.0 kg
Load: 30.0 / 50.0 kg
--- VAN-B ---
MY103 Devi Shah Alam 8.0 kg
MY104 Hana Bangsar 25.0 kg
MY101 Hana Bangsar 12.5 kg
MY105 Jason Petaling Jaya 5.5 kg
Load: 51.0 / 60.0 kg`,
        userFiles: [
          {
            name: 'Receiver.java',
            scaffold: `public class Receiver {\n    private String name;\n    private String area;\n    public Receiver(String name, String area) {\n        this.name = name;\n        this.area = area;\n    }\n    public String getName() { return name; }\n    public String getArea() { return area; }\n}\n`,
            blank: `public class Receiver {\n    // Write Receiver from zero!\n}\n`,
          },
          {
            name: 'Parcel.java',
            scaffold: `public class Parcel {\n    private String trackingNo;\n    private double weight;\n    private Receiver receiver;\n\n    public Parcel(String trackingNo, double weight, Receiver receiver) {\n        this.trackingNo = trackingNo;\n        this.weight = weight;\n        this.receiver = receiver;\n    }\n\n    public String getTrackingNo() { return trackingNo; }\n    public double getWeight() { return weight; }\n    public Receiver getReceiver() { return receiver; }\n\n    @Override\n    public String toString() {\n        return String.format("%-6s %-10s %-14s %5.1f kg",\n                trackingNo, receiver.getName(), receiver.getArea(), weight);\n    }\n}\n`,
            blank: `public class Parcel {\n    // Write Parcel from zero!\n}\n`,
          },
          {
            name: 'Van.java',
            scaffold: `import java.util.ArrayList;\n\npublic class Van {\n    private String plateNo;\n    private double maxLoad;\n    private ArrayList<Parcel> parcels;\n\n    public Van(String plateNo, double maxLoad) {\n        this.plateNo = plateNo;\n        this.maxLoad = maxLoad;\n        this.parcels = new ArrayList<>();\n    }\n\n    public String getPlateNo() { return plateNo; }\n    public int getParcelCount() { return parcels.size(); }\n\n    public double getCurrentLoad() {\n        double total = 0.0;\n        for (Parcel p : parcels) total += p.getWeight();\n        return total;\n    }\n\n    public boolean loadParcel(Parcel p) {\n        // TODO: check getCurrentLoad() + p.getWeight() <= maxLoad\n        return false;\n    }\n\n    public void transferTo(Van other) {\n        // TODO: safely move parcels that fit into other, keeping ones that don't!\n        // Hint: build ArrayList<Parcel> remaining = new ArrayList<>();\n    }\n\n    public void printManifest() {\n        System.out.println("--- " + plateNo + " ---");\n        if (parcels.isEmpty()) {\n            System.out.println("(empty)");\n        } else {\n            for (Parcel p : parcels) System.out.println(p);\n        }\n        System.out.printf("Load: %.1f / %.1f kg%n", getCurrentLoad(), maxLoad);\n    }\n}\n`,
            blank: `import java.util.ArrayList;\n\npublic class Van {\n    // Write Van from zero!\n}\n`,
          },
        ],
        harnessFiles: {
          'DeliveryTest.java': `public class DeliveryTest {\n    public static void main(String[] args) {\n        Receiver hana = new Receiver("Hana", "Bangsar");\n        Receiver jason = new Receiver("Jason", "Petaling Jaya");\n        Receiver devi = new Receiver("Devi", "Shah Alam");\n        Parcel p1 = new Parcel("MY101", 12.5, hana);\n        Parcel p2 = new Parcel("MY102", 30.0, jason);\n        Parcel p3 = new Parcel("MY103", 8.0, devi);\n        Parcel p4 = new Parcel("MY104", 25.0, hana);\n        Parcel p5 = new Parcel("MY105", 5.5, jason);\n        Van vanA = new Van("VAN-A", 50.0);\n        Van vanB = new Van("VAN-B", 60.0);\n        System.out.println("=== Loading the vans ===");\n        vanA.loadParcel(p1);\n        vanA.loadParcel(p2);\n        vanA.loadParcel(p4);\n        vanA.loadParcel(p5);\n        vanB.loadParcel(p3);\n        vanB.loadParcel(p4);\n        System.out.println();\n        vanA.printManifest();\n        vanB.printManifest();\n        System.out.println("\\n=== VAN-A breaks down, move its parcels to VAN-B ===");\n        vanA.transferTo(vanB);\n        System.out.println("Parcels still in VAN-A: " + vanA.getParcelCount());\n        System.out.println();\n        vanA.printManifest();\n        vanB.printManifest();\n    }\n}\n`,
        },
        hints: [
          'Safest `transferTo(Van other)` pattern: create `ArrayList<Parcel> remaining = new ArrayList<>();`, loop through `parcels`, if `other.loadParcel(p)` then `moved++`, else `remaining.add(p)`. Finally `parcels = remaining;`!',
        ],
        checks: [
          { id: 'comp', label: 'Uses ArrayList<Parcel>', regex: 'ArrayList<Parcel>', weight: 1, tip: 'Store parcels inside ArrayList<Parcel>.' },
          { id: 'reuse', label: 'Reuses other.loadParcel', regex: 'other\\.loadParcel\\(', weight: 1, tip: 'Reuse loadParcel inside transferTo!' },
        ],
      },
      {
        id: 'q5',
        label: 'Q5: Weather',
        title: 'Q5: Monsoon Rainfall Report (RainRecord + WeatherLog)',
        prompt: 'Read <code>rainfall.txt</code> (pre-loaded in the runner!) using <code>BufferedReader</code> with <code>FileReader</code>. Skip the header line, handle missing files cleanly, skip bad numeric lines cleanly, and implement average temp, wettest record, heavy rain count, and case-insensitive state report.',
        mainClass: 'WeatherTest',
        stdin: '',
        flexibleSpaces: true,
        supportFiles: {
          'rainfall.txt': `Date,Station,State,RainfallMm,TempC\n2026-11-01,Subang,Selangor,42.5,31.2\n2026-11-01,Kuching,Sarawak,88.0,29.5\n2026-11-01,Kota Bharu,Kelantan,120.4,27.8\n2026-11-02,Subang,Selangor,0.0,33.6\n2026-11-02,Kuching,Sarawak,error,28.9\n2026-11-02,Kota Bharu,Kelantan,156.2,26.4\n2026-11-03,Sepang,Selangor,15.5,32.3\n2026-11-03,Kuching,Sarawak,61.3,30.1\n`,
        },
        expectedOutput: `=== Testing a missing file ===
Cannot read file: no_such_file.txt

=== Monsoon Rainfall Report ===
Skipped bad line: 2026-11-02,Kuching,Sarawak,error,28.9
7 records loaded from rainfall.txt.
2026-11-01 Subang Selangor 42.5 mm 31.2 C
2026-11-01 Kuching Sarawak 88.0 mm 29.5 C
2026-11-01 Kota Bharu Kelantan 120.4 mm 27.8 C
2026-11-02 Subang Selangor 0.0 mm 33.6 C
2026-11-02 Kota Bharu Kelantan 156.2 mm 26.4 C
2026-11-03 Sepang Selangor 15.5 mm 32.3 C
2026-11-03 Kuching Sarawak 61.3 mm 30.1 C

Average temperature: 30.13 C
Wettest record: Kota Bharu on 2026-11-02 (156.2 mm)
Records above 60 mm: 4

Records for Selangor:
  2026-11-01 Subang Selangor 42.5 mm 31.2 C
  2026-11-02 Subang Selangor 0.0 mm 33.6 C
  2026-11-03 Sepang Selangor 15.5 mm 32.3 C
  Total rainfall: 58.0 mm
Records for sarawak:
  2026-11-01 Kuching Sarawak 88.0 mm 29.5 C
  2026-11-03 Kuching Sarawak 61.3 mm 30.1 C
  Total rainfall: 149.3 mm
Records for Johor:
  No records found.`,
        userFiles: [
          {
            name: 'RainRecord.java',
            scaffold: `public class RainRecord {\n    private String date;\n    private String station;\n    private String state;\n    private double rainfallMm;\n    private double tempC;\n\n    public RainRecord(String date, String station, String state, double rainfallMm, double tempC) {\n        this.date = date;\n        this.station = station;\n        this.state = state;\n        this.rainfallMm = rainfallMm;\n        this.tempC = tempC;\n    }\n\n    public String getDate() { return date; }\n    public String getStation() { return station; }\n    public String getState() { return state; }\n    public double getRainfallMm() { return rainfallMm; }\n    public double getTempC() { return tempC; }\n\n    @Override\n    public String toString() {\n        return String.format("%-11s %-11s %-9s %6.1f mm %5.1f C",\n                date, station, state, rainfallMm, tempC);\n    }\n}\n`,
            blank: `public class RainRecord {\n    // Write RainRecord from zero!\n}\n`,
          },
          {
            name: 'WeatherLog.java',
            scaffold: `import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\nimport java.util.ArrayList;\n\npublic class WeatherLog {\n    private ArrayList<RainRecord> records;\n\n    public WeatherLog() {\n        this.records = new ArrayList<>();\n    }\n\n    public void loadRecords(String fileName) {\n        // TODO: BufferedReader + FileReader, skip header, parse CSV with try-catch\n    }\n\n    public double getAverageTemp() {\n        // TODO: 0.0 if empty\n        return 0.0;\n    }\n\n    public RainRecord findWettest() {\n        // TODO: null if empty\n        return null;\n    }\n\n    public int countHeavyRain(double limit) {\n        // TODO: strictly > limit\n        return 0;\n    }\n\n    public void displayState(String state) {\n        // TODO: case-insensitive search + total rainfall or No records found.\n    }\n\n    public void displayAll() {\n        for (RainRecord r : records) System.out.println(r);\n    }\n}\n`,
            blank: `import java.io.*;\nimport java.util.ArrayList;\n\npublic class WeatherLog {\n    // Write WeatherLog from zero!\n}\n`,
          },
        ],
        harnessFiles: {
          'WeatherTest.java': `public class WeatherTest {\n    public static void main(String[] args) {\n        System.out.println("=== Testing a missing file ===");\n        WeatherLog empty = new WeatherLog();\n        empty.loadRecords("no_such_file.txt");\n        System.out.println("\\n=== Monsoon Rainfall Report ===");\n        WeatherLog log = new WeatherLog();\n        log.loadRecords("rainfall.txt");\n        log.displayAll();\n        System.out.printf("%nAverage temperature: %.2f C%n", log.getAverageTemp());\n        RainRecord wettest = log.findWettest();\n        if (wettest != null) {\n            System.out.println("Wettest record: " + wettest.getStation() + " on "\n                    + wettest.getDate() + " (" + wettest.getRainfallMm() + " mm)");\n        }\n        System.out.println("Records above 60 mm: " + log.countHeavyRain(60));\n        System.out.println();\n        log.displayState("Selangor");\n        log.displayState("sarawak");\n        log.displayState("Johor");\n    }\n}\n`,
        },
        hints: [
          'Use `try (BufferedReader br = new BufferedReader(new FileReader(fileName)))` and catch `IOException`.',
          'Inside the while loop, parse `Double.parseDouble(parts[3].trim())` and `parts[4].trim()` inside `try-catch(NumberFormatException)`.',
        ],
        checks: [
          { id: 'br', label: 'Uses BufferedReader & FileReader', regex: 'BufferedReader[\\s\\S]*FileReader', weight: 2, tip: 'Must use BufferedReader with FileReader.' },
          { id: 'nfe', label: 'Handles NumberFormatException', regex: 'NumberFormatException', weight: 1, tip: 'Skip bad numeric lines with NumberFormatException.' },
        ],
      },
      {
        id: 'q6',
        label: 'Q6: Parking',
        title: 'Q6: Campus Parking System (ParkingLot)',
        prompt: 'Implement <code>ParkingLot</code> using a <code>String[] slots</code> array of size <code>TOTAL_SLOTS = 5</code> (<code>null</code> = empty), <code>MAX_FEE = 5.00</code>, uppercase case-insensitive plates, first-empty-slot rule, plate-exists check BEFORE hours check, and exact menu output. The official <code>ParkingApp</code> stdin is pre-wired!',
        mainClass: 'ParkingApp',
        stdin: `1 WXY1234\n1 vbn8080\n1 wxy1234\n3\n2 WXY1234 3\n2 JKL55 2\n2 VBN8080 0\n1 PKR777\n2 vbn8080 12\n9\n3\n4\n`,
        flexibleSpaces: false,
        expectedOutput: `Welcome to UM Campus Parking!

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
WXY1234 parked at slot 1.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
VBN8080 parked at slot 2.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
WXY1234 is already parked.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Slot 1: [WXY1234]
Slot 2: [VBN8080]
Slot 3: [ empty ]
Slot 4: [ empty ]
Slot 5: [ empty ]
Free slots: 3 | Collected: RM0.00

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
Hours parked:
WXY1234 left slot 1. Fee: RM2.00

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
Hours parked:
JKL55 is not parked here.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
Hours parked:
Hours must be at least 1.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
PKR777 parked at slot 1.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Plate number (no spaces):
Hours parked:
VBN8080 left slot 2. Fee: RM5.00

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Invalid choice. Please enter 1 to 4.

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Slot 1: [PKR777]
Slot 2: [ empty ]
Slot 3: [ empty ]
Slot 4: [ empty ]
Slot 5: [ empty ]
Free slots: 4 | Collected: RM7.00

1. Park 2. Leave 3. Show map 4. Exit
Enter choice:
Total collected today: RM7.00
Terima kasih, drive safely!`,
        userFiles: [
          {
            name: 'ParkingLot.java',
            scaffold: `public class ParkingLot {\n    public static final int TOTAL_SLOTS = 5;\n    public static final double MAX_FEE = 5.00;\n\n    private String[] slots;\n    private double totalCollected;\n\n    public ParkingLot() {\n        this.slots = new String[TOTAL_SLOTS];\n        this.totalCollected = 0.0;\n    }\n\n    public double getTotalCollected() { return totalCollected; }\n\n    public static double calculateFee(int hours) {\n        // TODO: RM1.00 first hour + RM0.50 each extra hour, capped at MAX_FEE\n        return 0.0;\n    }\n\n    public int findSlot(String plate) {\n        String target = plate.toUpperCase();\n        for (int i = 0; i < slots.length; i++) {\n            if (slots[i] != null && slots[i].equals(target)) return i;\n        }\n        return -1;\n    }\n\n    public void park(String plate) {\n        // TODO: uppercase plate, check already parked, find first null slot, or print full message\n    }\n\n    public void leave(String plate, int hours) {\n        // TODO: check findSlot == -1 FIRST, then hours < 1, then collect fee & empty slot\n    }\n\n    public void showMap() {\n        // TODO: print Slot 1..5 ([ empty ] if null) and Free slots / Collected\n    }\n}\n`,
            blank: `public class ParkingLot {\n    // Write ParkingLot from zero!\n}\n`,
          },
        ],
        harnessFiles: {
          'ParkingApp.java': `import java.util.Scanner;\npublic class ParkingApp {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        ParkingLot lot = new ParkingLot();\n        System.out.println("Welcome to UM Campus Parking!");\n        int choice = 0;\n        while (choice != 4) {\n            System.out.println("\\n1. Park 2. Leave 3. Show map 4. Exit");\n            System.out.println("Enter choice:");\n            choice = sc.nextInt();\n            if (choice == 1) {\n                System.out.println("Plate number (no spaces):");\n                lot.park(sc.next());\n            } else if (choice == 2) {\n                System.out.println("Plate number (no spaces):");\n                String plate = sc.next();\n                System.out.println("Hours parked:");\n                int hours = sc.nextInt();\n                lot.leave(plate, hours);\n            } else if (choice == 3) {\n                lot.showMap();\n            } else if (choice == 4) {\n                System.out.printf("Total collected today: RM%.2f%n", lot.getTotalCollected());\n                System.out.println("Terima kasih, drive safely!");\n            } else {\n                System.out.println("Invalid choice. Please enter 1 to 4.");\n            }\n        }\n        sc.close();\n    }\n}\n`,
        },
        hints: [
          '`calculateFee(int hours)`: `double fee = 1.00 + (hours - 1) * 0.50; return Math.min(fee, MAX_FEE);`',
          'Empty slot display format is `"Slot " + (i + 1) + ": [ empty ]"` (1 space on each side of `empty`!).',
          'Always display `i + 1` to the user, even though the array index is `i`.',
        ],
        checks: [
          { id: 'arr', label: 'Uses String[] slots array', regex: 'String\\[\\]\\s+slots', weight: 1, tip: 'Store parked cars in a String[] array.' },
          { id: 'const', label: 'Defines TOTAL_SLOTS & MAX_FEE', regex: 'public\\s+static\\s+final', weight: 1, tip: 'Use public static final constants.' },
        ],
      },
    ],
    understandingCheck: [
      { q: 'Why does `Van.transferTo(Van other)` risk skipping items if you call `parcels.remove(i)` inside a forward `for (int i=0; i<parcels.size(); i++)` loop?', options: ['Removing shifts the next item left into index i, and i++ skips right over it!', 'Java bans remove()', 'Memory leak', 'It never skips'], answer: 0 },
      { q: 'In `HomestayTest`, why did `New rate: RM110.0` print ONE decimal place instead of `RM110.00`?', options: ['Because it used string concatenation `"+ h2.getRatePerNight()` instead of `printf("%.2f")`', 'Bug in Java', 'double rounds down', 'ratePerNight is an int'], answer: 0 },
      { q: 'In `ParkingLot.findSlot`, why must we check `slots[i] != null` before `slots[i].equals(target)`?', options: ['Calling `.equals()` on `null` crashes with NullPointerException!', 'No reason', 'Faster loop', 'Compiler error'], answer: 0 },
    ],
    vivaPrompt: 'Pick any one of the 6 Viva 3 questions and explain its classes, validation order, and what you would change if the lecturer asks for a live edit during the viva!',
  },
];
