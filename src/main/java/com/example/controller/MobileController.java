package com.example.controller;

import com.example.DTO.MobileDTO;
import com.example.DTO.PurchaseRequest;
import com.example.service.MobileService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mobiles")
@CrossOrigin(origins = "http://localhost:5173")
public class MobileController {
    private final MobileService service;
    public MobileController(MobileService service) {
        this.service = service;
    }
    @GetMapping
    public List<MobileDTO> getMobiles() {
        return service.getAllMobiles();
    }
    @PostMapping("/purchase")
    public String purchaseMobile(@Valid @RequestBody PurchaseRequest
                                         request) {
        return service.purchaseMobile(request);
    }
}

