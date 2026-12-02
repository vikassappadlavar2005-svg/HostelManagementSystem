package com.hostelmanagement.service;

import com.hostelmanagement.dto.HostelStudentDTO;
import com.hostelmanagement.entity.HostelStudent;
import com.hostelmanagement.exception.ResourceNotFoundException;
import com.hostelmanagement.repository.HostelRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@Transactional
public class HostelServiceImpl implements HostelService {

    // Disallows leading '-' (negative room numbers) while allowing '101' or 'A-204'
    private static final Pattern ROOM_PATTERN = Pattern.compile("^[A-Za-z0-9]+(-[A-Za-z0-9]+)?$");

    private final HostelRepository hostelRepository;

    public HostelServiceImpl(HostelRepository hostelRepository) {
        this.hostelRepository = hostelRepository;
    }

    @Override
    public HostelStudentDTO addStudent(HostelStudentDTO studentDTO) {
        validateBusinessRules(studentDTO);
        HostelStudent entity = convertToEntity(studentDTO);
        entity.setStudentId(null);
        HostelStudent savedEntity = hostelRepository.save(entity);
        return convertToDTO(savedEntity);
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getAllStudents() {
        return hostelRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public HostelStudentDTO getStudentById(Integer studentId) {
        HostelStudent student = hostelRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Hostel student not found with ID: " + studentId));
        return convertToDTO(student);
    }

    @Override
    public HostelStudentDTO updateStudent(Integer studentId, HostelStudentDTO studentDTO) {
        HostelStudent existingStudent = hostelRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Cannot update. Hostel student not found with ID: " + studentId));

        validateBusinessRules(studentDTO);

        existingStudent.setStudentName(studentDTO.getStudentName().trim());
        existingStudent.setRoomNumber(studentDTO.getRoomNumber().trim().toUpperCase());
        existingStudent.setAdmissionDate(studentDTO.getAdmissionDate());
        existingStudent.setFeesPaid(studentDTO.getFeesPaid().setScale(2, RoundingMode.HALF_UP));
        existingStudent.setPendingFees(studentDTO.getPendingFees().setScale(2, RoundingMode.HALF_UP));

        HostelStudent updatedStudent = hostelRepository.save(existingStudent);
        return convertToDTO(updatedStudent);
    }

    @Override
    public void deleteStudent(Integer studentId) {
        HostelStudent existingStudent = hostelRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Cannot delete. Hostel student not found with ID: " + studentId));
        hostelRepository.delete(existingStudent);
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getStudentsWithPendingFees() {
        return hostelRepository.findByPendingFeesGreaterThan(BigDecimal.ZERO)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getStudentsByRoomNumber(String roomNumber) {
        if (roomNumber == null || roomNumber.trim().isEmpty()) {
            throw new IllegalArgumentException("Room number query parameter cannot be empty");
        }
        String trimmedRoom = roomNumber.trim();
        if (!ROOM_PATTERN.matcher(trimmedRoom).matches() || trimmedRoom.length() > 10) {
            throw new IllegalArgumentException("Room number cannot be negative and must be alphanumeric (e.g., 101 or A-204)");
        }
        return hostelRepository.findByRoomNumber(trimmedRoom.toUpperCase())
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<HostelStudentDTO> getStudentsAdmittedBetween(LocalDate start, LocalDate end) {
        if (start == null || end == null) {
            throw new IllegalArgumentException("Both start date and end date are required");
        }
        if (start.getYear() < 1900 || start.getYear() > 9999 || end.getYear() < 1900 || end.getYear() > 9999) {
            throw new IllegalArgumentException("Report years must be valid 4-digit years (1900-9999)");
        }
        if (start.isAfter(end)) {
            throw new IllegalArgumentException("Start date cannot be after end date");
        }
        return hostelRepository.findByAdmissionDateBetween(start, end)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private void validateBusinessRules(HostelStudentDTO dto) {
        if (dto == null) {
            throw new IllegalArgumentException("Student payload cannot be null");
        }
        if (dto.getStudentName() == null || dto.getStudentName().trim().isEmpty()) {
            throw new IllegalArgumentException("Student name cannot be empty");
        }
        if (dto.getRoomNumber() == null || dto.getRoomNumber().trim().isEmpty()) {
            throw new IllegalArgumentException("Room number cannot be empty");
        }
        String trimmedRoom = dto.getRoomNumber().trim();
        if (!ROOM_PATTERN.matcher(trimmedRoom).matches() || trimmedRoom.length() > 10) {
            throw new IllegalArgumentException("Room number cannot be negative and must be alphanumeric (max 10 chars, e.g., 101 or A-204)");
        }
        if (dto.getAdmissionDate() == null) {
            throw new IllegalArgumentException("Admission date must be a valid date");
        }
        int year = dto.getAdmissionDate().getYear();
        if (year < 1900 || year > 9999) {
            throw new IllegalArgumentException("Admission date must have a valid 4-digit year");
        }
        if (dto.getAdmissionDate().isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("Admission date cannot be in the future");
        }
        if (dto.getFeesPaid() == null || dto.getFeesPaid().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("FeesPaid cannot be negative");
        }
        if (dto.getPendingFees() == null || dto.getPendingFees().compareTo(BigDecimal.ZERO) < 0) {
            throw new IllegalArgumentException("PendingFees cannot be negative");
        }
        if (dto.getFeesPaid().scale() > 2) {
            throw new IllegalArgumentException("FeesPaid must have a maximum of two decimal places");
        }
        if (dto.getPendingFees().scale() > 2) {
            throw new IllegalArgumentException("PendingFees must have a maximum of two decimal places");
        }
    }

    private HostelStudentDTO convertToDTO(HostelStudent entity) {
        HostelStudentDTO dto = new HostelStudentDTO();
        dto.setStudentId(entity.getStudentId());
        dto.setStudentName(entity.getStudentName());
        dto.setRoomNumber(entity.getRoomNumber());
        dto.setAdmissionDate(entity.getAdmissionDate());
        dto.setFeesPaid(entity.getFeesPaid());
        dto.setPendingFees(entity.getPendingFees());
        return dto;
    }

    private HostelStudent convertToEntity(HostelStudentDTO dto) {
        HostelStudent entity = new HostelStudent();
        entity.setStudentId(dto.getStudentId());
        entity.setStudentName(dto.getStudentName().trim());
        entity.setRoomNumber(dto.getRoomNumber().trim().toUpperCase());
        entity.setAdmissionDate(dto.getAdmissionDate());
        entity.setFeesPaid(dto.getFeesPaid().setScale(2, RoundingMode.HALF_UP));
        entity.setPendingFees(dto.getPendingFees().setScale(2, RoundingMode.HALF_UP));
        return entity;
    }
}