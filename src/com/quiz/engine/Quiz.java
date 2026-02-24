package com.quiz.engine;

import com.quiz.model.Question;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Quiz {
    private List<Question> questions;
    private int score;
    private Scanner scanner;

    public Quiz() {
        this.questions = new ArrayList<>();
        this.score = 0;
        this.scanner = new Scanner(System.in);
    }

    public void addQuestion(Question question) {
        questions.add(question);
    }

    public void start() {
        System.out.println("--- Welcome to the Interactive Quiz Game! ---");
        System.out.println("Select the correct option by typing the letter (A, B, C, or D).\n");

        for (int i = 0; i < questions.size(); i++) {
            Question q = questions.get(i);
            System.out.println("Question " + (i + 1) + ": " + q.getText());
            
            List<String> options = q.getOptions();
            char optionLabel = 'A';
            for (String option : options) {
                System.out.println(optionLabel + ") " + option);
                optionLabel++;
            }

            int userChoice = getUserChoice();
            if (q.isCorrect(userChoice)) {
                System.out.println("Correct!\n");
                score++;
            } else {
                System.out.println("Incorrect. The correct answer was " + (char)('A' + q.getCorrectOptionIndex()) + ".\n");
            }
        }

        displayFinalScore();
    }

    private int getUserChoice() {
        while (true) {
            System.out.print("Your answer: ");
            String input = scanner.nextLine().trim().toUpperCase();
            if (input.length() == 1 && input.charAt(0) >= 'A' && input.charAt(0) < 'A' + 4) {
                return input.charAt(0) - 'A';
            }
            System.out.println("Invalid input. Please enter A, B, C, or D.");
        }
    }

    private void displayFinalScore() {
        System.out.println("--- Quiz Finished! ---");
        System.out.println("Your final score is: " + score + " / " + questions.size());
        double percentage = (double) score / questions.size() * 100;
        System.out.printf("Percentage: %.2f%%\n", percentage);
        
        if (percentage >= 80) {
            System.out.println("Great job! You're an expert.");
        } else if (percentage >= 50) {
            System.out.println("Not bad! Keep learning.");
        } else {
            System.out.println("Keep practicing, you'll get better!");
        }
    }
}
