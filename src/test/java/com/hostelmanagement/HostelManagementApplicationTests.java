package com.hostelmanagement;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hostelmanagement.dto.HostelStudentDTO;
import com.hostelmanagement.repository.HostelRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class HostelManagementApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private HostelRepository hostelRepository;

    @BeforeEach
    void setUp() {
        hostelRepository.deleteAll();
    }

    @Test
    void testCompleteCrudAndReportsWorkflow() throws Exception {
        // 1. Add Student (POST)
        HostelStudentDTO newStudent = new HostelStudentDTO(
                null,
                "Aarav Sharma",
                "101",
                LocalDate.of(2026, 1, 15),
                new BigDecimal("45000.00"),
                new BigDecimal("15000.00")
        );

        MvcResult postResult = mockMvc.perform(post("/api/v1/hostel-students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newStudent)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId").isNumber())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"))
                .andReturn();

        HostelStudentDTO created = objectMapper.readValue(
                postResult.getResponse().getContentAsString(),
                HostelStudentDTO.class
        );
        Integer studentId = created.getStudentId();

        // 2. Get All Students (GET)
        mockMvc.perform(get("/api/v1/hostel-students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        // 3. Get Student By ID (GET /{id})
        mockMvc.perform(get("/api/v1/hostel-students/" + studentId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.roomNumber").value("101"));

        // 4. Pending Fees Report (GET /reports/pending-fees)
        mockMvc.perform(get("/api/v1/hostel-students/reports/pending-fees"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].pendingFees").value(15000.00));

        // 5. Room Report (GET /reports/room?roomNo=101)
        mockMvc.perform(get("/api/v1/hostel-students/reports/room")
                        .param("roomNo", "101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        // 6. Admission Date Report (GET /reports/admissions)
        mockMvc.perform(get("/api/v1/hostel-students/reports/admissions")
                        .param("start", "2026-01-01")
                        .param("end", "2026-12-31"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        // 7. Update Student (PUT /{id})
        created.setPendingFees(new BigDecimal("0.00"));
        created.setFeesPaid(new BigDecimal("60000.00"));

        mockMvc.perform(put("/api/v1/hostel-students/" + studentId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(created)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.pendingFees").value(0.00));

        // 8. Delete Student (DELETE /{id}) -> 204 No Content
        mockMvc.perform(delete("/api/v1/hostel-students/" + studentId))
                .andExpect(status().isNoContent());

        // 9. Verify 404 Not Found after deletion
        mockMvc.perform(get("/api/v1/hostel-students/" + studentId))
                .andExpect(status().isNotFound());
    }
}
