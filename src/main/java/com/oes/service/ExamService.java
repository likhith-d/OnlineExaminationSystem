package com.oes.service;

import com.oes.entity.Exam;
import com.oes.entity.Question;
import com.oes.repository.ExamRepository;
import com.oes.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExamService {

    @Autowired
    private ExamRepository examRepository;

    @Autowired
    private QuestionRepository questionRepository;

    public List<Exam> getAllExams() {
        return examRepository.findAll();
    }

    public Exam getExamById(Long id) {
        return examRepository.findById(id).orElse(null);
    }

    public Exam createExam(Exam exam) {
        return examRepository.save(exam);
    }

    public void deleteExam(Long id) {
        examRepository.deleteById(id);
    }

    public Question addQuestionToExam(Long examId, Question question) {
        Exam exam = getExamById(examId);
        if (exam != null) {
            question.setExam(exam);
            return questionRepository.save(question);
        }
        return null;
    }

    public List<Question> getQuestionsByExamId(Long examId) {
        return questionRepository.findByExamId(examId);
    }
    
    public void deleteQuestion(Long id) {
        questionRepository.deleteById(id);
    }
}
