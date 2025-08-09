package com.krishna.freelance.controller;

import com.krishna.freelance.model.ServiceEntity;
import com.krishna.freelance.service.ServiceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin
public class ServiceController {
    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    @PostMapping
    public ResponseEntity<ServiceEntity> create(@RequestBody ServiceEntity dto) {
        ServiceEntity saved = serviceService.create(dto);
        return ResponseEntity.created(URI.create("/api/services/" + saved.getId())).body(saved);
    }

    @GetMapping
    public ResponseEntity<List<ServiceEntity>> all() {
        return ResponseEntity.ok(serviceService.getAll());
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<ServiceEntity>> byClient(@PathVariable Long clientId) {
        return ResponseEntity.ok(serviceService.getByClient(clientId));
    }
}