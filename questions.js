const QUESTIONS = [
  // ==================== EASY (1 - 10) ====================
  {
    id: 1,
    difficulty: "easy",
    topic: "Single Loops",
    code: `int sum = 0;\nfor (int i = 0; i < n; i++) {\n    sum += i;\n}`,
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answerIndex: 2,
    hint: "Count how many times i increments from 0 until it reaches n.",
    stepsHtml: `<ul>
      <li><code>i</code> starts at <code>0</code> and increments by <code>1</code> each iteration (<code>i++</code>).</li>
      <li>The loop executes for <code>i = 0, 1, 2, ..., n - 1</code>, which is exactly <strong>n iterations</strong>.</li>
      <li>Inside the loop, <code>sum += i</code> is a single constant-time <code>O(1)</code> operation.</li>
      <li>Total operations = <code>n * O(1) = O(n)</code>.</li>
    </ul>`,
    trap: "Don't confuse the final value of sum (which is ~n^2/2) with the number of steps taken to compute it (n steps).",
    rule: "A single loop stepping by +1 or -1 from 0 to n is always O(n)."
  },
  {
    id: 2,
    difficulty: "easy",
    topic: "Single Loops",
    code: `int a = 10, b = 20;\nint c = a * b + 5;\nif (c > 100) {\n    printf("Large");\n} else {\n    printf("Small");\n}`,
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answerIndex: 0,
    hint: "Does the number of operations depend on any input size n?",
    stepsHtml: `<ul>
      <li>There are no loops and no recursive calls.</li>
      <li>Arithmetic (<code>a * b + 5</code>), comparison (<code>c > 100</code>), and <code>printf</code> each execute once.</li>
      <li>Since the work is independent of any input size <code>n</code>, it is constant time: <strong>O(1)</strong>.</li>
    </ul>`,
    trap: "Having an if/else branch does not change complexity above O(1) if both branches are O(1).",
    rule: "No loops and no recursion = O(1) constant time."
  },
  {
    id: 3,
    difficulty: "easy",
    topic: "Single Loops",
    code: `int count = 0;\nfor (int i = 0; i < n; i = i + 3) {\n    count++;\n}`,
    options: ["O(n^3)", "O(n)", "O(log n)", "O(n / 3)"],
    answerIndex: 1,
    hint: "In Big-O notation, constant divisors like 1/3 are dropped.",
    stepsHtml: `<ul>
      <li><code>i</code> takes values <code>0, 3, 6, 9, ...</code> up to <code>n</code>.</li>
      <li>Total iterations = <code>ceil(n / 3)</code>.</li>
      <li>In Big-O notation, we drop constant factors: <code>(1/3) * n</code> simplifies to <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Picking O(n / 3) or O(n^3). Big-O never keeps constant coefficients like 1/3, and +3 is linear, not cubic.",
    rule: "Any constant additive step (i += c or i -= c) has O(n) complexity."
  },
  {
    id: 4,
    difficulty: "easy",
    topic: "Single Loops",
    code: `for (int i = 0; i < 1000; i++) {\n    printf("%d", i);\n}`,
    options: ["O(n)", "O(1000)", "O(1)", "O(log n)"],
    answerIndex: 2,
    hint: "Does 1000 grow when the input size n grows?",
    stepsHtml: `<ul>
      <li>The loop always runs exactly <code>1000</code> times, regardless of any input <code>n</code>.</li>
      <li>Any fixed number of operations (whether 5 or 1,000,000) does not scale with <code>n</code>.</li>
      <li>Therefore, the time complexity is <strong>O(1)</strong>.</li>
    </ul>`,
    trap: "Writing O(1000) instead of O(1). Constants are always normalized to 1 in Big-O.",
    rule: "A loop with a fixed numeric upper bound is O(1)."
  },
  {
    id: 5,
    difficulty: "easy",
    topic: "Single Loops",
    code: `for (int i = 0; i < n; i++) {\n    a[i] = i;\n}\nfor (int j = 0; j < n; j++) {\n    b[j] = a[j] * 2;\n}`,
    options: ["O(n^2)", "O(n)", "O(2n)", "O(n log n)"],
    answerIndex: 1,
    hint: "Are these loops nested inside each other, or sequential (one after another)?",
    stepsHtml: `<ul>
      <li>The first loop runs <code>n</code> times: <code>O(n)</code>.</li>
      <li>The second loop is <strong>sequential</strong> (not nested) and runs <code>n</code> times: <code>O(n)</code>.</li>
      <li>Sequential blocks add: <code>n + n = 2n</code>.</li>
      <li>Dropping the constant factor <code>2</code> gives <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Multiplying sequential loops to get O(n^2). Only nested loops multiply; sequential loops add.",
    rule: "Two sequential O(n) loops = O(n + n) = O(n)."
  },
  {
    id: 6,
    difficulty: "easy",
    topic: "Logarithmic & Sqrt",
    code: `int count = 0;\nfor (int i = n; i >= 1; i = i / 2) {\n    count = count + 1;\n}`,
    options: ["O(log n)", "O(n)", "O(n^2)", "O(1)"],
    answerIndex: 0,
    hint: "Notice how i changes: i = i / 2 halves i on every step.",
    stepsHtml: `<ul>
      <li><code>i</code> starts at <code>n</code> and is divided by <code>2</code> each iteration: <code>n, n/2, n/4, ..., 1</code>.</li>
      <li>After <code>k</code> iterations, <code>i = n / 2^k</code>.</li>
      <li>The loop stops when <code>n / 2^k &lt; 1</code>, i.e., <code>2^k &gt; n</code>, so <code>k = floor(log2(n)) + 1</code>.</li>
      <li>Thus, time complexity is <strong>O(log n)</strong>.</li>
    </ul>`,
    trap: "Thinking it's O(n) because i starts at n. Halving each step shrinks the problem exponentially fast.",
    rule: "Whenever a loop variable is divided or multiplied by a constant (i /= 2 or i *= 2), it runs in O(log n)."
  },
  {
    id: 7,
    difficulty: "easy",
    topic: "Nested Loops",
    code: `int count = 0;\nfor (int i = 0; i < n; i = i + 1) {\n    for (int j = 0; j < 5; j = j + 1) {\n        count = count + 1;\n    }\n}`,
    options: ["O(n^2)", "O(n^5)", "O(log n)", "O(n)"],
    answerIndex: 3,
    hint: "Check the upper bound of the inner loop j. Does it depend on n?",
    stepsHtml: `<ul>
      <li>Outer loop <code>i</code> runs <code>n</code> times.</li>
      <li>Inner loop <code>j</code> runs from <code>0</code> to <code>4</code> — always <strong>5 times</strong> (independent of <code>n</code>).</li>
      <li>Total operations = <code>n * 5 = 5n</code>.</li>
      <li>Drop the constant multiplier <code>5</code> &rarr; <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Seeing two nested for-loops and automatically picking O(n^2) or O(n^5). Always check if the inner bound is a variable or a constant!",
    rule: "Outer O(n) * Inner O(1) = O(n)."
  },
  {
    id: 8,
    difficulty: "easy",
    topic: "Single Loops",
    code: `if (n % 2 == 0) {\n    printf("Even");\n} else {\n    for (int i = 0; i < n; i++) {\n        printf("%d ", i);\n    }\n}`,
    options: ["O(1)", "O(n)", "O(n / 2)", "O(n^2)"],
    answerIndex: 1,
    hint: "Big-O measures the worst-case branch.",
    stepsHtml: `<ul>
      <li>The <code>if</code> branch does <code>O(1)</code> work.</li>
      <li>The <code>else</code> branch runs a loop <code>n</code> times: <code>O(n)</code> work.</li>
      <li>For <code>if / else</code>, Big-O takes the maximum (worst case): <code>max(O(1), O(n)) = O(n)</code>.</li>
    </ul>`,
    trap: "Averaging the two branches or picking O(1) because half the inputs take the if branch.",
    rule: "For if/else, complexity is always max(cost(if), cost(else))."
  },
  {
    id: 9,
    difficulty: "easy",
    topic: "Single Loops",
    code: `for (int i = n; i > 0; i--) {\n    printf("%d ", i);\n}`,
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answerIndex: 2,
    hint: "Counting down by 1 from n to 1 takes the same steps as counting up from 1 to n.",
    stepsHtml: `<ul>
      <li><code>i</code> starts at <code>n</code> and decrements by <code>1</code> each iteration: <code>n, n-1, ..., 1</code>.</li>
      <li>Total iterations = <code>n</code>.</li>
      <li>Time complexity is <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Confusing i-- with i /= 2. Subtracting 1 is linear, not logarithmic.",
    rule: "Counting down by a constant (i--) is still O(n)."
  },
  {
    id: 10,
    difficulty: "easy",
    topic: "C Traps",
    code: `#include <stdio.h>\nint main() {\n    int n = 5;\n    for (int i = 0; i < n; i++) {\n        printf("%d ", i);\n    }\n    return 0;\n}`,
    options: ["O(1)", "O(n)", "O(n^2)", "O(log n)"],
    answerIndex: 1,
    hint: "Exam convention alert: What does the variable named n represent in DAA MCQs?",
    stepsHtml: `<ul>
      <li>In a compilable C snippet, exam platforms (like iamneo) often assign a sample value like <code>int n = 5;</code> so the code can compile cleanly.</li>
      <li>However, the question treats <code>n</code> as the <strong>input size parameter</strong> controlling the loop <code>i &lt; n</code>.</li>
      <li>Because the loop runs <code>n</code> times, the expected exam answer is <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Strictly theoretically, a hardcoded n=5 runs 5 times (O(1)). In university/platform MCQs, a variable literally named n in a loop bound is treated as the asymptotic variable n -> O(n)!",
    rule: "If the loop bound uses a variable named n (even initialized like int n = 5), treat it as O(n) on exams; only treat literal constants like i < 5 as O(1)."
  },

  // ==================== MEDIUM (11 - 20) ====================
  {
    id: 11,
    difficulty: "medium",
    topic: "Nested Loops",
    code: `int sum = 0;\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        sum += i + j;\n    }\n}`,
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(2n)"],
    answerIndex: 2,
    hint: "For each of the n outer iterations, the inner loop runs n times.",
    stepsHtml: `<ul>
      <li>Outer loop runs <code>n</code> times.</li>
      <li>For every <code>i</code>, the inner loop runs <code>n</code> times.</li>
      <li>Total additions = <code>n * n = n^2</code>.</li>
      <li>Time complexity = <strong>O(n^2)</strong>.</li>
    </ul>`,
    trap: "Adding n + n instead of multiplying n * n for nested loops.",
    rule: "Two independent nested loops of size n multiply: O(n^2)."
  },
  {
    id: 12,
    difficulty: "medium",
    topic: "Nested Loops",
    code: `int count = 0;\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < i; j++) {\n        count++;\n    }\n}`,
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(n^2 / 2)"],
    answerIndex: 2,
    hint: "Sum the inner loop counts: 0 + 1 + 2 + ... + (n - 1).",
    stepsHtml: `<ul>
      <li>When <code>i = 0</code>, inner runs <code>0</code> times.</li>
      <li>When <code>i = 1</code>, inner runs <code>1</code> time.</li>
      <li>When <code>i = n - 1</code>, inner runs <code>n - 1</code> times.</li>
      <li>Total = <code>0 + 1 + 2 + ... + (n - 1) = n(n - 1) / 2 = (n^2 - n) / 2</code>.</li>
      <li>Drop the constant <code>1/2</code> and lower-order term <code>n</code> &rarr; <strong>O(n^2)</strong>.</li>
    </ul>`,
    trap: "Thinking j < i makes it O(n log n) or O(n). Triangular loops still scale quadratically!",
    rule: "Triangular nested loops (j < i or j = i to n) are always O(n^2)."
  },
  {
    id: 13,
    difficulty: "medium",
    topic: "Logarithmic & Sqrt",
    code: `for (int i = 1; i <= n; i = i * 3) {\n    printf("%d ", i);\n}`,
    options: ["O(n / 3)", "O(log n)", "O(n^3)", "O(n)"],
    answerIndex: 1,
    hint: "Base-3 logarithm still simplifies to O(log n) in Big-O.",
    stepsHtml: `<ul>
      <li><code>i</code> takes values <code>1, 3, 9, 27, ..., 3^k</code>.</li>
      <li>Loop stops when <code>3^k &gt; n</code>, so <code>k = log3(n)</code>.</li>
      <li>By change-of-base formula, <code>log3(n) = log2(n) / log2(3)</code>, which differs from <code>log2(n)</code> only by a constant factor.</li>
      <li>Hence, complexity is <strong>O(log n)</strong>.</li>
    </ul>`,
    trap: "Thinking * 3 gives O(n / 3) or O(3^n).",
    rule: "All logarithmic bases (log2, log3, log10) are equivalent in Big-O: O(log n)."
  },
  {
    id: 14,
    difficulty: "medium",
    topic: "Logarithmic & Sqrt",
    code: `int isPrime(int n) {\n    if (n < 2) return 0;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}`,
    options: ["O(n)", "O(log n)", "O(sqrt(n))", "O(n^2)"],
    answerIndex: 2,
    hint: "Solve the stopping condition: when does i * i exceed n?",
    stepsHtml: `<ul>
      <li><code>i</code> increments by <code>1</code> each iteration: <code>2, 3, 4, ...</code></li>
      <li>In the worst case (when <code>n</code> is prime), the loop continues until <code>i * i &gt; n</code>.</li>
      <li>That means <code>i</code> reaches <code>sqrt(n)</code>.</li>
      <li>Total iterations = <code>sqrt(n) - 1</code> &rarr; <strong>O(sqrt(n))</strong>.</li>
    </ul>`,
    trap: "Confusing i * i <= n (which is O(sqrt(n))) with i *= 2 (which is O(log n)).",
    rule: "i++ with condition i * i <= n always runs in O(sqrt(n))."
  },
  {
    id: 15,
    difficulty: "medium",
    topic: "Nested Loops",
    code: `for (int i = 0; i < n; i++) {\n    for (int j = 1; j < n; j = j * 2) {\n        printf("*");\n    }\n}`,
    options: ["O(n^2)", "O(n log n)", "O(n + log n)", "O(log n)"],
    answerIndex: 1,
    hint: "Multiply the outer loop complexity by the inner loop complexity.",
    stepsHtml: `<ul>
      <li>Outer loop <code>i</code> runs <code>n</code> times: <code>O(n)</code>.</li>
      <li>Inner loop <code>j</code> doubles from <code>1</code> to <code>n</code>: <code>O(log n)</code>.</li>
      <li>Because they are nested, we multiply: <code>n * log n</code> = <strong>O(n log n)</strong>.</li>
    </ul>`,
    trap: "Adding them to get O(n + log n) = O(n). Nested loops always multiply!",
    rule: "Linear outer loop + logarithmic inner loop = O(n log n)."
  },
  {
    id: 16,
    difficulty: "medium",
    topic: "Nested Loops",
    code: `for (int i = 0; i < n; i++) {\n    for (int j = 0; j < m; j++) {\n        matrix[i][j] = 0;\n    }\n}`,
    options: ["O(n^2)", "O(n + m)", "O(n * m)", "O(max(n, m))"],
    answerIndex: 2,
    hint: "n and m are two different independent input dimensions.",
    stepsHtml: `<ul>
      <li>Outer loop runs <code>n</code> times.</li>
      <li>Inner loop runs <code>m</code> times for each outer iteration.</li>
      <li>Since <code>m</code> is not guaranteed to equal <code>n</code>, we keep both variables: <strong>O(n * m)</strong>.</li>
    </ul>`,
    trap: "Assuming m == n and writing O(n^2), or adding them as O(n + m).",
    rule: "Nested loops with two distinct variables n and m have O(n * m) complexity."
  },
  {
    id: 17,
    difficulty: "medium",
    topic: "Nested Loops",
    code: `for (int i = 0; i < n; i++) { /* O(1) */ }\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) { /* O(1) */ }\n}\nfor (int k = 1; k < n; k *= 2) { /* O(1) */ }`,
    options: ["O(n^3)", "O(n^2 log n)", "O(n^2)", "O(n log n)"],
    answerIndex: 2,
    hint: "These three blocks run sequentially. Keep only the dominant term.",
    stepsHtml: `<ul>
      <li>Block 1: <code>O(n)</code></li>
      <li>Block 2: <code>O(n^2)</code></li>
      <li>Block 3: <code>O(log n)</code></li>
      <li>Total = <code>O(n + n^2 + log n)</code>.</li>
      <li>The fastest-growing (dominant) term is <strong>O(n^2)</strong>.</li>
    </ul>`,
    trap: "Multiplying all three blocks together to get O(n^3 log n). They are sequential, not nested!",
    rule: "For sequential blocks, sum them and keep only the highest-order term."
  },
  {
    id: 18,
    difficulty: "medium",
    topic: "Recursion",
    code: `int fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}`,
    options: ["O(1)", "O(log n)", "O(n)", "O(2^n)"],
    answerIndex: 2,
    hint: "How many recursive calls are made before reaching the base case?",
    stepsHtml: `<ul>
      <li>Each call makes <strong>1</strong> recursive call with <code>n - 1</code> and does <code>O(1)</code> multiplication.</li>
      <li>Recurrence: <code>T(n) = T(n - 1) + O(1)</code>.</li>
      <li>Call chain: <code>fact(n) -> fact(n-1) -> ... -> fact(1)</code> (<code>n</code> calls total).</li>
      <li>Time complexity = <strong>O(n)</strong> (and Space = <code>O(n)</code> call stack).</li>
    </ul>`,
    trap: "Thinking recursion is always O(2^n) or O(n log n). Single-branch linear recursion is just O(n).",
    rule: "T(n) = T(n - 1) + O(1) always solves to O(n)."
  },
  {
    id: 19,
    difficulty: "medium",
    topic: "Recursion",
    code: `int binarySearch(int a[], int low, int high, int key) {\n    if (low > high) return -1;\n    int mid = low + (high - low) / 2;\n    if (a[mid] == key) return mid;\n    if (key < a[mid]) return binarySearch(a, low, mid - 1, key);\n    return binarySearch(a, mid + 1, high, key);\n}`,
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answerIndex: 1,
    hint: "Only ONE half of the array is searched recursively.",
    stepsHtml: `<ul>
      <li>Each call checks <code>mid</code> in <code>O(1)</code> time and recurses into <strong>at most one</strong> half of size <code>n / 2</code>.</li>
      <li>Recurrence: <code>T(n) = T(n / 2) + O(1)</code>.</li>
      <li>By Master Theorem (Case 2), <strong>T(n) = O(log n)</strong>.</li>
    </ul>`,
    trap: "Seeing two return binarySearch(...) lines and thinking it makes two recursive calls per step! Only one branch executes.",
    rule: "T(n) = T(n / 2) + O(1) solves to O(log n)."
  },
  {
    id: 20,
    difficulty: "medium",
    topic: "Logarithmic & Sqrt",
    code: `int sumDigits(int n) {\n    int sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n = n / 10;\n    }\n    return sum;\n}`,
    options: ["O(n)", "O(10)", "O(log n)", "O(sqrt(n))"],
    answerIndex: 2,
    hint: "How many times can you divide n by 10 before it becomes 0?",
    stepsHtml: `<ul>
      <li>Each iteration divides <code>n</code> by <code>10</code> (<code>n /= 10</code>).</li>
      <li>The number of iterations equals the number of base-10 digits in <code>n</code>, which is <code>floor(log10(n)) + 1</code>.</li>
      <li>In Big-O, <code>log10(n)</code> simplifies to <strong>O(log n)</strong>.</li>
    </ul>`,
    trap: "Thinking it's O(n) because of while (n > 0). Always check the update statement inside the while loop!",
    rule: "Dividing by 10 each step runs in O(log10 n) = O(log n)."
  },

  // ==================== HARD (21 - 30) ====================
  {
    id: 21,
    difficulty: "hard",
    topic: "C Traps",
    code: `#include <string.h>\nvoid lowerCase(char s[]) {\n    for (int i = 0; i < strlen(s); i++) {\n        if (s[i] >= 'A' && s[i] <= 'Z')\n            s[i] += 32;\n    }\n}`,
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(1)"],
    answerIndex: 2,
    hint: "In C, what is the time complexity of strlen(s), and how often is it called?",
    stepsHtml: `<ul>
      <li><code>strlen(s)</code> is NOT stored; it is re-evaluated <strong>before every single iteration</strong> of the <code>for</code> loop.</li>
      <li>In C, <code>strlen(s)</code> scans from index 0 until <code>'\\0'</code>, taking <code>O(n)</code> time where <code>n</code> is the string length.</li>
      <li>The loop runs <code>n</code> times, calling an <code>O(n)</code> function each time: <code>n * O(n) = O(n^2)</code>.</li>
    </ul>`,
    trap: "Assuming strlen(s) is O(1). Unlike Python's len() or C++ std::string::size(), C strings are null-terminated, so strlen() is O(n)!",
    rule: "Never put strlen(s) inside a loop condition! Cache int len = strlen(s); before the loop to keep it O(n)."
  },
  {
    id: 22,
    difficulty: "hard",
    topic: "C Traps",
    code: `int j = 0;\nfor (int i = 0; i < n; i++) {\n    while (j < n && arr[i] < arr[j]) {\n        j++;\n    }\n}`,
    options: ["O(n^2)", "O(n log n)", "O(n)", "O(log n)"],
    answerIndex: 2,
    hint: "Does j ever get reset to 0 inside the outer loop?",
    stepsHtml: `<ul>
      <li>Notice <code>int j = 0;</code> is declared <strong>outside</strong> the <code>for</code> loop and is <strong>never reset</strong>.</li>
      <li><code>i</code> increments from <code>0</code> to <code>n - 1</code> (at most <code>n</code> steps).</li>
      <li><code>j</code> only ever increments (<code>j++</code>) and is bounded by <code>j &lt; n</code>, so across the <strong>entire execution</strong> <code>j++</code> can run at most <code>n</code> times total!</li>
      <li>Total work = <code>n</code> (for <code>i</code>) + <code>n</code> (for <code>j</code>) = <code>2n</code> = <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Seeing a while loop inside a for loop and assuming O(n^2). Two-pointer loops where the inner pointer never resets are O(n) amortized!",
    rule: "If an inner pointer only moves forward and never resets, total iterations <= 2n -> O(n)."
  },
  {
    id: 23,
    difficulty: "hard",
    topic: "Nested Loops",
    code: `int count = 0;\nfor (int i = n; i > 0; i /= 2) {\n    for (int j = 0; j < i; j++) {\n        count++;\n    }\n}`,
    options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"],
    answerIndex: 2,
    hint: "Sum the inner loop iterations: n + n/2 + n/4 + n/8 + ...",
    stepsHtml: `<ul>
      <li>Outer loop halves <code>i</code>: <code>n, n/2, n/4, ..., 1</code>.</li>
      <li>Inner loop runs <code>i</code> times for each value of <code>i</code>.</li>
      <li>Total iterations = <code>n + n/2 + n/4 + n/8 + ... + 1</code>.</li>
      <li>This geometric series converges to <code>2n</code>.</li>
      <li>Dropping the constant <code>2</code> gives <strong>O(n)</strong>!</li>
    </ul>`,
    trap: "Multiplying outer O(log n) by max inner O(n) to get O(n log n). That's a loose upper bound; the tight bound is O(n) because inner work halves each time!",
    rule: "n + n/2 + n/4 + ... = 2n -> O(n)."
  },
  {
    id: 24,
    difficulty: "hard",
    topic: "Nested Loops",
    code: `int count = 0;\nfor (int i = 1; i <= n; i *= 2) {\n    for (int j = 0; j < i; j++) {\n        count++;\n    }\n}`,
    options: ["O(n log n)", "O(n)", "O(log n)", "O(n^2)"],
    answerIndex: 1,
    hint: "Sum the inner iterations: 1 + 2 + 4 + 8 + ... + n.",
    stepsHtml: `<ul>
      <li><code>i</code> takes powers of 2: <code>1, 2, 4, 8, ..., n</code>.</li>
      <li>Inner loop runs <code>i</code> times each pass.</li>
      <li>Total work = <code>1 + 2 + 4 + ... + n = 2n - 1</code>.</li>
      <li>Therefore, the time complexity is <strong>O(n)</strong>.</li>
    </ul>`,
    trap: "Multiplying O(log n) * O(n) to get O(n log n). Just like the halving version, doubling inner bounds sums to 2n - 1 = O(n).",
    rule: "1 + 2 + 4 + ... + n = 2n - 1 -> O(n)."
  },
  {
    id: 25,
    difficulty: "hard",
    topic: "Logarithmic & Sqrt",
    code: `for (int i = 2; i < n; i = i * i) {\n    printf("%d ", i);\n}`,
    options: ["O(log n)", "O(sqrt(n))", "O(log log n)", "O(n)"],
    answerIndex: 2,
    hint: "Write down the values of i: 2, 4, 16, 256, ...",
    stepsHtml: `<ul>
      <li>Iteration 1: <code>i = 2 = 2^(2^0)</code></li>
      <li>Iteration 2: <code>i = 4 = 2^(2^1)</code></li>
      <li>Iteration 3: <code>i = 16 = 2^(2^2)</code></li>
      <li>After <code>k</code> iterations: <code>i = 2^(2^k)</code>.</li>
      <li>Stops when <code>2^(2^k) &gt;= n</code> &rarr; take log2 twice: <code>2^k &gt;= log2(n)</code> &rarr; <code>k &gt;= log2(log2(n))</code>.</li>
      <li>Complexity = <strong>O(log log n)</strong>.</li>
    </ul>`,
    trap: "Thinking i * i is O(sqrt(n)) or O(log n). Squaring i (i = i * i) grows doubly exponentially, so it finishes in O(log log n)!",
    rule: "i = i * i (or i = sqrt(i)) runs in O(log log n)."
  },
  {
    id: 26,
    difficulty: "hard",
    topic: "Recursion",
    code: `int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}`,
    options: ["O(n)", "O(n^2)", "O(2^n)", "O(n log n)"],
    answerIndex: 2,
    hint: "Each call branches into TWO recursive calls, forming a binary recursion tree of depth n.",
    stepsHtml: `<ul>
      <li>Recurrence: <code>T(n) = T(n - 1) + T(n - 2) + O(1)</code>.</li>
      <li>Each node in the recursion tree spawns 2 children, up to depth <code>n</code>.</li>
      <li>Total calls in the tree is roughly <code>2^n</code> (more tightly <code>O(1.618^n)</code>, bounded by <code>O(2^n)</code>).</li>
      <li>Standard Big-O answer: <strong>O(2^n)</strong>.</li>
    </ul>`,
    trap: "Thinking it's O(n) or O(n^2) because n only decreases by 1 or 2. Branching factor 2 with linear depth gives exponential time!",
    rule: "Two recursive calls reducing by 1 (T(n-1) + T(n-2)) = O(2^n) exponential."
  },
  {
    id: 27,
    difficulty: "hard",
    topic: "Recursion",
    code: `void divideAndConquer(int a[], int l, int r) {\n    if (l >= r) return;\n    int m = (l + r) / 2;\n    divideAndConquer(a, l, m);\n    divideAndConquer(a, m + 1, r);\n    for (int i = l; i <= r; i++) { /* O(1) merge work */ }\n}`,
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"],
    answerIndex: 1,
    hint: "Apply Master Theorem to T(n) = 2*T(n/2) + O(n).",
    stepsHtml: `<ul>
      <li>It makes <strong>2</strong> recursive calls of size <code>n / 2</code>.</li>
      <li>The <code>for</code> loop at the end does <code>O(n)</code> work to combine/merge.</li>
      <li>Recurrence: <code>T(n) = 2T(n/2) + O(n)</code>.</li>
      <li>Master Theorem: <code>a = 2, b = 2, f(n) = n</code>. Since <code>n^(log_b a) = n^1 = f(n)</code> (Case 2), <strong>T(n) = O(n log n)</strong>.</li>
    </ul>`,
    trap: "Thinking 2 recursive calls always means O(2^n). Here the input size is HALVED each call (n/2), not reduced by 1 (n-1)!",
    rule: "2T(n/2) + O(n) = O(n log n) (Merge Sort recurrence)."
  },
  {
    id: 28,
    difficulty: "hard",
    topic: "Nested Loops",
    code: `int count = 0;\nfor (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= i; j++) {\n        for (int k = 1; k <= j; k++) {\n            count++;\n        }\n    }\n}`,
    options: ["O(n^2)", "O(n^2 log n)", "O(n^3)", "O(n!)"],
    answerIndex: 2,
    hint: "Sum of first i triangular numbers: sum_{i=1}^n i(i+1)/2.",
    stepsHtml: `<ul>
      <li>Innermost loop <code>k</code> runs <code>j</code> times.</li>
      <li>Middle loop <code>j</code> runs from <code>1</code> to <code>i</code>, summing <code>1 + 2 + ... + i = i(i+1)/2</code>.</li>
      <li>Outer loop sums <code>i(i+1)/2</code> from <code>1</code> to <code>n</code>, which is <code>n(n+1)(n+2) / 6</code>.</li>
      <li>Leading term is <code>n^3 / 6</code> &rarr; <strong>O(n^3)</strong>.</li>
    </ul>`,
    trap: "Thinking dependent bounds reduce the degree. Three dependent linear loops still multiply to degree 3: O(n^3).",
    rule: "3 nested linear-dependent loops (k <= j <= i <= n) = O(n^3)."
  },
  {
    id: 29,
    difficulty: "hard",
    topic: "Nested Loops",
    code: `for (int i = n / 2; i <= n; i++) {\n    for (int j = 1; j <= n / 2; j++) {\n        for (int k = 1; k <= n; k = k * 2) {\n            count++;\n        }\n    }\n}`,
    options: ["O(n log n)", "O(n^2)", "O(n^2 log n)", "O(n^3)"],
    answerIndex: 2,
    hint: "n/2 is still linear O(n). Multiply all three independent loop counts.",
    stepsHtml: `<ul>
      <li>Outer loop <code>i</code> runs from <code>n/2</code> to <code>n</code> &rarr; <code>n/2 + 1</code> times = <code>O(n)</code>.</li>
      <li>Middle loop <code>j</code> runs from <code>1</code> to <code>n/2</code> &rarr; <code>n/2</code> times = <code>O(n)</code>.</li>
      <li>Inner loop <code>k</code> doubles from <code>1</code> to <code>n</code> &rarr; <code>O(log n)</code>.</li>
      <li>Multiply all three: <code>O(n) * O(n) * O(log n)</code> = <strong>O(n^2 log n)</strong>.</li>
    </ul>`,
    trap: "Thinking n/2 is logarithmic! Dividing the BOUND by 2 (n/2) is still linear O(n); only dividing the LOOP VARIABLE (i /= 2) is O(log n).",
    rule: "n/2 iterations is O(n), not O(log n)!"
  },
  {
    id: 30,
    difficulty: "hard",
    topic: "Nested Loops",
    code: `for (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= n; j += i) {\n        count++;\n    }\n}`,
    options: ["O(n^2)", "O(n log n)", "O(n sqrt(n))", "O(n)"],
    answerIndex: 1,
    hint: "Count inner iterations per i: n/1 + n/2 + n/3 + ... + n/n.",
    stepsHtml: `<ul>
      <li>For <code>i = 1</code>, <code>j</code> steps by 1: <code>n / 1</code> iterations.</li>
      <li>For <code>i = 2</code>, <code>j</code> steps by 2: <code>n / 2</code> iterations.</li>
      <li>For <code>i = k</code>, <code>j</code> steps by k: <code>n / k</code> iterations.</li>
      <li>Total = <code>n * (1 + 1/2 + 1/3 + ... + 1/n)</code>.</li>
      <li>The Harmonic series <code>H_n = 1 + 1/2 + ... + 1/n</code> equals <code>ln(n) + O(1)</code>.</li>
      <li>Therefore, total complexity = <strong>O(n log n)</strong>.</li>
    </ul>`,
    trap: "Assuming two loops from 1 to n must be O(n^2). Because the step size is i (not 1), it's the Harmonic Series -> O(n log n)!",
    rule: "j += i inside i = 1..n produces the Harmonic Series n * H_n = O(n log n) (same pattern as Sieve of Eratosthenes)."
  }
];
