package com.krishna.freelance.service;

import com.krishna.freelance.model.Client;
import com.krishna.freelance.model.ServiceEntity;
import com.krishna.freelance.repository.ServiceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceService {
    private final ServiceRepository serviceRepository;
    private final ClientService clientService;

    public ServiceService(ServiceRepository serviceRepository, ClientService clientService) {
        this.serviceRepository = serviceRepository;
        this.clientService = clientService;
    }

    public ServiceEntity create(ServiceEntity dto) {
        // ensure client exists and attach
        Long clientId = dto.getClient().getId();
        Client client = clientService.findById(clientId);
        dto.setClient(client);
        return serviceRepository.save(dto);
    }

    public List<ServiceEntity> getAll() {
        return serviceRepository.findAll();
    }

    public List<ServiceEntity> getByClient(Long clientId) {
        return serviceRepository.findByClientId(clientId);
    }
}