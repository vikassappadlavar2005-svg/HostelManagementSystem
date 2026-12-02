package com.hostelmanagement.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class HostelStudentDTO {

    private Integer studentId;

    @NotBlank(message = "Student name cannot be empty")
    @Size(max = 100, message = "Student name cannot exceed 100 characters")
    private String studentName;

    @NotBlank(message = "Room number cannot be empty")
    @Size(max = 10, message = "Room number cannot exceed 10 characters")
    @Pattern(regexp = "^[A-Za-z0-9]+(-[A-Za-z0-9]+)?$", message = "Room number cannot start with a minus sign and must be alphanumeric (e.g., 101 or A-102)")
    private String roomNumber;

    @NotNull(message = "Admission date is required")
    @PastOrPresent(message = "Admission date cannot be in the future")
    private LocalDate admissionDate;

    @NotNull(message = "Fees paid is required")
    @DecimalMin(value = "0.00", inclusive = true, message = "Fees paid cannot be negative")
    @Digits(integer = 8, fraction = 2, message = "Fees paid must have a maximum of two decimal places")
    private BigDecimal feesPaid;

    @NotNull(message = "Pending fees is required")
    @DecimalMin(value = "0.00", inclusive = true, message = "Pending fees cannot be negative")
    @Digits(integer = 8, fraction = 2, message = "Pending fees must have a maximum of two decimal places")
    private BigDecimal pendingFees;

    public HostelStudentDTO() {
    }

    public HostelStudentDTO(Integer studentId, String studentName, String roomNumber, LocalDate admissionDate, BigDecimal feesPaid, BigDecimal pendingFees) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.roomNumber = roomNumber;
        this.admissionDate = admissionDate;
        this.feesPaid = feesPaid;
        this.pendingFees = pendingFees;
    }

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