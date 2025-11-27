package com.oes.config;

import com.oes.entity.Role;
import com.oes.entity.User;
import com.oes.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private com.oes.repository.ExamRepository examRepository;

    @Autowired
    private com.oes.repository.QuestionRepository questionRepository;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Create Admin
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);

            // Create Student
            User student = new User();
            student.setUsername("student");
            student.setPassword(passwordEncoder.encode("student123"));
            student.setRole(Role.STUDENT);
            userRepository.save(student);

            System.out.println("Default users created: admin/admin123, student/student123");
        }

        if (examRepository.count() == 0) {
            // Create Java Basics Exam
            com.oes.entity.Exam javaExam = new com.oes.entity.Exam();
            javaExam.setTitle("Java Basics Certification");
            javaExam.setDescription(
                    "Test your knowledge of Core Java concepts including OOP, Collections, and Streams.");
            javaExam.setTimeLimitMinutes(30);
            examRepository.save(javaExam);

            createQuestion(javaExam, "What is the size of int in Java?", "16 bit", "32 bit", "64 bit", "8 bit", "B");
            createQuestion(javaExam, "Which of these is not a Java feature?", "Object Oriented", "Use of pointers",
                    "Portable", "Dynamic", "B");
            createQuestion(javaExam, "What is the return type of the hashCode() method in the Object class?", "int",
                    "Object", "long", "void", "A");
            createQuestion(javaExam, "Which method must be implemented by all threads?", "wait()", "start()", "stop()",
                    "run()", "D");
            createQuestion(javaExam, "Which of the following is a marker interface?", "Serializable", "Comparable",
                    "Cloneable", "Both A and C", "D");

            // Create Spring Boot Exam
            com.oes.entity.Exam springExam = new com.oes.entity.Exam();
            springExam.setTitle("Spring Boot Professional");
            springExam.setDescription("Advanced assessment for Spring Boot developers covering DI, AOP, and MVC.");
            springExam.setTimeLimitMinutes(45);
            examRepository.save(springExam);

            createQuestion(springExam, "Which annotation is used to define a component in Spring?", "@Bean",
                    "@Component", "@Service", "@Controller", "B");
            createQuestion(springExam, "What is the default scope of a Spring Bean?", "Prototype", "Singleton",
                    "Request", "Session", "B");
            createQuestion(springExam, "Which annotation is used to map HTTP GET requests?", "@GetMapping",
                    "@RequestMapping", "@Path", "@Get", "A");
            createQuestion(springExam, "What does JPA stand for?", "Java Persistence API", "Java Programming API",
                    "Java Protocol API", "None", "A");
            createQuestion(springExam, "Which dependency is used for web applications in Spring Boot?",
                    "spring-boot-starter-web", "spring-boot-starter-test", "spring-boot-starter-data-jpa",
                    "spring-boot-starter-security", "A");

            System.out.println("Default exams and questions created.");
        }
    }

    private void createQuestion(com.oes.entity.Exam exam, String content, String a, String b, String c, String d,
            String correct) {
        com.oes.entity.Question q = new com.oes.entity.Question();
        q.setExam(exam);
        q.setContent(content);
        q.setOptionA(a);
        q.setOptionB(b);
        q.setOptionC(c);
        q.setOptionD(d);
        q.setCorrectOption(correct);
        questionRepository.save(q);
    }
}
