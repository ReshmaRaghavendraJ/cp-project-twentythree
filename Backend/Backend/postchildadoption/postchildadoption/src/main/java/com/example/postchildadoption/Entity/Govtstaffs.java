package com.example.postchildadoption.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;
import java.util.List;

@Entity
@Getter
@Setter

public class Govtstaffs
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer govtstaffid;
    private String govtstaffname;
    private String departmentname;
    private String phoneno;
    private String emailid;
    private String age;
    private String gender;
    private String address;
    private String password;

    public Govtstaffs()
    {
    }

    public  void generatepassword()
    {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder passwordBuilder = new StringBuilder(8);

        for (int i = 0; i < 8; i++) { // Generate an 8-character password
            int index = random.nextInt(chars.length());
            passwordBuilder.append(chars.charAt(index));
        }
        this.password = passwordBuilder.toString();
    }

    public Govtstaffs(Integer govtstaffid, String govtstaffname, String departmentname, String phoneno, String emailid, String age, String gender, String address, String password, String pic, List<Govtstaffsreport> govtstaffsreport2) {
        this.govtstaffid = govtstaffid;
        this.govtstaffname = govtstaffname;
        this.departmentname = departmentname;
        this.phoneno = phoneno;
        this.emailid = emailid;
        this.age = age;
        this.gender = gender;
        this.address = address;
        this.password = password;
        this.pic = pic;
        this.govtstaffsreport2 = govtstaffsreport2;
    }

    public Integer getGovtstaffid() {
        return govtstaffid;
    }

    public void setGovtstaffid(Integer govtstaffid) {
        this.govtstaffid = govtstaffid;
    }

    public String getGovtstaffname() {
        return govtstaffname;
    }

    public void setGovtstaffname(String govtstaffname) {
        this.govtstaffname = govtstaffname;
    }

    public String getDepartmentname() {
        return departmentname;
    }

    public void setDepartmentname(String departmentname) {
        this.departmentname = departmentname;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getAge() {
        return age;
    }

    public void setAge(String age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public List<Govtstaffsreport> getGovtstaffsreport2() {
        return govtstaffsreport2;
    }

    public void setGovtstaffsreport2(List<Govtstaffsreport> govtstaffsreport2) {
        this.govtstaffsreport2 = govtstaffsreport2;
    }

    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    @OneToMany(mappedBy = "govtstaffs1")
    @JsonIgnore
    private List<Govtstaffsreport> govtstaffsreport2;
}
