
package com.hostelmanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "HostelStudents")
public class HostelStudent {

    // Automatically generates Student ID
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "StudentID")
    private Integer studentId;

    // Student Name
    @NotBlank(message = "Student name cannot be empty")
    @Size(max = 100, message = "Student name cannot exceed 100 characters")
    @Column(name = "StudentName", length = 100, nullable = false)
    private String studentName;

    // Room Number
    @NotBlank(message = "Room number cannot be empty")
    @Size(max = 10, message = "Room number cannot exceed 10 characters")
    @Pattern(
        regexp = "^[A-Za-z0-9]+(-[A-Za-z0-9]+)?$",
        message = "Room number must be alphanumeric (e.g., 101 or A-102)"
    )
    @Column(name = "RoomNumber", length = 10, nullable = false)
    private String roomNumber;

    // Admission Date
    @NotNull(message = "Admission date is required")
    @PastOrPresent(message = "Admission date cannot be in the future")
    @Column(name = "AdmissionDate", nullable = false)
    private LocalDate admissionDate;

    // Fees Paid
    @NotNull(message = "Fees paid is required")
    @DecimalMin(
        value = "0.00",
        inclusive = true,
        message = "Fees paid cannot be negative"
    )
    @Digits(
        integer = 8,
        fraction = 2,
        message = "Fees paid must have at most 8 integer digits and 2 decimal places"
    )
    @Column(name = "FeesPaid", precision = 10, scale = 2, nullable = false)
    private BigDecimal feesPaid;

    // Pending Fees
    @NotNull(message = "Pending fees is required")
    @DecimalMin(
        value = "0.00",
        inclusive = true,
        message = "Pending fees cannot be negative"
    )
    @Digits(
        integer = 8,
        fraction = 2,
        message = "Pending fees must have at most 8 integer digits and 2 decimal places"
    )
    @Column(name = "PendingFees", precision = 10, scale = 2, nullable = false)
    private BigDecimal pendingFees;


    // Default Constructor
    public HostelStudent() {
    }


    // Parameterized Constructor
    public HostelStudent(
            Integer studentId,
            String studentName,
            String roomNumber,
            LocalDate admissionDate,
            BigDecimal feesPaid,
            BigDecimal pendingFees) {

        this.studentId = studentId;
        this.studentName = studentName;
        this.roomNumber = roomNumber;
        this.admissionDate = admissionDate;
        this.feesPaid = feesPaid;
        this.pendingFees = pendingFees;
    }


    // Getters and Setters

    public Integer getStudentId() {
        return studentId;
    }

    public void setStudentId(Integer studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getRoomNumber() {
        return roomNumber;
    }

    public void setRoomNumber(String roomNumber) {
        this.roomNumber = roomNumber;
    }

    public LocalDate getAdmissionDate() {
        return admissionDate;
    }

    public void setAdmissionDate(LocalDate admissionDate) {
        this.admissionDate = admissionDate;
    }

    public BigDecimal getFeesPaid() {
        return feesPaid;
    }

    public void setFeesPaid(BigDecimal feesPaid) {
        this.feesPaid = feesPaid;
    }

    public BigDecimal getPendingFees() {
        return pendingFees;
    }

    public void setPendingFees(BigDecimal pendingFees) {
        this.pendingFees = pendingFees;
    }
}
