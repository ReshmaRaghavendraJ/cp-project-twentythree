package com.example.postchildadoption.Controller;

import com.example.postchildadoption.Entity.Childsdetails;
import com.example.postchildadoption.Entity.Orphanages;
import com.example.postchildadoption.Repository.ChildsdetailsRepo;
import com.example.postchildadoption.Repository.OrphanagesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class ChildsdetailsController
{
    @Autowired
    ChildsdetailsRepo childsdetailsRepo;

    @Autowired
    OrphanagesRepo orphanagesRepo;

    /* Add Childs Details */
    @PostMapping("/addchildparentdetails/{orphanageid}")
    public ResponseEntity<?> addchildparentdetails(@PathVariable Integer orphanageid, @RequestBody Childsdetails obj)
    {
        var orphanageinfo=orphanagesRepo.findById(orphanageid).orElseThrow(()->new RuntimeException("Orphanageid not found"));
        List<Childsdetails> childsdetailsList=childsdetailsRepo.findByOrphanages2(orphanageinfo);
        obj.setOrphanages2(orphanageinfo);
        childsdetailsRepo.save(obj);
        return new ResponseEntity<>("Child Details added Successfully", HttpStatus.OK);
    }

    /* Display All Child Details */
    @GetMapping("displayallchild")
    public ResponseEntity<?> displayallchild()
    {
        List<Childsdetails>childsdetailsList=childsdetailsRepo.findAll();
        return new ResponseEntity<>(childsdetailsList,HttpStatus.OK);
    }

    /* Display Particular Orphanage's Child Details */
    @GetMapping("/getchilddetails/{orphanageid}")
    public ResponseEntity<?> getchilddetails(@PathVariable Integer orphanageid)
    {
        var orphanageinfo=orphanagesRepo.findById(orphanageid).orElseThrow(()->new RuntimeException("Orphanageid not found"));
        List<Childsdetails> childsdetailsList=childsdetailsRepo.findByOrphanages2(orphanageinfo);
        return new ResponseEntity<>(childsdetailsList,HttpStatus.OK);
    }


}
