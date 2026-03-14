package com.vathsav.skill12.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.vathsav.skill12.model.Student;
import com.vathsav.skill12.repository.StudentRepository;
@Service
public class StudentService{
@Autowired
private StudentRepository repo;
public Student addStudent(Student s){return repo.save(s);}
public List<Student> getStudents(){return repo.findAll();}
public Student updateStudent(Long id,Student s){
Student ex=repo.findById(id).orElse(null);
if(ex!=null){
ex.setName(s.getName());
ex.setEmail(s.getEmail());
ex.setCourse(s.getCourse());
return repo.save(ex);
}
return null;
}
public void deleteStudent(Long id){repo.deleteById(id);}
}