package com.example.postchildadoption.Controller;

import com.example.postchildadoption.DTO.Emaildata;
import com.example.postchildadoption.Entity.Admin;
import com.example.postchildadoption.Entity.Govtstaffs;
import com.example.postchildadoption.Repository.GovtstaffsRepo;
import com.example.postchildadoption.SmtpServices.SmtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class GovtstaffsController
{
    @Autowired
    GovtstaffsRepo govtstaffsRepo;

    @Autowired
    private SmtpService smtpservice;

    /* Government Staffs Login Check */

    @GetMapping("/govtstaffslogincheck/{emailid}/{password}")
    public ResponseEntity<?> govtstaffslogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<Govtstaffs> govtstaffsOptional =govtstaffsRepo.findByEmailid(emailid);
        if(!govtstaffsOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid not found", HttpStatus.NOT_FOUND);
        }
        var govtstaffsinfo=govtstaffsOptional.get();
        if(govtstaffsinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(govtstaffsinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Add Govt Staffs Details */
    @PostMapping("/addgovtstaffs")
    public ResponseEntity<?> addgovtstaffs(@RequestBody Govtstaffs obj)
    {
        obj.generatepassword();
        govtstaffsRepo.save(obj);
        Emaildata emailData = new Emaildata();
        emailData.setRecipient(obj.getEmailid());
        emailData.setSubject("Government Staff Login Credentials");
        emailData.setMessage(
                "Dear " + obj.getGovtstaffname() + ",\n\n" +
                        "You have been successfully registered as a Government Staff.\n\n" +
                        "Your login credentials are as follows:\n" +
                        "Username: " + obj.getEmailid() + "\n" +
                        "Password: " + obj.getPassword() + "\n\n" +
                        "Please change your password after first login.\n\n" +
                        "Regards,\n" +
                        "Child Adoption Management Team"
        );
        smtpservice.sendMail(emailData);
        return new ResponseEntity<>("Government Staff added Successfully",HttpStatus.OK);
    }

    /* Display All Government Staffs */
    @GetMapping("/displayallgovtstaffs")
    public ResponseEntity<?> displayallgovtstaffs()
    {
        List<Govtstaffs> govtstaffsList=govtstaffsRepo.findAll();
        return new ResponseEntity<>(govtstaffsList,HttpStatus.OK);
    }

    /* Assign Values */
    @GetMapping("/getgovtstaffs/{govtstaffid}")
    public ResponseEntity<?> getgovtstaffs(@PathVariable Integer govtstaffid)
    {
        var govtstaffinfo=govtstaffsRepo.findById(govtstaffid).orElseThrow(()->new RuntimeException("Govtstaffid not found"));
        return new ResponseEntity<>(govtstaffinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("/updatepassword/{govtstaffid}")
    public ResponseEntity<?> updatepassword(@PathVariable Integer govtstaffid,@RequestBody Govtstaffs obj)
    {
        var govtstaffsinfo=govtstaffsRepo.findById(govtstaffid).orElseThrow(()->new RuntimeException("Govtstaffid not found"));
        govtstaffsinfo.setPassword(obj.getPassword());
        govtstaffsRepo.save(govtstaffsinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }
}
