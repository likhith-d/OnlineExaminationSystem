package com.oes.controller;

import com.oes.entity.Exam;
import com.oes.entity.Question;
import com.oes.entity.Result;
import com.oes.entity.User;
import com.oes.repository.UserRepository;
import com.oes.service.ExamService;
import com.oes.service.ResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/student")
public class StudentController {

    @Autowired
    private ExamService examService;

    @Autowired
    private ResultService resultService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/exams")
    public ResponseEntity<List<Exam>> getAllExams() {
        return ResponseEntity.ok(examService.getAllExams());
    }

    @GetMapping("/exams/{examId}/questions")
    public ResponseEntity<List<Question>> getExamQuestions(@PathVariable Long examId) {
        List<Question> questions = examService.getQuestionsByExamId(examId);
        System.out.println("Fetching questions for Exam ID: " + examId);
        System.out.println("Found " + questions.size() + " questions.");
        return ResponseEntity.ok(questions);
    }

    @PostMapping("/exams/{examId}/submit")
    public ResponseEntity<Result> submitExam(@PathVariable Long examId, @RequestBody Map<Long, String> answers) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User user = userRepository.findByUsername(username).orElseThrow();

        Result result = resultService.submitExam(user.getId(), examId, answers);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/results")
    public ResponseEntity<List<Result>> getMyResults() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        User user = userRepository.findByUsername(username).orElseThrow();

        return ResponseEntity.ok(resultService.getResultsByUserId(user.getId()));
    }
}
