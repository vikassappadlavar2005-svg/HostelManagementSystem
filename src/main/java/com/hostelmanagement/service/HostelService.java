package com.hostelmanagement.service;

import com.hostelmanagement.dto.HostelStudentDTO;

import java.time.LocalDate;
import java.util.List;

public interface HostelService {

    HostelStudentDTO addStudent(HostelStudentDTO studentDTO);

    List<HostelStudentDTO> getAllStudents();

    HostelStudentDTO getStudentById(Integer studentId);

    HostelStudentDTO updateStudent(Integer studentId, HostelStudentDTO studentDTO);

    void deleteStudent(Integer studentId);

    List<HostelStudentDTO> getStudentsWithPendingFees();

    List<HostelStudentDTO> getStudentsByRoomNumber(String roomNumber);

    List<HostelStudentDTO> getStudentsAdmittedBetween(LocalDate start, LocalDate end);
}
