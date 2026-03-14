package com.vathsav.skill12.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.vathsav.skill12.model.Student;
public interface StudentRepository extends JpaRepository<Student,Long>{}