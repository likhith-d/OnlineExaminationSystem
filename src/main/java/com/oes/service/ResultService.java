package com.oes.service;

import com.oes.entity.Exam;
import com.oes.entity.Question;
import com.oes.entity.Result;
import com.oes.entity.User;
import com.oes.repository.ExamRepository;
import com.oes.repository.QuestionRepository;
import com.oes.repository.ResultRepository;
import com.oes.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ResultService {

    @Autowired
    private ResultRepository resultRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Result> getResultsByUserId(Long userId) {
        return resultRepository.findByUserId(userId);
    }

    public Result submitExam(Long userId, Long examId, Map<Long, String> answers) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Exam exam = examRepository.findById(examId).orElseThrow(() -> new RuntimeException("Exam not found"));
        List<Question> questions = questionRepository.findByExamId(examId);

        int correctCount = 0;
        for (Question q : questions) {
            String submittedAnswer = answers.get(q.getId());
            if (submittedAnswer != null && submittedAnswer.equalsIgnoreCase(q.getCorrectOption())) {
                correctCount++;
            }
        }

        double score = (double) correctCount / questions.size() * 100;

        Result result = new Result();
        result.setUser(user);
        result.setExam(exam);
        result.setScore(score);
        result.setSubmissionDate(LocalDateTime.now());

        return resultRepository.save(result);
    }
}
