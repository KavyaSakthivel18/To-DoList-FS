package com.todolist.demoex.Service;

import java.time.LocalDateTime;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.todolist.demoex.Entity.Todo;
import com.todolist.demoex.Repo.TodoRepo;

@Service
public class TodoService {
    @Autowired
    private TodoRepo todoRepo;

    public List<Todo> getAllTodos(){
        return todoRepo.findAll();
    }
    public Todo createTodo(Todo todo){
        todo.setCreatedAt(LocalDateTime.now());
        return todoRepo.save(todo);
    }

    public Todo updateTodo(Long id, Todo todo){
        Todo existing=todoRepo.findById(id).orElseThrow(()->new RuntimeException("Todo not found"));
        existing.setTitle(todo.getTitle());
        existing.setDescription(todo.getDescription());
        existing.setCompleted(todo.isCompleted());
        return todoRepo.save(existing);
    }
    public void deleteTodo(Long id){
        todoRepo.deleteById(id);
    }

}
