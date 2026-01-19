package com.todolist.demoex.Controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;


import org.springframework.web.bind.annotation.RestController;

import com.todolist.demoex.Entity.Todo;
import com.todolist.demoex.Service.TodoService;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:3000")
public class TodoController {

    @Autowired
    private TodoService service;
    @GetMapping
    public List<Todo> getTodos(){
        return service.getAllTodos();
    }
    @PostMapping
    public Todo createTodo(@RequestBody Todo todo){
         return service.createTodo(todo);
    }
    @PutMapping("/{id}")
    public Todo updateTodo(@PathVariable Long id,@RequestBody Todo todo){
        return service.updateTodo(id, todo);
    }
    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id){
        service.deleteTodo(id);
    }

}
