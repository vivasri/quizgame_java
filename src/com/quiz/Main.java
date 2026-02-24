package com.quiz;

import com.quiz.engine.Quiz;
import com.quiz.model.Question;
import java.util.Arrays;

public class Main {
        public static void main(String[] args) {
                Quiz quiz = new Quiz();

                // Java Programming Questions
                quiz.addQuestion(new Question(
                                "Which keyword is used to create a class in Java?",
                                Arrays.asList("class", "struct", "void", "new"),
                                0 // class
                ));

                quiz.addQuestion(new Question(
                                "What is the default value of a boolean variable in Java?",
                                Arrays.asList("true", "false", "0", "null"),
                                1 // false
                ));

                quiz.addQuestion(new Question(
                                "Which of these is NOT a primitive data type in Java?",
                                Arrays.asList("int", "double", "String", "boolean"),
                                2 // String
                ));

                quiz.addQuestion(new Question(
                                "Which method is the starting point for any Java program?",
                                Arrays.asList("start()", "init()", "main()", "run()"),
                                2 // main()
                ));

                quiz.addQuestion(new Question(
                                "What is the name of the tool used to compile Java code?",
                                Arrays.asList("java", "javac", "maven", "jdk"),
                                1 // javac
                ));

                quiz.addQuestion(new Question(
                                "Which collection type allows storing unique elements in Java?",
                                Arrays.asList("List", "Set", "Map", "Queue"),
                                1 // Set
                ));

                quiz.addQuestion(new Question(
                                "Which keyword is used to inherit a class in Java?",
                                Arrays.asList("implements", "inherits", "extends", "super"),
                                2 // extends
                ));

                quiz.addQuestion(new Question(
                                "What is the size of an 'int' variable in Java?",
                                Arrays.asList("8-bit", "16-bit", "32-bit", "64-bit"),
                                2 // 32-bit
                ));

                quiz.addQuestion(new Question(
                                "Which access modifier allows access only within the same class?",
                                Arrays.asList("public", "protected", "default", "private"),
                                3 // private
                ));

                quiz.addQuestion(new Question(
                                "Which operator is used to create an object in Java?",
                                Arrays.asList("new", "create", "make", "instantiate"),
                                0 // new
                ));

                // Start the quiz
                quiz.start();
        }
}
