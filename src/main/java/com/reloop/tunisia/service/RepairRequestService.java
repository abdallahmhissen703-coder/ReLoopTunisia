
package com.reloop.tunisia.service;

import com.reloop.tunisia.model.RepairRequest;
import com.reloop.tunisia.repository.RepairRequestRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RepairRequestService {

    private final RepairRequestRepository repairRequestRepository;

    public RepairRequestService(RepairRequestRepository repairRequestRepository) {
        this.repairRequestRepository = repairRequestRepository;
    }

    public List<RepairRequest> getAllRepairRequests() {
        return repairRequestRepository.findAll();
    }

    public Optional<RepairRequest> getRepairRequestById(Long id) {
        return repairRequestRepository.findById(id);
    }

    public RepairRequest createRepairRequest(RepairRequest repairRequest) {
        return repairRequestRepository.save(repairRequest);
    }

    public RepairRequest updateRepairRequest(Long id, RepairRequest updatedRequest) {
        return repairRequestRepository.findById(id)
                .map(request -> {
                    request.setDescription(updatedRequest.getDescription());
                    request.setStatus(updatedRequest.getStatus());
                    request.setRequestDate(updatedRequest.getRequestDate());
                    request.setUser(updatedRequest.getUser());
                    request.setWorkshop(updatedRequest.getWorkshop());
                    return repairRequestRepository.save(request);
                })
                .orElseThrow(() -> new RuntimeException("Repair request not found"));
    }

    public void deleteRepairRequest(Long id) {
        repairRequestRepository.deleteById(id);
    }
}
