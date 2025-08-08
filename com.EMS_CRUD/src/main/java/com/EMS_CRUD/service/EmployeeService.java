package com.EMS_CRUD.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.EMS_CRUD.Model.Employee;
import com.EMS_CRUD.Repository.EmployeeRepository;

@Service
public class EmployeeService {
    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    public List<Employee> getAll() {
        return repository.findAll();
    }

    public Employee getById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Employee save(Employee emp) {
        return repository.save(emp);
    }

    public Employee update(Long id, Employee updatedEmp) {
        Optional<Employee> optionalEmp = repository.findById(id);
        if (optionalEmp.isPresent()) {
            Employee existing = optionalEmp.get();
            existing.setName(updatedEmp.getName());
            existing.setDepartment(updatedEmp.getDepartment());
            existing.setSalary(updatedEmp.getSalary());
            if (updatedEmp.getPhoto() != null) {
                existing.setPhoto(updatedEmp.getPhoto());
            }
            return repository.save(existing);
        } else {
            return null;
        }
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
