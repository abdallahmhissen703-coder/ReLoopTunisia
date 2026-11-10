package com.reloop.tunisia.service;

import com.reloop.tunisia.model.Workshop;
import com.reloop.tunisia.repository.WorkshopRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WorkshopService {

    private final WorkshopRepository workshopRepository;

    public WorkshopService(WorkshopRepository workshopRepository) {
        this.workshopRepository = workshopRepository;
    }

    public List<Workshop> getAllWorkshops() {
        return workshopRepository.findAll();
    }

    public Optional<Workshop> getWorkshopById(Long id) {
        return workshopRepository.findById(id);
    }

    public Workshop createWorkshop(Workshop workshop) {
        return workshopRepository.save(workshop);
    }

    public Workshop updateWorkshop(Long id, Workshop updatedWorkshop) {
        return workshopRepository.findById(id).map(workshop -> {
            workshop.setName(updatedWorkshop.getName());
            workshop.setAddress(updatedWorkshop.getAddress());
            workshop.setCity(updatedWorkshop.getCity());
            workshop.setPhone(updatedWorkshop.getPhone());
            workshop.setDescription(updatedWorkshop.getDescription());

            return workshopRepository.save(workshop);
        }).orElseThrow(() -> new RuntimeException("Workshop not found"));
    }

    public void deleteWorkshop(Long id) {
        workshopRepository.deleteById(id);
    }

    public List<Workshop> findWorkshopsOrderByAverageRating() {
        return workshopRepository.findWorkshopsOrderByAverageRating();
    }
}