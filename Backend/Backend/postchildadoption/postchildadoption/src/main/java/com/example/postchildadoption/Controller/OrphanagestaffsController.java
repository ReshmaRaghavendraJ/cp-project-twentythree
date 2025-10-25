package com.example.postchildadoption.Controller;

import com.example.postchildadoption.DTO.Emaildata;
import com.example.postchildadoption.Entity.Admin;
import com.example.postchildadoption.Entity.Govtstaffs;
import com.example.postchildadoption.Entity.Orphanagestaffs;
import com.example.postchildadoption.Repository.OrphanagesRepo;
import com.example.postchildadoption.Repository.OrphanagestaffsRepo;
import com.example.postchildadoption.SmtpServices.SmtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class OrphanagestaffsController
{
    @Autowired
    OrphanagestaffsRepo orphanagestaffsRepo;

    @Autowired
    OrphanagesRepo orphanagesRepo;

    @Autowired
    private SmtpService smtpservice;

    /* Orphanagestaffs Login Check */
    @GetMapping("/orphanagestaffslogincheck/{emailid}/{password}")
    public ResponseEntity<?> orphanagestaffslogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<Orphanagestaffs> orphanagestaffsOptional =orphanagestaffsRepo.findByEmailid(emailid);
        if(!orphanagestaffsOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var orphanagestaffsinfo=orphanagestaffsOptional.get();
        if(orphanagestaffsinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(orphanagestaffsinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Add Orphanages Staff Details */
    @PostMapping("/addorphanagesstaffs/{orphanageid}")
    public ResponseEntity<?> addorphanagesstaffs(@PathVariable Integer orphanageid,@RequestBody Orphanagestaffs obj)
    {
        var orphanagesinfo=orphanagesRepo.findById(orphanageid).orElseThrow(()->new RuntimeException("Orphanageid not found"));
        obj.setOrphanages1(orphanagesinfo);
        obj.generatepaswd();
        orphanagestaffsRepo.save(obj);
        Emaildata emailData = new Emaildata();
        emailData.setRecipient(obj.getEmailid());
        emailData.setSubject("Orphanage Staff Login Credentials");
        emailData.setMessage(
                "Dear " + obj.getStaffname() + ",\n\n" +
                        "You have been successfully registered as a Orphanage Staff.\n\n" +
                        "Your login credentials are as follows:\n" +
                        "Username: " + obj.getEmailid() + "\n" +
                        "Password: " + obj.getPassword() + "\n\n" +
                        "Please change your password after first login.\n\n" +
                        "Regards,\n" +
                        "Child Adoption Management Team"
        );
        smtpservice.sendMail(emailData);
        return new ResponseEntity<>("Orphanages Staff Details Added Successfully",HttpStatus.OK);
    }

    /* Display All Orphanages Staff Details */
    @GetMapping("/displayallorphanagesstaff")
    public ResponseEntity<?> displayallorphanagesstaff()
    {
        List<Orphanagestaffs> orphanagestaffsList=orphanagestaffsRepo.findAll();
        return new ResponseEntity<>(orphanagestaffsList,HttpStatus.OK);
    }

    /* Display Orphanagesstaffs Details */
    @GetMapping("/displayorphanagesstaff/{orphanageid}")
    public ResponseEntity<?> displayallorphanagesstaff(@PathVariable Integer orphanageid)
    {
        var orphanageinfo=orphanagesRepo.findById(orphanageid).orElseThrow(()->new RuntimeException("Orphanageid not found"));
        List<Orphanagestaffs> orphanagestaffsList=orphanagestaffsRepo.findByOrphanages1(orphanageinfo);
        return new ResponseEntity<>(orphanagestaffsList,HttpStatus.OK);
    }

    /* Get Particular Orphanagestaff's Details Based on Orphanstaffid */
    @GetMapping("/getorphanstaff/{orphanstaffid}")
    public ResponseEntity<?> getorphanstaff(@PathVariable Integer orphanstaffid)
    {
        var orphanstaffinfo=orphanagestaffsRepo.findById(orphanstaffid).orElseThrow(()->new RuntimeException("Orphanstaffid not found"));
        return new ResponseEntity<>(orphanstaffinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("/updatepasswd/{orphanstaffid}")
    public ResponseEntity<?> updatepasswd(@PathVariable Integer orphanstaffid,@RequestBody Orphanagestaffs obj)
    {
        var orphanstaffsinfo=orphanagestaffsRepo.findById(orphanstaffid).orElseThrow(()->new RuntimeException("Orphanstaffsid not found"));
        orphanstaffsinfo.setPassword(obj.getPassword());
        orphanagestaffsRepo.save(orphanstaffsinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }
}
