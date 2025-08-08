package com.EMS_CRUD.Controller;

import java.io.IOException;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.EMS_CRUD.Model.Employee;
import com.EMS_CRUD.service.EmployeeService;

@RestController
@RequestMapping("/pi/employees")
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

    private final EmployeeService service;

    public EmployeeController(EmployeeService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Employee> getById(@PathVariable Long id) {
        Employee emp = service.getById(id);
        return emp != null ? ResponseEntity.ok(emp) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<?> create(
            @RequestParam String name,
            @RequestParam String department,
            @RequestParam double salary,
            @RequestParam(required = false) MultipartFile photo
    ) {
        try {
            Employee emp = new Employee();
            emp.setName(name);
            emp.setDepartment(department);
            emp.setSalary(salary);
            if (photo != null && !photo.isEmpty()) {
                emp.setPhoto(photo.getBytes());
            }
            return ResponseEntity.ok(service.save(emp));
        } catch (IOException e) {
            return ResponseEntity.badRequest().body("Error processing photo");
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestParam String name,
            @RequestParam String department,
            @RequestParam double salary,
            @RequestParam(required = false) MultipartFile photo
    ) {
        try {
            Employee updated = new Employee();
            updated.setName(name);
            updated.setDepartment(department);
            updated.setSalary(salary);
            if (photo != null && !photo.isEmpty()) {
                updated.setPhoto(photo.getBytes());
            }
            Employee saved = service.update(id, updated);
            return saved != null ? ResponseEntity.ok(saved) : ResponseEntity.notFound().build();
        } catch (IOException e) {
            return ResponseEntity.badRequest().body("Error updating photo");
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
            service.delete(id);
            return ResponseEntity.ok("Employee deleted");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Delete failed: " + e.getMessage());
        }
    }
}
