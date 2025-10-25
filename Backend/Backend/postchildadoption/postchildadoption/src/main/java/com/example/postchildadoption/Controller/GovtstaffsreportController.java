package com.example.postchildadoption.Controller;

import com.example.postchildadoption.Entity.Govtstaffsreport;
import com.example.postchildadoption.Repository.ChildsdetailsRepo;
import com.example.postchildadoption.Repository.GovtstaffsRepo;
import com.example.postchildadoption.Repository.GovtstaffsreportRepo;
import com.example.postchildadoption.Repository.OrphanagesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class GovtstaffsreportController
{
    @Autowired
    GovtstaffsreportRepo govtstaffsreportRepo;

    @Autowired
    GovtstaffsRepo govtstaffsRepo;

    @Autowired
    ChildsdetailsRepo childsdetailsRepo;

    @Autowired
    OrphanagesRepo orphanagesRepo;

    /* Add Govt Staff Report */
    @PostMapping("/addreport/{childid}/{govtstaffid}/{orphanageid}")
    public ResponseEntity<?> addreport(@PathVariable Integer childid, @PathVariable Integer govtstaffid,@PathVariable Integer orphanageid,@RequestBody Govtstaffsreport obj)
    {
        var childinfo=childsdetailsRepo.findById(childid).orElseThrow(()->new RuntimeException("Childid not found"));
        var govtstaffinfo=govtstaffsRepo.findById(govtstaffid).orElseThrow(()->new RuntimeException("Governmentid not found"));
        var orphanageinfo=orphanagesRepo.findById(orphanageid).orElseThrow(()->new RuntimeException("Orphanageid not found"));
        obj.setChildsdetails2(childinfo);
        obj.setGovtstaffs1(govtstaffinfo);
        obj.setOrphanages3(orphanageinfo);
        obj.setReportcollecteddate(LocalDateTime.now());
        govtstaffsreportRepo.save(obj);
        return new ResponseEntity<>("Report Added Successfully", HttpStatus.OK);
    }

    /* Display Report Based on Orphanage */
    @GetMapping("/getreport/{orphanageid}")
    public ResponseEntity<?> getreport(@PathVariable Integer orphanageid)
    {
        var orphanageinfo=orphanagesRepo.findById(orphanageid).orElseThrow(()->new RuntimeException("Orphanageid not found"));
        List<Govtstaffsreport> govtstaffsreportList=govtstaffsreportRepo.findByOrphanages3(orphanageinfo);
        return new ResponseEntity<>(govtstaffsreportList,HttpStatus.OK);
    }

    /* Display All Reports */
    @GetMapping("/displayallreport")
    public ResponseEntity<?> displayallreport()
    {
        List<Govtstaffsreport> govtstaffsreportList=govtstaffsreportRepo.findAll();
        return new ResponseEntity<>(govtstaffsreportList,HttpStatus.OK);
    }
}
