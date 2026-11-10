package com.reloop.tunisia.controller;

import com.reloop.tunisia.model.Workshop;
import com.reloop.tunisia.service.WorkshopService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workshops")
public class WorkshopController {

    private final WorkshopService workshopService;

    public WorkshopController(WorkshopService workshopService) {
        this.workshopService = workshopService;
    }

    @GetMapping
    public List<Workshop> getAllWorkshops() {
        return workshopService.getAllWorkshops();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Workshop> getWorkshopById(@PathVariable Long id) {
        return workshopService.getWorkshopById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Workshop createWorkshop(@Valid @RequestBody Workshop workshop) {
        return workshopService.createWorkshop(workshop);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Workshop> updateWorkshop(
            @PathVariable Long id,
            @Valid @RequestBody Workshop workshop) {
        try {
            return ResponseEntity.ok(
                    workshopService.updateWorkshop(id, workshop));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWorkshop(@PathVariable Long id) {
        if (workshopService.getWorkshopById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        workshopService.deleteWorkshop(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/top-rated")
    public List<Workshop> getTopRatedWorkshops() {
        return workshopService.findWorkshopsOrderByAverageRating();
    }
}