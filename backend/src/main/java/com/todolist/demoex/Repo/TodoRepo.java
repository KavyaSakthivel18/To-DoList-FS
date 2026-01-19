package com.todolist.demoex.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.todolist.demoex.Entity.Todo;

public interface TodoRepo extends JpaRepository<Todo, Long> {
    
}
