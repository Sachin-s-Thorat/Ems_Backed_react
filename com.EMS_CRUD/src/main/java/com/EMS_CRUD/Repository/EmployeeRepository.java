package com.EMS_CRUD.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.EMS_CRUD.Model.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
}
