
package com.hostelmanagement.controller;

import com.hostelmanagement.dto.HostelStudentDTO;
import com.hostelmanagement.service.HostelService;

import jakarta.validation.Valid;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/hostel-students")
@CrossOrigin(origins = "*")
public class HostelController {

    private final HostelService hostelService;

    public HostelController(HostelService hostelService) {
        this.hostelService = hostelService;
    }

    // A. ADD STUDENT
    @PostMapping
    public ResponseEntity<HostelStudentDTO> addStudent(
            @Valid @RequestBody HostelStudentDTO studentDTO) {

        HostelStudentDTO createdStudent =
                hostelService.addStudent(studentDTO);

        return new ResponseEntity<>(
                createdStudent, HttpStatus.CREATED);
    }


    // B. DISPLAY ALL STUDENTS
    @GetMapping
    public ResponseEntity<List<HostelStudentDTO>> getAllStudents() {

        List<HostelStudentDTO> students =
                hostelService.getAllStudents();

        return ResponseEntity.ok(students);
    }


    // C. SEARCH STUDENT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<HostelStudentDTO> getStudentById(
            @PathVariable("id") Integer id) {

        HostelStudentDTO student =
                hostelService.getStudentById(id);

        return ResponseEntity.ok(student);
    }


    // D. UPDATE STUDENT
    @PutMapping("/{id}")
    public ResponseEntity<HostelStudentDTO> updateStudent(
            @PathVariable("id") Integer id,
            @Valid @RequestBody HostelStudentDTO studentDTO) {

        HostelStudentDTO updatedStudent =
                hostelService.updateStudent(id, studentDTO);

        return ResponseEntity.ok(updatedStudent);
    }


    // E. DELETE STUDENT
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable("id") Integer id) {

        hostelService.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }


    // F. PENDING FEES REPORT
    @GetMapping("/reports/pending-fees")
    public ResponseEntity<List<HostelStudentDTO>>
            getPendingFeesReport() {

        List<HostelStudentDTO> students =
                hostelService.getStudentsWithPendingFees();

        return ResponseEntity.ok(students);
    }


    // G. ROOM REPORT
    @GetMapping("/reports/room")
    public ResponseEntity<List<HostelStudentDTO>>
            getRoomReport(
                    @RequestParam("roomNo") String roomNo) {

        List<HostelStudentDTO> students =
                hostelService.getStudentsByRoomNumber(roomNo);

        return ResponseEntity.ok(students);
    }


    // H. ADMISSION DATE REPORT
    @GetMapping("/reports/admissions")
    public ResponseEntity<List<HostelStudentDTO>>
            getAdmissionDateReport(
                    @RequestParam("start")
                    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
                    LocalDate start,

                    @RequestParam("end")
                    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
                    LocalDate end) {

        List<HostelStudentDTO> students =
                hostelService.getStudentsAdmittedBetween(start, end);

        return ResponseEntity.ok(students);
    }

}
