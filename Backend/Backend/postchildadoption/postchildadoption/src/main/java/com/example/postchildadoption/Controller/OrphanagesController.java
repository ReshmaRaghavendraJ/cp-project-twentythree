package com.example.postchildadoption.Controller;

import com.example.postchildadoption.Entity.Orphanages;
import com.example.postchildadoption.Repository.OrphanagesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class OrphanagesController
{
    @Autowired
    OrphanagesRepo orphanagesRepo;

    /* Add Orphanages */
    @PostMapping("/addorphanages")
    public ResponseEntity<?> addorphanages(@RequestBody Orphanages obj)
    {
        orphanagesRepo.save(obj);
        return new ResponseEntity<>("Orphanages added successfully", HttpStatus.OK);
    }

    /* Display All Orphanages List */
    @GetMapping("/displayallorphanages")
    public ResponseEntity<?> displayallorphanages()
    {
        List<Orphanages> orphanagesList=orphanagesRepo.findAll();
        return new ResponseEntity<>(orphanagesList,HttpStatus.OK);
    }


}
