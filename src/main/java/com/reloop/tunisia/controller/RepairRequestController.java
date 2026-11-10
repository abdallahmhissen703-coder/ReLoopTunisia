
package com.reloop.tunisia.controller;

import com.reloop.tunisia.model.RepairRequest;
import com.reloop.tunisia.service.RepairRequestService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/repair-requests")
public class RepairRequestController {

    private final RepairRequestService repairRequestService;

    public RepairRequestController(RepairRequestService repairRequestService) {
        this.repairRequestService = repairRequestService;
    }

    @GetMapping
    public List<RepairRequest> getAllRepairRequests() {
        return repairRequestService.getAllRepairRequests();
    }

    @GetMapping("/{id}")
    public ResponseEntity<RepairRequest> getRepairRequestById(
            @PathVariable Long id) {
        return repairRequestService.getRepairRequestById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public RepairRequest createRepairRequest(
            @Valid @RequestBody RepairRequest repairRequest) {
        return repairRequestService.createRepairRequest(repairRequest);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RepairRequest> updateRepairRequest(
            @PathVariable Long id,
            @Valid @RequestBody RepairRequest repairRequest) {
        try {
            return ResponseEntity.ok(
                    repairRequestService.updateRepairRequest(id, repairRequest));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRepairRequest(@PathVariable Long id) {
        if (repairRequestService.getRepairRequestById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        repairRequestService.deleteRepairRequest(id);
        return ResponseEntity.noContent().build();
    }
}
