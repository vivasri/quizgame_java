const questions = {
    "Strings": [
        {
            question: "Which class is immutable in Java?",
            options: ["StringBuilder", "StringBuffer", "String", "ArrayList"],
            correct: 2,
            explanation: "String objects are immutable, meaning their state cannot be changed after they are created."
        },
        {
            question: "How do you compare two strings for content equality?",
            options: ["==", "equals()", "compare()", "same()"],
            correct: 1,
            explanation: "The equals() method compares the actual character sequence of the strings, while == compares their memory references."
        },
        {
            question: "Which method is used to find the length of a String?",
            options: ["size()", "length", "length()", "count()"],
            correct: 2,
            explanation: "In Java, String objects use the length() method, unlike arrays which use the .length property."
        },
        {
            question: "Which method joins two strings?",
            options: ["add()", "join()", "concat()", "append()"],
            correct: 2,
            explanation: "The concat() method appends one string to the end of another. You can also use the + operator."
        },
        {
            question: "How do you get a character at a specific index?",
            options: ["get()", "charAt()", "index()", "char()"],
            correct: 1,
            explanation: "charAt(index) returns the character at the specified index (starting from 0)."
        },
        {
            question: "Which method extracts a portion of a string?",
            options: ["slice()", "substring()", "part()", "split()"],
            correct: 1,
            explanation: "substring(beginIndex, endIndex) creates a new string from a sub-sequence of the original string."
        },
        {
            question: "How do you convert a string to uppercase?",
            options: ["toUpper()", "toUpperCase()", "upper()", "makeUpper()"],
            correct: 1,
            explanation: "toUpperCase() returns a new string with all characters converted to uppercase based on the default locale."
        },
        {
            question: "Which method checks if a string begins with a prefix?",
            options: ["starts()", "prefix()", "startsWith()", "beginsWith()"],
            correct: 2,
            explanation: "startsWith(prefix) returns true if the string starts with the specified sequence of characters."
        },
        {
            question: "Which method divides a string into an array of substrings?",
            options: ["divide()", "cut()", "split()", "break()"],
            correct: 2,
            explanation: "split(regex) splits the string around matches of the given regular expression."
        },
        {
            question: "Which method removes leading and trailing whitespace?",
            options: ["trim()", "clean()", "strip()", "cut()"],
            correct: 0,
            explanation: "trim() removes all leading and trailing space characters (Unicode code points less than or equal to U+0020)."
        }
    ],
    "Arrays": [
        {
            question: "How do you access the first element of an array 'arr'?",
            options: ["arr[1]", "arr[0]", "arr.first()", "arr(0)"],
            correct: 1,
            explanation: "Java arrays are zero-indexed, meaning the first element is always at index 0."
        },
        {
            question: "What is the result of 'new int[5]'?",
            options: ["Array with 5 nulls", "Array with 5 zeros", "Empty array", "Compilation error"],
            correct: 1,
            explanation: "Numeric primitive arrays (like int) are initialized with 0 by default. Reference types are initialized with null."
        },
        {
            question: "Can an array's size be changed once declared?",
            options: ["Yes", "No", "Only if it's dynamic", "Depends on JVM"],
            correct: 1,
            explanation: "Standard Java arrays have a fixed size. To handle dynamic sizes, you would use an ArrayList."
        },
        {
            question: "Which property gives the number of elements in an array?",
            options: ["size", "length()", "length", "count"],
            correct: 2,
            explanation: "Arrays have a public final field called 'length'. Note that it's a property, not a method like String.length()."
        },
        {
            question: "How do you declare a 2D integer array?",
            options: ["int arr[][]", "int[][] arr", "Both A and B", "int arr[2]"],
            correct: 2,
            explanation: "In Java, square brackets can be placed after the type or after the variable name."
        },
        {
            question: "Which loop is specifically designed for iterating through arrays/collections?",
            options: ["for loop", "while loop", "enhanced for loop", "do-while loop"],
            correct: 2,
            explanation: "The enhanced for loop (for-each) provides a cleaner syntax for iterating through entire collections or arrays."
        },
        {
            question: "Which utility class method sorts an array?",
            options: ["Array.sort()", "Arrays.sort()", "Collections.sort()", "System.sort()"],
            correct: 1,
            explanation: "java.util.Arrays.sort() is a static utility method for sorting primitive and object arrays."
        },
        {
            question: "What is the default value of an element in a String array?",
            options: ["\"\"", "null", "undefined", "0"],
            correct: 1,
            explanation: "Object arrays (like String[]) initialize elements to null, as null is the default for reference types."
        },
        {
            question: "Which exception occurs when accessing an invalid array index?",
            options: ["IndexError", "ArrayIndexOutOfBoundsException", "ArrayException", "NullPointerException"],
            correct: 1,
            explanation: "This RuntimeException is thrown when attempting to access an index that is less than 0 or greater than/equal to the array length."
        },
        {
            question: "Which method is used to copy an array efficiently?",
            options: ["copy()", "System.arraycopy()", "clone()", "Arrays.move()"],
            correct: 1,
            explanation: "System.arraycopy() is a native method that provides high-performance array copying."
        }
    ],
    "OOPs": [
        {
            question: "Which concept allows a class to have multiple methods with the same name?",
            options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
            correct: 1,
            explanation: "Polymorphism (specifically method overloading) allows multiple methods with the same name but different parameters."
        },
        {
            question: "Which keyword is used to refer to the current instance of a class?",
            options: ["super", "this", "self", "instance"],
            correct: 1,
            explanation: "The 'this' keyword is a reference to the current object whose method or constructor is being called."
        },
        {
            question: "In Java, a class can inherit from how many parent classes?",
            options: ["Multiple", "Only one", "Up to five", "None"],
            correct: 1,
            explanation: "Java supports single inheritance for classes to avoid complexity like the 'Diamond Problem'."
        },
        {
            question: "Can you create an instance of an abstract class?",
            options: ["Yes", "No", "Only with 'new'", "Depends on the class"],
            correct: 1,
            explanation: "Abstract classes cannot be instantiated directly; they must be extended by concrete subclasses."
        },
        {
            question: "Which keyword is used to define a contract for classes?",
            options: ["contract", "interface", "protocol", "abstract"],
            correct: 1,
            explanation: "An interface defines a contract for what a class can do, without specifying how it does it."
        },
        {
            question: "What is the process of hiding internal details and showing functionality?",
            options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"],
            correct: 2,
            explanation: "Abstraction simplifies complex reality by modeling classes appropriate to the problem."
        },
        {
            question: "Which keyword is used to call the parent class constructor?",
            options: ["parent", "this", "super", "base"],
            correct: 2,
            explanation: "The 'super' keyword is used to access members of the parent class, including its constructors."
        },
        {
            question: "A class declared as _____ cannot be subclassed.",
            options: ["static", "final", "private", "abstract"],
            correct: 1,
            explanation: "A final class cannot be extended, effectively preventing inheritance."
        },
        {
            question: "What is used to initialize an object immediately after creation?",
            options: ["Initializer", "Method", "Constructor", "Main"],
            correct: 2,
            explanation: "Constructors are special methods called when an object is instantiated using 'new'."
        },
        {
            question: "What is method overriding?",
            options: ["Same method name, different class", "Different method name, same class", "Same method name/params in subclass", "None of the above"],
            correct: 2,
            explanation: "Overriding allows a subclass to provide a specific implementation of a method already defined in its parent class."
        }
    ],
    "Exceptions": [
        {
            question: "Which block is used to handle exceptions?",
            options: ["try", "catch", "finally", "throw"],
            correct: 1,
            explanation: "The catch block contains the code that executes if an exception of a specific type occurs in the try block."
        },
        {
            question: "Which block always executes, regardless of an exception?",
            options: ["try", "catch", "finally", "handle"],
            correct: 2,
            explanation: "The finally block is used for cleanup code (like closing files) and runs whether an exception was thrown or not."
        },
        {
            question: "Which exception is thrown when dividing by zero?",
            options: ["ArithmeticException", "NullPointerException", "IllegalArgumentException", "RuntimeException"],
            correct: 0,
            explanation: "Dividing an integer by zero is an invalid mathematical operation that triggers an ArithmeticException."
        },
        {
            question: "Which exceptions must be either caught or declared?",
            options: ["Unchecked", "Checked", "Errors", "Runtime"],
            correct: 1,
            explanation: "Checked exceptions are verified at compile-time. You must use a try-catch block or declare 'throws'."
        },
        {
            question: "Which keyword is used to explicitly throw an exception?",
            options: ["throws", "throw", "raise", "catch"],
            correct: 1,
            explanation: "The 'throw' keyword is used to manually trigger an exception object in the code."
        },
        {
            question: "Which keyword is used in a method signature to declare exceptions?",
            options: ["throws", "throw", "handle", "try"],
            correct: 0,
            explanation: "The 'throws' keyword lists the exceptions that a method might throw to the caller."
        },
        {
            question: "What is the 'try-with-resources' statement used for?",
            options: ["Better performance", "Automatic resource closing", "Handling runtime errors", "None"],
            correct: 1,
            explanation: "It automatically closes resources (like AutoCloseable objects) at the end of the statement, reducing leaks."
        },
        {
            question: "When does a 'NullPointerException' occur?",
            options: ["Dividing by null", "Accessing member of null object", "Array index error", "Wrong type cast"],
            correct: 1,
            explanation: "This happens when you attempt to use or access a reference that points to nothing (null)."
        },
        {
            question: "All custom exception classes must extend which class?",
            options: ["Error", "Exception", "Throwable", "Object"],
            correct: 1,
            explanation: "While you can extend Throwable, it is standard practice to extend Exception or RuntimeException."
        },
        {
            question: "What is the correct order for multiple catch blocks?",
            options: ["Specific to General", "General to Specific", "Any order", "Alpha order"],
            correct: 0,
            explanation: "Catching a general exception first would 'mask' the specific ones, leading to unreachable code."
        }
    ]
};

let currentCategoryScale = [];
let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true;
let currentUser = null;
let activeCategory = null;

const authScreen = document.getElementById('auth-screen');
const authTitle = document.getElementById('auth-title');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const authError = document.getElementById('auth-error');
const conceptScreen = document.getElementById('concept-screen');

const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const progressFill = document.getElementById('progress-fill');
const finalScore = document.getElementById('final-score');
const performanceMessage = document.getElementById('performance-message');
const restartBtn = document.getElementById('restart-btn');

// Auth Toggles
document.getElementById('go-to-signup').onclick = () => {
    authTitle.textContent = "Sign Up";
    loginForm.style.display = "none";
    signupForm.style.display = "flex";
    authError.textContent = "";
};

document.getElementById('go-to-login').onclick = () => {
    authTitle.textContent = "Sign In";
    signupForm.style.display = "none";
    loginForm.style.display = "flex";
    authError.textContent = "";
};

// Handle Login
document.getElementById('login-btn').onclick = () => {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;

    if (!email || !pass) {
        authError.textContent = "Please fill in all fields.";
        return;
    }

    // Simulate login
    currentUser = email.split('@')[0];
    authScreen.classList.add('fade-out');
    setTimeout(() => {
        authScreen.style.display = 'none';
        conceptScreen.style.display = 'block';
        conceptScreen.classList.add('slide-in');
    }, 300);
};

// Handle Signup
document.getElementById('signup-btn').onclick = () => {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const pass = document.getElementById('signup-password').value;

    if (!name || !email || !pass) {
        authError.textContent = "Please fill in all fields.";
        return;
    }

    // Simulate signup
    currentUser = name;
    authScreen.classList.add('fade-out');
    setTimeout(() => {
        authScreen.style.display = 'none';
        conceptScreen.style.display = 'block';
        conceptScreen.classList.add('slide-in');
    }, 300);
};

function selectCategory(category) {
    activeCategory = category;
    currentCategoryScale = questions[category];
    conceptScreen.classList.add('fade-out');
    setTimeout(() => {
        conceptScreen.style.display = 'none';
        initQuiz();
    }, 300);
}

function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    canAnswer = true;
    quizScreen.style.display = 'block';
    quizScreen.classList.remove('fade-out');
    quizScreen.classList.add('slide-in');
    resultScreen.style.display = 'none';
    showQuestion();
}

function showQuestion() {
    canAnswer = true;
    const q = currentCategoryScale[currentQuestionIndex];
    questionText.textContent = q.question;
    optionsContainer.innerHTML = '';
    feedback.innerHTML = '';
    feedback.classList.remove('show');
    nextBtn.style.display = 'none';

    q.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
        button.onclick = () => handleAnswer(index, button);
        optionsContainer.appendChild(button);
    });

    updateProgress();

    // Add entrance animation
    optionsContainer.classList.remove('slide-in');
    void optionsContainer.offsetWidth; // Trigger reflow
    optionsContainer.classList.add('slide-in');
}

function handleAnswer(selectedIndex, button) {
    if (!canAnswer) return;
    canAnswer = false;

    const q = currentCategoryScale[currentQuestionIndex];
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    if (selectedIndex === q.correct) {
        score++;
        button.classList.add('correct');
        feedback.innerHTML = `<span style="color: var(--correct-color)">Correct! ✨</span><br><small style="font-weight: 400; opacity: 0.9; display: block; margin-top: 8px;">${q.explanation}</small>`;

        // Blast with celebration!
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#00f2fe', '#00d2ff', '#ffffff']
        });
    } else {
        button.classList.add('incorrect');
        allButtons[q.correct].classList.add('correct');
        feedback.innerHTML = `<span style="color: var(--incorrect-color)">Incorrect. The correct answer was ${String.fromCharCode(65 + q.correct)}.</span><br><small style="font-weight: 400; opacity: 0.9; display: block; margin-top: 8px;"><b>Why?</b> ${q.explanation}</small>`;
    }

    feedback.classList.add('show');
    nextBtn.style.display = 'block';
}

nextBtn.onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentCategoryScale.length) {
        showQuestion();
    } else {
        showResults();
    }
};

function updateProgress() {
    const progress = ((currentQuestionIndex) / currentCategoryScale.length) * 100;
    progressFill.style.width = `${progress}%`;
}

function showResults() {
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    resultScreen.classList.add('slide-in');

    finalScore.textContent = `${score} / ${currentCategoryScale.length}`;
    const percentage = (score / currentCategoryScale.length) * 100;

    let msg = "";
    if (percentage >= 80) {
        msg = "Great job! You're an expert. 🏆";
    } else if (percentage >= 50) {
        msg = "Not bad! Keep learning. 📚";
    } else {
        msg = "Keep practicing, you'll get better! 💪";
    }

    performanceMessage.textContent = `${currentUser ? currentUser + ', ' : ''}${msg}`;
    progressFill.style.width = '100%';
}

restartBtn.onclick = () => {
    resultScreen.style.display = 'none';
    conceptScreen.style.display = 'block';
    conceptScreen.classList.remove('fade-out');
    conceptScreen.classList.add('slide-in');
};

// Show Auth Screen on start
authScreen.style.display = 'block';
